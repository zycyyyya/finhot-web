'use strict';

/**
 * Service Worker：把三个板块的页面与数据载荷缓存到本地，切换板块不再等网络。
 *
 * 背景：三个板块是三个独立 HTML，切换＝整页重载。实测国内访问 GitHub Pages
 * 首字节 1–8s、吞吐 0.4–9 KB/s，于是每切一次板块都要重新等一遍网络；
 * 而 HTTP 缓存只有 max-age=600，超过 10 分钟每次点击都要重新下载 ——
 * 这正是「有时候秒开、有时候卡很久」的原因。
 *
 * 策略分两档：
 * - 外壳与大载荷（页面、样式、脚本、data-home.js）：stale-while-revalidate，
 *   有缓存立刻返回，同时后台重新拉取。
 * - 两个小数据载荷（data-daily.js 7KB、data-health.js 1.3KB）：缓存够新时
 *   同样秒开；缓存超过 10 分钟或拿不到时间戳时改走网络优先，2.5s 超时回退缓存。
 *
 * 关键补充：后台校验发现数据文件内容真的变了，会 postMessage 通知已打开的页面，
 * 由页面自己重新加载数据脚本并重渲染。缺了这一步，stale-while-revalidate 的
 * 新内容只会静静躺在缓存里 —— 用户看到的永远是打开那一刻的旧数据，
 * 只能靠强制刷新才能看到更新，而强制刷新会绕过全部缓存，在这条链路上要等很久。
 *
 * 约束（每一条都是踩过的坑）：
 * - 只接管同源 GET，且只接管白名单里的外壳资源与页面导航，其余一律走网络。
 * - sw.js 自身永不进缓存，否则更新检查会被自己的缓存挡住。
 * - 只缓存 200、非 opaque、未被重定向的响应；错误页一律不落盘。
 * - 安装时逐个预热、容忍失败：慢链路或临时 404 不能让 SW 永远装不上。
 * - 只读 request 的 method / url / mode，绝不拿原始 Request 去 fetch：
 *   导航请求的 mode 是 navigate，带 init 重新构造会直接抛 TypeError。
 * - 后台网络请求必须由 event.waitUntil 兜住，否则 SW 可能在响应返回后被回收，
 *   缓存写回和更新通知都会一起丢。
 */

const CACHE_NAME = 'finhot-shell-v2';

/** 站点外壳：三个页面 + 样式 + 各自的数据载荷 + 两个视图脚本。 */
const APP_SHELL = [
  'index.html',
  'daily.html',
  'about.html',
  'styles.css',
  'data-home.js',
  'data-daily.js',
  'data-health.js',
  'scripts/macro-view.js',
  'scripts/health-view.js',
  'scripts/data-refresh.js',
];

/** 数据载荷：只有这些文件的内容变化才值得通知页面重渲染。 */
const DATA_FILES = ['data-home.js', 'data-daily.js', 'data-health.js'];

/** 小数据载荷：体积小到可以先等网络，换来隔夜打开直接是新的。 */
const NETWORK_FIRST_FILES = ['data-daily.js', 'data-health.js'];

/** 后台重新校验的最小间隔：用户连续切换板块时不重复拉同一份资源。 */
const REVALIDATE_MIN_INTERVAL_MS = 60 * 1000;

/** 小载荷缓存超过这个年龄就不再信任，改走网络优先。 */
const NETWORK_FIRST_MAX_AGE_MS = 10 * 60 * 1000;

/** 网络优先的等待上限：超过就回退缓存，绝不让用户干等。 */
const NETWORK_FIRST_TIMEOUT_MS = 2500;

/** 缓存键统一成「源 + 路径」，去掉查询串，避免 ?t=123 之类把缓存打散。 */
function normalize(url) {
  return url.origin + url.pathname;
}

const SHELL_KEYS = new Set(APP_SHELL.map(item => normalize(new URL(item, self.location.href))));
const DATA_KEYS = new Set(DATA_FILES.map(item => normalize(new URL(item, self.location.href))));
const NETWORK_FIRST_KEYS = new Set(NETWORK_FIRST_FILES.map(item => normalize(new URL(item, self.location.href))));

/** 上次后台校验时间（仅内存，SW 被回收后自然重置）。 */
const lastRevalidated = new Map();

/**
 * 只缓存同源正常响应。
 *
 * redirected 必须排除：浏览器会拒绝把「被重定向过的响应」喂给 redirect 模式
 * 不是 follow 的请求，结果是缓存里有、却永远取不到，比不缓存更糟。
 */
function isCacheable(response) {
  return !!response
    && response.status === 200
    && (response.type === 'basic' || response.type === 'default')
    && !response.redirected;
}

/** 缓存里的响应距今多久。拿不到 Date 头就当无限陈旧 —— 宁可多拉一次也不喂旧数据。 */
function cachedAge(cached) {
  const dateHeader = cached.headers.get('date');
  if (!dateHeader) return Infinity;
  const timestamp = Date.parse(dateHeader);
  return Number.isNaN(timestamp) ? Infinity : Date.now() - timestamp;
}

/**
 * 拉取并按需写入缓存，不做内容比对。返回本次拿到的响应；不可缓存的也原样返回，
 * 让首次访问能正常显示错误页，而不是被吞成网络异常。
 *
 * cache 模式：预热走默认（页面刚下载过，HTTP 缓存可直接命中，避免在慢链路上
 * 把数据再完整下载一遍）；后台校验走 no-cache，确保真的拿到新内容。
 */
function pull(cache, shellKey, cacheMode) {
  return fetch(new Request(shellKey, cacheMode ? { cache: cacheMode } : undefined))
    .then(response => {
      if (!isCacheable(response)) return { response, changed: false };
      return cache.put(shellKey, response.clone()).then(() => ({ response, changed: false }));
    });
}

/**
 * 后台重新校验：写回缓存，并在内容确实变了时返回 changed=true。
 *
 * 必须比对正文而不是只信 ETag：GitHub Pages 的 ETag 会随边缘节点重新生成而变化，
 * 只看 ETag 会在内容没变时也通知页面，白白触发一次重渲染。
 * 拿不到旧缓存时 changed 恒为 false —— 页面本来就在加载这份数据，无需通知。
 */
async function revalidateWithChange(cache, shellKey) {
  const response = await fetch(new Request(shellKey, { cache: 'no-cache' }));
  if (!isCacheable(response)) return { response, changed: false };
  const previous = await cache.match(shellKey, { ignoreSearch: true, ignoreVary: true });
  const nextText = await response.clone().text();
  const previousText = previous ? await previous.text() : null;
  await cache.put(shellKey, response.clone());
  return { response, changed: previousText !== null && previousText !== nextText };
}

/** 后台重新拉取；节流窗口内直接返回 null，不发请求。 */
function revalidate(cache, shellKey) {
  const now = Date.now();
  const last = lastRevalidated.get(shellKey);
  if (last !== undefined && now - last < REVALIDATE_MIN_INTERVAL_MS) {
    return Promise.resolve(null);
  }
  lastRevalidated.set(shellKey, now);
  // 用规范化后的 URL 重新构造请求：不能直接 fetch 原始导航请求。
  return revalidateWithChange(cache, shellKey);
}

/** 通知所有已打开的页面：某个数据文件的内容变了。 */
function notifyDataUpdated(shellKey) {
  if (!DATA_KEYS.has(shellKey)) return;
  // clients.matchAll 在极少数环境（无窗口客户端、旧内核）下不存在：
  // 缺它只是页面不自动更新，绝不能让它把后台校验整个抛成失败。
  if (!self.clients || typeof self.clients.matchAll !== 'function') return;
  self.clients.matchAll({ includeUncontrolled: true, type: 'window' })
    .then(clients => {
      clients.forEach(client => {
        try {
          client.postMessage({ type: 'finhot-data-updated', url: shellKey });
        } catch (error) {
          // 单个页面已关闭或正在卸载：通知失败不影响其它页面。
        }
      });
    })
    .catch(() => {
      // clients 不可用时静默降级：最坏情况只是页面不自动更新。
    });
}

async function serve(cache, shellKey, refresh) {
  // 读写两端都用规范化后的字符串作键，请求头天然一致，Vary: Accept-Encoding
  // 不会造成失配；显式 ignoreVary 只是防御源站将来改出别的 Vary 头。
  const cached = await cache.match(shellKey, { ignoreSearch: true, ignoreVary: true });
  // 有缓存立刻返回，后台更新由 event.waitUntil 兜住，不阻塞本次渲染。
  if (cached) return cached;
  const fresh = await refresh;
  if (fresh) return fresh.response;
  // 缓存被清空、且恰好落在节流窗口内：必须再补一次网络请求，
  // 否则用户会看到白屏而不是「稍慢一点」。
  return fetch(new Request(shellKey, { cache: 'no-cache' }));
}

/**
 * 小数据载荷：缓存够新就秒开，陈旧或缺失才先等网络。
 *
 * 超时后回退缓存而不是报错：这条链路实测出现过 6KB 文件等 124s，
 * 让用户干等网络等于把「打开快」重新退回去。
 *
 * 返回 fromCache，让调用方决定要不要通知页面：网络赢下时页面已经拿到新内容，
 * 再通知一次只会让它把同样的数据重渲染一遍。
 */
async function serveNetworkFirst(cache, shellKey, attempt) {
  const cached = await cache.match(shellKey, { ignoreSearch: true, ignoreVary: true });
  const fresh = attempt.then(result => (result ? result.response : null), () => null);
  if (cached && cachedAge(cached) <= NETWORK_FIRST_MAX_AGE_MS) {
    return { response: cached, fromCache: true };
  }

  let timer = null;
  const timeout = new Promise(resolve => {
    timer = setTimeout(() => resolve(null), NETWORK_FIRST_TIMEOUT_MS);
  });
  const winner = await Promise.race([fresh, timeout]);
  if (timer) clearTimeout(timer);
  if (winner) return { response: winner, fromCache: false };
  if (cached) return { response: cached, fromCache: true };
  const settled = await fresh;
  if (settled) return { response: settled, fromCache: false };
  // 既超时又没缓存、且网络也失败：只能再试一次直连，不能白屏。
  return { response: await fetch(new Request(shellKey, { cache: 'no-cache' })), fromCache: false };
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // 逐个预热并容忍失败：任何一个资源超时都不能让整个安装失败，
    // 否则 SW 永远装不上，页面退回无缓存状态。
    await Promise.all(APP_SHELL.map(async item => {
      const shellKey = normalize(new URL(item, self.location.href));
      try {
        await pull(cache, shellKey, '');
      } catch (error) {
        console.warn('[sw] 预热失败：' + item);
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // sw.js 自身必须永远走网络，否则更新检查会被自己的缓存挡住。
  if (url.pathname.endsWith('/sw.js')) return;

  let shellKey = null;
  if (SHELL_KEYS.has(normalize(url))) {
    shellKey = normalize(url);
  } else if (request.mode === 'navigate' && url.pathname === self.location.pathname.replace(/sw\.js$/, '')) {
    // 只有站点根目录 /finhot-web/ 才落到 index.html。
    // 不能写成「pathname 以 / 结尾」：那样 /finhot-web/reports/ 这类目录导航
    // 也会被喂首页，用户看到的是「点进去却是首页」而不是 404。
    shellKey = normalize(new URL('index.html', self.location.href));
  }
  // 白名单外一律不接管，避免把未知路径的错误页缓存下来。
  if (!shellKey) return;

  const cachePromise = caches.open(CACHE_NAME);
  const refresh = cachePromise.then(cache => revalidate(cache, shellKey));

  if (NETWORK_FIRST_KEYS.has(shellKey)) {
    const served = cachePromise.then(cache => serveNetworkFirst(cache, shellKey, refresh));
    event.respondWith(served.then(result => result.response));
    // 必须在事件处理函数里同步调用 waitUntil；放进 async 函数里等 await 之后
    // 再调会抛 InvalidStateError。
    // 只有回退到缓存时才通知：网络赢下时页面拿到的已经是新内容。
    event.waitUntil(Promise.all([served, refresh]).then(([result, revalidated]) => {
      if (result.fromCache && revalidated && revalidated.changed) notifyDataUpdated(shellKey);
    }, () => {}));
    return;
  }

  const served = cachePromise.then(cache => serve(cache, shellKey, refresh));
  event.respondWith(served);
  event.waitUntil(refresh.then(result => {
    if (result && result.changed) notifyDataUpdated(shellKey);
  }, () => {}));
});
