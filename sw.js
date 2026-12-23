'use strict';

/**
 * Service Worker：把三个板块的页面与数据载荷缓存到本地，切换板块不再等网络。
 *
 * 背景：三个板块是三个独立 HTML，切换＝整页重载。实测国内访问 GitHub Pages
 * 首字节 1–8s、吞吐 0.4–9 KB/s，于是每切一次板块都要重新等一遍网络；
 * 而 HTTP 缓存只有 max-age=600，超过 10 分钟每次点击都要重新下载 ——
 * 这正是「有时候秒开、有时候卡很久」的原因。
 *
 * 策略：stale-while-revalidate —— 有缓存立刻返回，同时后台重新拉取并更新缓存，
 * 下一次访问就是新内容。新闻站最看重「打开快」，晚一个加载的延迟可以接受。
 *
 * 约束（每一条都是踩过的坑）：
 * - 只接管同源 GET，且只接管白名单里的外壳资源与页面导航，其余一律走网络。
 * - sw.js 自身永不进缓存，否则更新检查会被自己的缓存挡住。
 * - 只缓存 200、非 opaque、未被重定向的响应；错误页一律不落盘。
 * - 安装时逐个预热、容忍失败：慢链路或临时 404 不能让 SW 永远装不上。
 * - 只读 request 的 method / url / mode，绝不拿原始 Request 去 fetch：
 *   导航请求的 mode 是 navigate，带 init 重新构造会直接抛 TypeError。
 */

const CACHE_NAME = 'finhot-shell-v1';

/** 站点外壳：三个页面 + 样式 + 各自的数据载荷 + 两个视图脚本。 */
const APP_SHELL = [
  'index.html',
  'daily.html',
  'about.html',
  'styles.css',
  'data.js',
  'data-daily.js',
  'data-health.js',
  'scripts/macro-view.js',
  'scripts/health-view.js',
];

/** 后台重新校验的最小间隔：用户连续切换板块时不重复拉同一份资源。 */
const REVALIDATE_MIN_INTERVAL_MS = 60 * 1000;

/** 缓存键统一成「源 + 路径」，去掉查询串，避免 ?t=123 之类把缓存打散。 */
function normalize(url) {
  return url.origin + url.pathname;
}

const SHELL_KEYS = new Set(APP_SHELL.map(item => normalize(new URL(item, self.location.href))));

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

/**
 * 拉取并按需写入缓存。返回本次拿到的响应；不可缓存的也原样返回，
 * 让首次访问能正常显示错误页，而不是被吞成网络异常。
 *
 * cache 模式：预热走默认（页面刚下载过，HTTP 缓存可直接命中，避免在慢链路上
 * 把 data.js 再完整下载一遍）；后台校验走 no-cache，确保真的拿到新内容。
 */
function pull(cache, shellKey, cacheMode) {
  return fetch(new Request(shellKey, cacheMode ? { cache: cacheMode } : undefined))
    .then(response => {
      if (!isCacheable(response)) return response;
      return cache.put(shellKey, response.clone()).then(() => response);
    });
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

/** 后台重新拉取；节流窗口内直接返回 null，不发请求。 */
function revalidate(cache, shellKey) {
  const now = Date.now();
  const last = lastRevalidated.get(shellKey);
  if (last !== undefined && now - last < REVALIDATE_MIN_INTERVAL_MS) {
    return Promise.resolve(null);
  }
  lastRevalidated.set(shellKey, now);
  // 用规范化后的 URL 重新构造请求：不能直接 fetch 原始导航请求。
  return pull(cache, shellKey, 'no-cache');
}

async function serve(cache, shellKey, refresh) {
  // 读写两端都用规范化后的字符串作键，请求头天然一致，Vary: Accept-Encoding
  // 不会造成失配；显式 ignoreVary 只是防御源站将来改出别的 Vary 头。
  const cached = await cache.match(shellKey, { ignoreSearch: true, ignoreVary: true });
  // 有缓存立刻返回，后台更新由 event.waitUntil 兜住，不阻塞本次渲染。
  if (cached) return cached;
  const fresh = await refresh;
  if (fresh) return fresh;
  // 缓存被清空、且恰好落在节流窗口内：必须再补一次网络请求，
  // 否则用户会看到白屏而不是「稍慢一点」。
  return fetch(new Request(shellKey, { cache: 'no-cache' }));
}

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
  // 必须在事件处理函数里同步调用 waitUntil；放进 async 函数里等 await 之后
  // 再调会抛 InvalidStateError。
  event.waitUntil(refresh.then(() => {}, () => {}));
  event.respondWith(cachePromise.then(cache => serve(cache, shellKey, refresh)));
});
