'use strict';

/**
 * Service Worker 行为测试。
 *
 * 仓库里没有浏览器自动化依赖，而 SW 的坑几乎都在运行时（缓存键、导航请求模式、
 * 预热失败、错误页落盘、节流窗口），只做源码字符串断言等于没测。所以这里搭一个
 * 最小 SW 运行时，把真实的 sw.js 源码原样跑起来，逐条验行为。
 *
 * 刻意不 mock 被测对象：sw.js 一个字都不改，测的就是它本身。
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const swSource = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const BASE = 'https://zycyyyya.github.io/finhot-web/';
const CACHE_NAME = 'finhot-shell-v2';

const SHELL_NAMES = [
  'index.html', 'daily.html', 'about.html', 'styles.css',
  'data-home.js', 'data-daily.js', 'data-health.js',
  'scripts/macro-view.js', 'scripts/health-view.js', 'scripts/data-refresh.js',
];

const DATA_NAMES = ['data-home.js', 'data-daily.js', 'data-health.js'];
const NETWORK_FIRST_NAMES = ['data-daily.js', 'data-health.js'];

/** 构造一个最小 SW 运行时，返回事件派发器。 */
function loadServiceWorker(options = {}) {
  const { fetchImpl, store = new Map() } = options;
  const handlers = {};
  const state = { skipped: false, claimed: false, fetches: [], messages: [] };

  // 网络实现必须可热替换：预热阶段要正常，安装之后才换成「永不返回」的慢链路。
  // 若把慢实现直接传给 loadServiceWorker，安装预热会永久挂住。
  let network = fetchImpl || (async () => new Response('ok', { status: 200 }));

  const caches = {
    async open(name) {
      if (!store.has(name)) store.set(name, new Map());
      const bucket = store.get(name);
      return {
        async put(key, response) { bucket.set(key, response); },
        // 真实 Cache API 每次 match 都返回新的 Response。直接回同一个对象会让
        // body 被读一次就报废，测出「Body has already been read」这种假故障。
        async match(key) {
          const hit = bucket.get(key);
          return hit ? hit.clone() : undefined;
        },
      };
    },
    async keys() { return [...store.keys()]; },
    async delete(name) { return store.delete(name); },
  };

  const self = {
    location: new URL(BASE + 'sw.js'),
    addEventListener(type, fn) { handlers[type] = fn; },
    async skipWaiting() { state.skipped = true; },
    clients: {
      async claim() { state.claimed = true; },
      async matchAll() {
        return [{ postMessage(payload) { state.messages.push(payload); } }];
      },
    },
  };

  const trackedFetch = (input) => {
    const url = typeof input === 'string' ? input : input.url;
    state.fetches.push(url);
    return network(input);
  };

  // eslint-disable-next-line no-new-func
  new Function('self', 'caches', 'fetch', 'Request', 'Response', 'URL', 'console',
    swSource)(self, caches, trackedFetch, Request, Response, URL, console);

  const makeEvent = (request) => {
    const waits = [];
    const event = {
      request,
      waitUntil(promise) { waits.push(promise); },
      respondWith(promise) { event.responded = promise; },
      responded: null,
      waits,
    };
    return event;
  };

  return {
    state,
    store,
    bucket(name = CACHE_NAME) { return store.get(name); },
    /** 热替换网络实现：装完之后再换成慢链路，避免预热阶段永久挂住。 */
    setNetwork(impl) { network = impl; },
    /** 读缓存里的正文。必须 clone：真实 Cache 里的响应不会被「读掉」。 */
    cachedText(name) {
      const hit = this.bucket().get(BASE + name);
      return hit ? hit.clone().text() : null;
    },
    async install() {
      const event = makeEvent({ method: 'GET', url: BASE + 'sw.js', mode: 'no-cors' });
      handlers.install(event);
      await Promise.all(event.waits);
    },
    async activate() {
      const event = makeEvent({ method: 'GET', url: BASE + 'sw.js', mode: 'no-cors' });
      handlers.activate(event);
      await Promise.all(event.waits);
    },
    /**
     * 派发一次 fetch，返回 { intercepted, response }。
     *
     * 后台任务默认一并等待，但 slowBackground=true 时只等响应本身：
     * 「网络永不返回」这类用例里后台校验会永久挂住，等它等于让整个测试进程
     * 因为事件循环清空而提前以 0 退出 —— 表现为「没报错也没输出通过标记」的假通过。
     */
    async fetch(request, { waitBackground = true } = {}) {
      const event = makeEvent(request);
      handlers.fetch(event);
      const background = Promise.all(event.waits).then(() => {}, () => {});
      if (!event.responded) {
        await background;
        return { intercepted: false, response: null };
      }
      const response = await event.responded;
      if (waitBackground) await background;
      return { intercepted: true, response };
    },
  };
}

const get = (url, mode = 'cors') => ({ method: 'GET', url, mode });

/** 每次请求返回自增内容，便于判断命中的是哪一次的网络结果。 */
function countingNetwork(overrides = {}) {
  const counter = { n: 0, urls: [] };
  const impl = async (input) => {
    const url = typeof input === 'string' ? input : input.url;
    counter.urls.push(url);
    if (overrides[url]) return overrides[url](counter);
    counter.n += 1;
    return new Response('body-' + counter.n, { status: 200 });
  };
  return { counter, impl };
}

async function main() {
  // === 安装：预热全部外壳资源 ===
  {
    const sw = loadServiceWorker({});
    await sw.install();
    const bucket = sw.bucket();
    assert.ok(bucket, '安装必须创建缓存 ' + CACHE_NAME);
    SHELL_NAMES.forEach(name => {
      assert.ok(bucket.has(BASE + name), `预热缺少 ${name}`);
    });
    assert.ok(sw.state.skipped, '安装必须 skipWaiting，否则首次访问要等下一次导航才生效');
  }

  // === 安装：单个资源失败不能让整个 SW 装不上 ===
  {
    const sw = loadServiceWorker({
      fetchImpl: async (request) => {
        if (String(request.url).endsWith('data-home.js')) return new Response('boom', { status: 404 });
        return new Response('ok', { status: 200 });
      },
    });
    await sw.install(); // 不抛错即通过
    assert.ok(!sw.bucket().has(BASE + 'data-home.js'), '404 响应不得进缓存');
    assert.ok(sw.bucket().has(BASE + 'daily.html'), '其它资源仍应预热成功');
  }

  // === 安装：网络整体不可用也不能让安装失败 ===
  {
    const sw = loadServiceWorker({
      fetchImpl: async () => { throw new Error('network down'); },
    });
    await sw.install(); // 不抛错即通过
    assert.ok(sw.state.skipped, '全部预热失败时仍应完成安装');
  }

  // === 激活：清掉旧版本缓存并接管页面 ===
  {
    const store = new Map([['finhot-shell-v0', new Map()], [CACHE_NAME, new Map()]]);
    const sw = loadServiceWorker({ store });
    await sw.activate();
    assert.deepStrictEqual([...store.keys()], [CACHE_NAME], '激活必须删除旧版本缓存');
    assert.ok(sw.state.claimed, '激活必须 clients.claim，否则已打开的页面不受控');
  }

  // === 不接管：非 GET / 跨域 / sw.js 自身 / 白名单外路径 ===
  {
    const sw = loadServiceWorker({});
    await sw.install();
    const cases = [
      ['POST', { method: 'POST', url: BASE + 'data-home.js', mode: 'cors' }],
      ['跨域资源', get('https://example.com/data-home.js')],
      // 跨域根路径导航是最危险的一条：它会命中「pathname 以 / 结尾」的分支，
      // 若没有同源护栏，就会把我们自己的 index.html 喂给外部站点。
      ['跨域根路径导航', get('https://example.com/', 'navigate')],
      // 跨域但 pathname 与本站根目录完全相同：这条专门用来证明同源护栏不是冗余的。
      // 白名单存的是绝对 URL，挡不住它；根路径分支又只看 pathname。
      ['跨域同路径导航', get('https://evil.example/finhot-web/', 'navigate')],
      ['sw.js 自身', get(BASE + 'sw.js')],
      ['白名单外路径', get(BASE + 'reports/x.json')],
      ['白名单外路径导航', get(BASE + 'reports/', 'navigate')],
    ];
    for (const [label, request] of cases) {
      const result = await sw.fetch(request);
      assert.strictEqual(result.intercepted, false, `${label} 不应被接管`);
    }
  }

  // === 缓存命中立刻返回，同时后台更新；下一次拿到新内容 ===
  {
    const { counter, impl } = countingNetwork();
    const sw = loadServiceWorker({ fetchImpl: impl });
    await sw.install();
    const cachedBody = await sw.cachedText('daily.html');
    assert.ok(cachedBody, '安装后应已有缓存');
    const before = counter.n;

    const first = await sw.fetch(get(BASE + 'daily.html', 'navigate'));
    assert.ok(first.intercepted, '外壳路径必须被接管');
    assert.strictEqual(await first.response.text(), cachedBody, '有缓存必须立刻返回缓存内容');
    assert.strictEqual(counter.n, before + 1, '同时后台重新校验一次（stale-while-revalidate）');

    const refreshed = await sw.cachedText('daily.html');
    assert.notStrictEqual(refreshed, cachedBody, '后台校验必须把新内容写回缓存');

    const second = await sw.fetch(get(BASE + 'daily.html', 'navigate'));
    assert.strictEqual(await second.response.text(), refreshed, '下一次访问应拿到新内容');
    assert.strictEqual(counter.n, before + 1, '节流窗口内不应再次发起后台请求');
  }

  // === 无缓存时走网络并写入缓存 ===
  {
    const { counter, impl } = countingNetwork();
    const sw = loadServiceWorker({ fetchImpl: impl });
    await sw.install();
    sw.bucket().clear();
    const before = counter.n;

    const result = await sw.fetch(get(BASE + 'data-health.js'));
    assert.ok(result.intercepted);
    assert.strictEqual(await result.response.text(), 'body-' + (before + 1), '无缓存时走网络');
    assert.ok(sw.bucket().has(BASE + 'data-health.js'), '网络结果必须写入缓存');
  }

  // === 站点根路径落到 index.html ===
  {
    const sw = loadServiceWorker({});
    await sw.install();
    const result = await sw.fetch(get(BASE, 'navigate'));
    assert.ok(result.intercepted, '根路径导航必须被接管');
    assert.strictEqual(await result.response.text(), 'ok', '根路径应命中 index.html 的缓存');
  }

  // === 60 秒内不重复后台校验，避免连续切换时反复下载 ===
  {
    const { counter, impl } = countingNetwork();
    const sw = loadServiceWorker({ fetchImpl: impl });
    await sw.install();
    const before = counter.n;
    await sw.fetch(get(BASE + 'about.html', 'navigate'));
    const afterFirst = counter.n;
    assert.strictEqual(afterFirst, before + 1, '首次访问应发起一次后台校验');
    await sw.fetch(get(BASE + 'about.html', 'navigate'));
    await sw.fetch(get(BASE + 'about.html', 'navigate'));
    assert.strictEqual(counter.n, afterFirst, '节流窗口内不得再次发起后台请求');
  }

  // === 节流窗口内缓存被清空：必须补一次网络请求，不能白屏 ===
  {
    const { counter, impl } = countingNetwork();
    const sw = loadServiceWorker({ fetchImpl: impl });
    await sw.install();
    await sw.fetch(get(BASE + 'styles.css')); // 进入节流窗口
    sw.bucket().clear();
    const before = counter.n;
    const result = await sw.fetch(get(BASE + 'styles.css'));
    assert.ok(result.intercepted);
    assert.strictEqual(await result.response.text(), 'body-' + (before + 1),
      '缓存缺失且处于节流窗口时必须回退网络');
  }

  // === 错误页 / 重定向 / opaque 响应不落盘 ===
  {
    const sw = loadServiceWorker({
      fetchImpl: async (request) => {
        const url = String(request.url);
        if (url.endsWith('styles.css')) return new Response('404', { status: 404 });
        if (url.endsWith('about.html')) {
          return { status: 200, type: 'basic', redirected: true, ok: true, clone() { return this; } };
        }
        if (url.endsWith('daily.html')) {
          return { status: 200, type: 'opaque', redirected: false, ok: true, clone() { return this; } };
        }
        return new Response('ok', { status: 200 });
      },
    });
    await sw.install();
    const bucket = sw.bucket();
    assert.ok(!bucket.has(BASE + 'styles.css'), '404 不得进缓存');
    assert.ok(!bucket.has(BASE + 'about.html'), '重定向响应不得进缓存');
    assert.ok(!bucket.has(BASE + 'daily.html'), 'opaque 响应不得进缓存');
    assert.ok(bucket.has(BASE + 'index.html'), '正常响应仍应缓存');
  }

  // === 不可缓存的响应仍要原样返回，不能吞成网络异常 ===
  {
    const sw = loadServiceWorker({
      fetchImpl: async () => new Response('not found', { status: 404 }),
    });
    await sw.install();
    sw.bucket().clear();
    const result = await sw.fetch(get(BASE + 'daily.html', 'navigate'));
    assert.strictEqual(result.response.status, 404, '首次访问遇到 404 必须原样返回');
  }

  // === 三个页面都必须注册 SW，且放在 load 之后 ===
  {
    ['index.html', 'daily.html', 'about.html'].forEach(name => {
      const html = fs.readFileSync(path.join(root, name), 'utf8');
      assert.ok(html.includes("navigator.serviceWorker.register('sw.js')"), `${name} 必须注册 sw.js`);
      assert.ok(html.includes("addEventListener('load'"), `${name} 必须在 load 之后注册`);
      assert.ok(html.includes("'serviceWorker' in navigator"), `${name} 必须做能力检测`);
      assert.ok(html.includes("location.protocol.indexOf('http') === 0"), `${name} 必须排除 file:// 协议`);
    });
  }

  // === sw.js 不得被自己缓存 ===
  {
    assert.ok(/endsWith\('\/sw\.js'\)/.test(swSource), '必须显式放行 sw.js 自身的更新检查');
  }

  // === 外壳清单必须覆盖页面实际引用，漏一个就会静默退回慢路径 ===
  {
    const referenced = new Set();
    ['index.html', 'daily.html', 'about.html'].forEach(name => {
      const html = fs.readFileSync(path.join(root, name), 'utf8');
      for (const match of html.matchAll(/(?:src|href)="([^"#?:]+)"/g)) {
        const ref = match[1];
        if (ref.endsWith('.js') || ref.endsWith('.css')) referenced.add(ref);
      }
    });
    assert.ok(referenced.size > 0, '应扫到页面的静态资源引用');
    referenced.forEach(ref => {
      assert.ok(SHELL_NAMES.includes(ref), `页面引用了 ${ref}，但 APP_SHELL 未包含它`);
    });
    // 反向也成立：清单里的每个文件都必须真实存在，否则预热全是 404。
    SHELL_NAMES.forEach(ref => {
      assert.ok(fs.existsSync(path.join(root, ref)), `APP_SHELL 里的 ${ref} 在仓库中不存在`);
    });
  }

  // === 源码护栏：不得拿原始 Request 去 fetch（导航请求会抛 TypeError） ===
  {
    assert.ok(!/fetch\(\s*request\s*[,)]/.test(swSource), '不得直接 fetch 原始 request');
    assert.ok(!/fetch\(\s*event\.request/.test(swSource), '不得直接 fetch event.request');
  }

  // === 数据更新通知：后台校验发现内容变了，必须 postMessage 告诉页面 ===
  // 这是「关机第二天打开还是旧数据」的根因修复：没有它，新内容只静静躺在缓存里，
  // 页面永远停在打开那一刻的旧内容，只能靠强制刷新。
  {
    const { counter, impl } = countingNetwork();
    const sw = loadServiceWorker({ fetchImpl: impl });
    await sw.install();
    assert.strictEqual(sw.state.messages.length, 0, '安装预热不应发通知：页面还没打开');

    await sw.fetch(get(BASE + 'data-home.js'));
    const notified = sw.state.messages.filter(m => m.type === 'finhot-data-updated');
    assert.strictEqual(notified.length, 1, '数据文件内容变化必须通知页面');
    assert.strictEqual(notified[0].url, BASE + 'data-home.js', '通知必须带上变化的文件 URL');
    assert.ok(counter.n > 0);
  }

  // === 内容没变就不该通知：否则每次后台校验都会让页面白重渲染一次 ===
  {
    const sw = loadServiceWorker({
      fetchImpl: async () => new Response('same-body', { status: 200 }),
    });
    await sw.install();
    await sw.fetch(get(BASE + 'data-home.js'));
    assert.strictEqual(sw.state.messages.length, 0, '内容未变化时不得通知页面');
  }

  // === 非数据文件不得通知：页面外壳变了不需要重渲染数据 ===
  {
    const { impl } = countingNetwork();
    const sw = loadServiceWorker({ fetchImpl: impl });
    await sw.install();
    await sw.fetch(get(BASE + 'styles.css'));
    await sw.fetch(get(BASE + 'index.html', 'navigate'));
    assert.strictEqual(sw.state.messages.length, 0, '样式与页面外壳变化不得触发数据更新通知');
  }

  // === 首次访问（缓存里没有旧内容）不得通知：页面拿到的就是这份新数据 ===
  {
    const { impl } = countingNetwork();
    const sw = loadServiceWorker({ fetchImpl: impl });
    await sw.install();
    sw.bucket().clear();
    await sw.fetch(get(BASE + 'data-home.js'));
    assert.strictEqual(sw.state.messages.length, 0, '无旧内容可比对时不得通知');
  }

  // === 小数据载荷：缓存够新时必须秒开，不能为了「拿新的」让用户等网络 ===
  {
    const { counter, impl } = countingNetwork();
    const sw = loadServiceWorker({ fetchImpl: impl });
    await sw.install();
    // 预热写进去的响应没有 Date 头，等价于「年龄无限大」，必须先补一个新鲜的。
    sw.bucket().set(
      BASE + 'data-daily.js',
      new Response('fresh-cached', { status: 200, headers: { date: new Date().toUTCString() } }),
    );
    const before = counter.n;
    const result = await sw.fetch(get(BASE + 'data-daily.js'));
    assert.strictEqual(await result.response.text(), 'fresh-cached',
      '缓存够新时必须立刻返回缓存，不能等网络');
    assert.strictEqual(counter.n, before + 1, '后台仍应校验一次');
  }

  // === 小数据载荷：缓存陈旧时先等网络，隔夜打开直接是新的 ===
  {
    const sw = loadServiceWorker({
      fetchImpl: async () => new Response('from-network', { status: 200 }),
    });
    await sw.install();
    sw.bucket().set(
      BASE + 'data-daily.js',
      new Response('stale-cached', {
        status: 200,
        headers: { date: new Date(Date.now() - 24 * 3600000).toUTCString() },
      }),
    );
    const result = await sw.fetch(get(BASE + 'data-daily.js'));
    assert.strictEqual(await result.response.text(), 'from-network',
      '缓存陈旧时必须优先网络，隔夜打开才能直接拿到新数据');
  }

  // === 缓存拿不到 Date 头时必须当陈旧处理 ===
  // 判据不能反过来：拿不到时间戳就当新鲜，等于永远喂旧数据，
  // 正是「关机第二天打开还是昨天内容」的那种故障。
  {
    const sw = loadServiceWorker({
      fetchImpl: async () => new Response('from-network', { status: 200 }),
    });
    await sw.install();
    sw.bucket().set(BASE + 'data-daily.js', new Response('no-date-cached', { status: 200 }));
    const result = await sw.fetch(get(BASE + 'data-daily.js'));
    assert.strictEqual(await result.response.text(), 'from-network',
      '缓存缺 Date 头时必须走网络，不能当新鲜缓存直接返回');
  }

  // === 小数据载荷：网络赢下时不得再通知页面重渲染（页面已拿到新内容） ===
  {
    const sw = loadServiceWorker({
      fetchImpl: async () => new Response('from-network', { status: 200 }),
    });
    await sw.install();
    sw.bucket().set(
      BASE + 'data-health.js',
      new Response('stale-cached', {
        status: 200,
        headers: { date: new Date(Date.now() - 24 * 3600000).toUTCString() },
      }),
    );
    await sw.fetch(get(BASE + 'data-health.js'));
    assert.strictEqual(sw.state.messages.length, 0,
      '网络已赢下时不得通知：页面手里就是新内容，再通知只会让它白渲染一遍');
  }

  // === 小数据载荷：网络超时必须回退缓存，绝不能让用户干等 ===
  // 实测这条链路出现过 6KB 文件等 124s，让用户等网络等于把「打开快」退回去。
  {
    const sw = loadServiceWorker({});
    await sw.install();
    sw.bucket().set(
      BASE + 'data-daily.js',
      new Response('stale-cached', {
        status: 200,
        headers: { date: new Date(Date.now() - 24 * 3600000).toUTCString() },
      }),
    );
    // 装完之后才换成永不返回的慢链路：预热阶段就用它会让安装永久挂住。
    sw.setNetwork(async () => new Promise(() => {}));

    const started = Date.now();
    const result = await sw.fetch(get(BASE + 'data-daily.js'), { waitBackground: false });
    const elapsed = Date.now() - started;
    assert.strictEqual(await result.response.text(), 'stale-cached', '超时必须回退缓存');
    assert.ok(elapsed < 4000, `超时上限应约 2.5s，实际 ${elapsed}ms`);
  }

  // === 大载荷（data-home.js）不得走网络优先：73KB 在慢链路上等不起 ===
  {
    const sw = loadServiceWorker({});
    await sw.install();
    sw.setNetwork(async () => new Promise(() => {}));

    const started = Date.now();
    const result = await sw.fetch(get(BASE + 'data-home.js'), { waitBackground: false });
    const elapsed = Date.now() - started;
    assert.strictEqual(await result.response.text(), 'ok', '大载荷必须立刻返回缓存');
    assert.ok(elapsed < 1000, `大载荷必须秒开，实际 ${elapsed}ms`);
  }

  // === 通知失败不得连累后台校验：clients 不可用时仍要正常写回缓存 ===
  {
    const { impl } = countingNetwork();
    const sw = loadServiceWorker({ fetchImpl: impl });
    await sw.install();
    // 把 clients.matchAll 换成会抛错的实现。
    const handlers = {};
    const brokenSelf = {
      location: new URL(BASE + 'sw.js'),
      addEventListener(type, fn) { handlers[type] = fn; },
      async skipWaiting() {},
      clients: {
        async claim() {},
        async matchAll() { throw new Error('clients unavailable'); },
      },
    };
    const store = sw.store;
    // eslint-disable-next-line no-new-func
    new Function('self', 'caches', 'fetch', 'Request', 'Response', 'URL', 'console',
      swSource)(brokenSelf, {
        async open(name) {
          if (!store.has(name)) store.set(name, new Map());
          const bucket = store.get(name);
          return {
            async put(key, response) { bucket.set(key, response); },
            async match(key) { const hit = bucket.get(key); return hit ? hit.clone() : undefined; },
          };
        },
        async keys() { return [...store.keys()]; },
        async delete(name) { return store.delete(name); },
      }, impl, Request, Response, URL, console);

    const waits = [];
    const event = {
      request: get(BASE + 'data-home.js'),
      waitUntil(p) { waits.push(p); },
      respondWith(p) { event.responded = p; },
      responded: null,
    };
    handlers.fetch(event);
    await event.responded;
    await Promise.all(waits); // 不抛错即通过
    assert.ok(store.get(CACHE_NAME).has(BASE + 'data-home.js'), '通知失败时仍必须写回缓存');
  }

  console.log('service worker tests passed');
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
