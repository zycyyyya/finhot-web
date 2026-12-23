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
const CACHE_NAME = 'finhot-shell-v1';

const SHELL_NAMES = [
  'index.html', 'daily.html', 'about.html', 'styles.css',
  'data.js', 'data-daily.js', 'data-health.js',
  'scripts/macro-view.js', 'scripts/health-view.js',
];

/** 构造一个最小 SW 运行时，返回事件派发器。 */
function loadServiceWorker(options = {}) {
  const { fetchImpl, store = new Map() } = options;
  const handlers = {};
  const state = { skipped: false, claimed: false, fetches: [] };

  const network = fetchImpl || (async () => new Response('ok', { status: 200 }));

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
    clients: { async claim() { state.claimed = true; } },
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
    /** 派发一次 fetch，返回 { intercepted, response }（后台任务已等待完成）。 */
    async fetch(request) {
      const event = makeEvent(request);
      handlers.fetch(event);
      const background = Promise.all(event.waits);
      if (!event.responded) {
        await background;
        return { intercepted: false, response: null };
      }
      const response = await event.responded;
      await background;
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
        if (String(request.url).endsWith('data.js')) return new Response('boom', { status: 404 });
        return new Response('ok', { status: 200 });
      },
    });
    await sw.install(); // 不抛错即通过
    assert.ok(!sw.bucket().has(BASE + 'data.js'), '404 响应不得进缓存');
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
      ['POST', { method: 'POST', url: BASE + 'data.js', mode: 'cors' }],
      ['跨域资源', get('https://example.com/data.js')],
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

  console.log('service worker tests passed');
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
