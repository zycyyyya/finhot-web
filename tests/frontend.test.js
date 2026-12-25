'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const dailyHtml = fs.readFileSync(path.join(root, 'daily.html'), 'utf8');
const fetchScript = fs.readFileSync(path.join(root, 'scripts', 'fetch.js'), 'utf8');
const styles = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');

[
  "{ slug: 'featured', label: '今日精选' }",
  "{ slug: 'insurance', label: '保险' }",
  "{ slug: 'privateFundSales', label: '私募' }",
  "{ slug: 'marketEducation', label: '投教' }",
  "{ slug: 'all', label: '全部' }",
].forEach(fragment => assert.ok(indexHtml.includes(fragment), `missing primary navigation: ${fragment}`));

assert.ok(indexHtml.includes('window.CONTENT_FILTERS'));
assert.ok(indexHtml.includes("return effectivePrimaryScene(item) === filter"));
assert.ok(indexHtml.includes("typeof item.selectedForFeatured === 'boolean'"));
assert.ok(indexHtml.includes('return contentMatches(item, activeContentFilter)'));
assert.ok(!indexHtml.includes('item.category === filter'));
assert.ok(indexHtml.includes('class="content-filter-bar"'));
assert.ok(indexHtml.includes('primary-scene-badge'));

assert.ok(fetchScript.includes('applyBusinessCuration(allItems, 24)'));
assert.ok(fetchScript.includes('window.CONTENT_FILTERS'));
assert.ok(fetchScript.includes("{ slug: 'insurance'"));
assert.ok(fetchScript.includes("{ slug: 'privateFundSales'"));
assert.ok(fetchScript.includes("{ slug: 'marketEducation'"));

assert.ok(styles.includes('.content-filter-bar'));
assert.ok(styles.includes('.primary-scene-insurance'));
assert.ok(styles.includes('.primary-scene-privateFundSales'));
assert.ok(styles.includes('.primary-scene-marketEducation'));
assert.ok(styles.includes('.content-filter-tab:focus-visible'));

// Macro reference board on the home page (data-driven from the pipeline)
assert.ok(!fs.existsSync(path.join(root, 'macro-2026-08.html')), 'internal macro file must not be published');
assert.ok(fs.existsSync(path.join(root, 'scripts', 'macro-view.js')), 'missing macro-view.js');
const macroViewScript = fs.readFileSync(path.join(root, 'scripts', 'macro-view.js'), 'utf8');
assert.ok(indexHtml.includes('id="macroBoard"'));
assert.ok(indexHtml.includes('scripts/macro-view.js'));
assert.ok(indexHtml.includes('MacroBoard.render'));
assert.ok(indexHtml.indexOf('id="macroBoard"') < indexHtml.indexOf('class="filter-shell"'),
  'macro board must render above the filters');
assert.ok(!dailyHtml.includes('id="macroBoard"'), 'daily page should no longer mount the macro board');
assert.ok(!dailyHtml.includes('macro-2026-08.html'), 'daily page must not link the internal macro file');
// The board only exposes pipeline-refreshed indicators; manual-verified rows stay out of the front-end view.
assert.ok(macroViewScript.includes("ind.mode === 'auto'"),
  'macro board must filter to auto-refreshed indicators only');
assert.ok(!macroViewScript.includes('isStale'),
  'manual-stale reminder was removed alongside manual rows');
// Each KPI states the date its own value was observed, so a monthly series like
// LPR is not mistaken for a stale board when its comparison names the prior month.
assert.ok(macroViewScript.includes('macro-kpi-asof'),
  'each KPI must render its own observation date');
assert.ok(macroViewScript.includes('shortDate'), 'observation date must be formatted for the card');
assert.ok(styles.includes('.macro-kpi-asof'), 'missing observation date badge styles');
assert.ok(fetchScript.includes('publicMacro(macro)'));
assert.ok(fetchScript.includes('formatMacroContext(macro)'));
assert.ok(styles.includes('.macro-board-wrap'));
assert.ok(styles.includes('.macro-board'));
assert.ok(styles.includes('.macro-kpi-grid'));
assert.ok(styles.includes('.macro-dir-up'));
assert.ok(styles.includes('.macro-dir-down'));
assert.ok(styles.includes('.macro-board[hidden]'));

// === 时间口径：统一按北京时间 ===
// 源站发布时间是北京时间墙上时钟；数据里存的是绝对时刻。
// 若前端用浏览器本地时区渲染，处在非 UTC+8 的机器上会看到差几小时的钟面，
// 排序口径也会跟着漂移 —— 所以必须显式固定 +08:00。
assert.ok(indexHtml.includes('var CN_OFFSET_MS = 8 * 3600000;'),
  'front end must pin the Beijing time offset');
assert.ok(indexHtml.includes('function beijingParts(iso)'),
  'front end must convert absolute time to Beijing wall clock');
assert.ok(indexHtml.includes('function timeSortKey(iso)'),
  'front end must sort by a fixed-offset key');
// 不得再直接用浏览器本地时区字段渲染时间
assert.ok(!indexHtml.includes('d.getHours()'),
  'front end must not render time with browser-local getHours()');
assert.ok(!indexHtml.includes('d.getMonth()'),
  'front end must not render time with browser-local getMonth()');
// 未来时间戳必须被自愈（回退 8h），避免单条坏数据霸占列表首位
assert.ok(indexHtml.includes('var FUTURE_TOLERANCE_MS = 2 * 3600000;'),
  'front end must define a future-timestamp tolerance');
assert.ok(indexHtml.includes('function normalizeStamp(iso)'),
  'front end must heal future timestamps');
assert.ok(indexHtml.includes('return t - CN_OFFSET_MS;'),
  'healing must roll the timestamp back by the 8h offset');
// 渲染与排序必须共用同一个规范化函数，避免两套口径各自漂移
assert.ok(indexHtml.includes('var t = normalizeStamp(iso);'),
  'sort key must go through normalizeStamp');
assert.ok(indexHtml.includes('var fixed = normalizeStamp(iso);'),
  'formatTime must go through normalizeStamp');
// 旧的钳制实现已被规范化取代，不应残留
assert.ok(!indexHtml.includes('if (ta > cap) ta = cap;'),
  'the old clamp-based sort must be gone');
assert.ok(!indexHtml.includes('function pad2(n)'),
  'pad2 became dead code after healing was introduced');

// === 今日主线（daily.html）===
// dailyHtml 与 styles 已在文件顶部读取，这里直接复用。
// 总评必须渲染在分点摘要之前：它是当天的总纲，不是补充说明。
assert.ok(dailyHtml.indexOf('id="takeawayArea"') > -1, 'daily.html must have a takeaway container');
assert.ok(dailyHtml.indexOf('id="takeawayArea"') < dailyHtml.indexOf('id="dailySummaryArea"'),
  'takeaway must come before the point-by-point summary');
assert.ok(dailyHtml.includes('renderTakeaway'), 'daily.html must render the takeaway block');
// 没有总评时整块不渲染，不留空壳。
assert.ok(/if \(!body\) \{\s*area\.innerHTML = '';\s*return;/.test(dailyHtml),
  'empty takeaway must clear the container, not leave an empty shell');
// 正文字段名必须与 normalizer 输出一致，否则永远取不到值。
assert.ok(dailyHtml.includes('analysis.dailyTakeaway'), 'daily.html must read analysis.dailyTakeaway');
assert.ok(/escapeHtml\(body\)/.test(dailyHtml), 'takeaway text must be escaped before injection');
assert.ok(styles.includes('.daily-takeaway-text'), 'takeaway needs its own typography rule');

// === 板块专用精简载荷 ===
// 背景：三个板块是三个独立 HTML，切换＝整页重载。原来三页都拉同一份全量数据
// （gzip 约 66KB），而日报只用 aiAnalysis + 被引用的条目、关于页只用 sourceHealth。
// 实测国内访问 GitHub Pages 首字节 1–6s，每切一次板块都要为用不上的字段再等一遍。
// 拆成两个小文件后：日报 gzip 约 7KB、关于页约 1KB。
const aboutHtml = fs.readFileSync(path.join(root, 'about.html'), 'utf8');
const healthViewScript = fs.readFileSync(path.join(root, 'scripts', 'health-view.js'), 'utf8');
const enrichWorkflow = fs.readFileSync(path.join(root, '.github', 'workflows', 'enrich.yml'), 'utf8');
const updateWorkflow = fs.readFileSync(path.join(root, '.github', 'workflows', 'update.yml'), 'utf8');

// 首页必须改用专用精简载荷：全量 data.js 里的 aiAnalysis / sourceHealth /
// keywordIndex 以及条目上的采集留档字段首页一个字节都用不到，
// 而这条链路实测 6KB 文件能等 124s —— 多传的就是多等的。
assert.ok(indexHtml.includes('<script src="data-home.js"></script>'), '首页必须引用 data-home.js');
assert.ok(!indexHtml.includes('src="data.js"'), '首页不得再引用全量 data.js');
// 日报与关于页必须改用各自的精简载荷，否则拆分等于没做。
assert.ok(dailyHtml.includes('<script src="data-daily.js"></script>'), '日报必须引用 data-daily.js');
assert.ok(!dailyHtml.includes('src="data.js"'), '日报不得再引用全量 data.js');
assert.ok(aboutHtml.includes('src="data-health.js"'), '关于页必须引用 data-health.js');
assert.ok(!aboutHtml.includes('src="data.js"'), '关于页不得再引用全量 data.js');

// fetch.js 必须真的写出这三个文件。
assert.ok(fetchScript.includes('data-home.js'), 'fetch.js 必须写出 data-home.js');
assert.ok(fetchScript.includes('data-daily.js'), 'fetch.js 必须写出 data-daily.js');
assert.ok(fetchScript.includes('data-health.js'), 'fetch.js 必须写出 data-health.js');
assert.ok(fetchScript.includes('function slimDailyItems'), '日报条目必须走 slimDailyItems 过滤');
assert.ok(fetchScript.includes('function slimHomeItems'), '首页条目必须走 slimHomeItems 过滤');
assert.ok(fetchScript.includes("key === 'evidenceItemIds'"), '必须按 evidenceItemIds 收集被引用的条目');
assert.ok(fetchScript.includes('const DAILY_FILE'), '必须声明 DAILY_FILE');
assert.ok(fetchScript.includes('const HEALTH_FILE'), '必须声明 HEALTH_FILE');
assert.ok(fetchScript.includes('const HOME_FILE'), '必须声明 HOME_FILE');

// === 首页字段白名单必须与 index.html 的实际读取点严格一致 ===
// 白名单少一个字段 = 首页渲染出空白；多一个字段 = 白传的字节。
// 这条断言从 index.html 反向扫 item.xxx，两边任何一侧改动都会在这里暴露。
{
  const used = new Set();
  for (const match of indexHtml.matchAll(/\bitem\.([a-zA-Z_][a-zA-Z0-9_]*)/g)) used.add(match[1]);
  const homeFields = new Set();
  const block = fetchScript.slice(
    fetchScript.indexOf('const HOME_ITEM_FIELDS'),
    fetchScript.indexOf('function slimHomeItems'),
  );
  for (const match of block.matchAll(/'([a-zA-Z_][a-zA-Z0-9_]*)'/g)) homeFields.add(match[1]);

  assert.ok(used.size > 0, '应从 index.html 扫到 item 字段');
  assert.ok(homeFields.size > 0, '应从 HOME_ITEM_FIELDS 扫到字段');
  [...used].forEach(field => {
    assert.ok(homeFields.has(field), `首页读取了 item.${field}，但 HOME_ITEM_FIELDS 未包含它`);
  });
  [...homeFields].forEach(field => {
    assert.ok(used.has(field), `HOME_ITEM_FIELDS 带了 ${field}，但首页并不读取它`);
  });
}

// 首页精简载荷必须自带三个导航常量：首页已不再加载全量 data.js，
// 少了任何一个，index.html 的导航栏会直接退回内置默认值或整页报「数据加载失败」。
// 必须对 homeLines 块切片断言：全文件 includes 会同时命中 data.js 的同名写入，
// 把首页载荷里那一行删掉也照样通过 —— 这种断言等于没写。
// 断言串里含 ${...}，必须用单引号普通字符串 —— 用模板字面量会被当成插值解析。
{
  const homeStart = fetchScript.indexOf('const homeLines = [');
  const homeEnd = fetchScript.indexOf('];', homeStart);
  assert.ok(homeStart > -1 && homeEnd > homeStart, '必须能定位到 homeLines 块');
  const homeBlock = fetchScript.slice(homeStart, homeEnd);
  assert.ok(homeBlock.includes('window.CATEGORIES = ${JSON.stringify(navCategories'),
    '首页载荷必须写出 window.CATEGORIES');
  assert.ok(homeBlock.includes('window.CONTENT_FILTERS = ${JSON.stringify(navContentFilters'),
    '首页载荷必须写出 window.CONTENT_FILTERS');
  assert.ok(homeBlock.includes('window.CATEGORY_CONFIG = ${JSON.stringify(navCategoryConfig'),
    '首页载荷必须写出 window.CATEGORY_CONFIG');
  // 首页载荷必须带 date / generatedAt / macro：缺 date 顶部时间会退回「今日」，
  // 缺 generatedAt 数据截至时间会空掉，缺 macro 宏观看板会整个不渲染。
  assert.ok(homeBlock.includes('date: output.date'), '首页载荷必须带 date');
  assert.ok(homeBlock.includes('generatedAt: output.generatedAt'), '首页载荷必须带 generatedAt');
  assert.ok(homeBlock.includes('macro: output.macro'), '首页载荷必须带 macro');
  assert.ok(homeBlock.includes('items: slimHomeItems(output)'), '首页载荷的条目必须走 slimHomeItems');
}

// 只带渲染「原文依据」链接要用的四个字段，多带一个字段都是白传的字节。
// 只截到函数自身的右花括号为止：再往后是 HOME_ITEM_FIELDS 的注释，
// 那段注释里按设计列出了 scoreBreakdown 等字段名，截进来会误判成「精简条目带了它」。
const dailyStart = fetchScript.indexOf('function slimDailyItems');
const slimFields = fetchScript.slice(dailyStart, fetchScript.indexOf('\n}', dailyStart) + 2);
['id: item.id', 'title: item.title', 'sourceName: item.sourceName', 'sourceUrl: item.sourceUrl']
  .forEach(fragment => assert.ok(slimFields.includes(fragment), `精简条目缺少字段: ${fragment}`));
assert.ok(!slimFields.includes('scoreBreakdown'), '精简条目不得带上评分明细');
assert.ok(!slimFields.includes('scenarioScores'), '精简条目不得带上场景分');

// 三个 workflow 都必须把新文件提交上去，否则线上页面会 404。
[enrichWorkflow, updateWorkflow].forEach((workflow, i) => {
  const name = i === 0 ? 'enrich.yml' : 'update.yml';
  assert.ok(workflow.includes('data-home.js'), `${name} 必须提交 data-home.js`);
  assert.ok(workflow.includes('data-daily.js'), `${name} 必须提交 data-daily.js`);
  assert.ok(workflow.includes('data-health.js'), `${name} 必须提交 data-health.js`);
});
// data.js 仍必须提交：fetch.js 的 loadExisting() 要从它读回 items 与 aiAnalysis
// 做增量去重和 cached 复用，裁剪或漏提交会直接破坏采集链路。
[enrichWorkflow, updateWorkflow].forEach((workflow, i) => {
  const name = i === 0 ? 'enrich.yml' : 'update.yml';
  assert.ok(/data\.js/.test(workflow), `${name} 必须继续提交全量 data.js`);
});

// === 数据热更新：三个页面都必须监听 SW 通知并重渲染 ===
// 缺了这一环，stale-while-revalidate 的新内容只会静静躺在缓存里，
// 页面永远停在打开那一刻的旧数据 —— 正是「关机第二天打开还是昨天的内容、
// 只能强制刷新」的根因。
assert.ok(indexHtml.includes('scripts/data-refresh.js'), '首页必须引入 data-refresh.js');
assert.ok(dailyHtml.includes('scripts/data-refresh.js'), '日报必须引入 data-refresh.js');
assert.ok(aboutHtml.includes('scripts/data-refresh.js'), '关于页必须引入 data-refresh.js');

assert.ok(indexHtml.includes("FinhotDataRefresh.listen({ file: 'data-home.js', onData: applyData })"),
  '首页必须监听 data-home.js 的更新并重渲染');
assert.ok(dailyHtml.includes("FinhotDataRefresh.listen({ file: 'data-daily.js', onData: applyData })"),
  '日报必须监听 data-daily.js 的更新并重渲染');
assert.ok(aboutHtml.includes("file: 'data-health.js'"), '关于页必须监听 data-health.js 的更新');
assert.ok(aboutHtml.includes('window.HealthBoard.render(window.FINHOT_DATA)'),
  '关于页重渲染必须走 HealthBoard.render');
// 关于页的数据与渲染脚本都是 defer，而监听注册写在普通内联脚本里：
// 不等 DOMContentLoaded 就直接读 window.FinhotDataRefresh 只会拿到 undefined，
// 监听被静默跳过 —— 页面看起来一切正常，只是永远不会自动更新。
assert.ok(aboutHtml.includes("window.addEventListener('DOMContentLoaded'"),
  '关于页的监听注册必须等 defer 脚本执行完（DOMContentLoaded）');

// 三个页面的渲染入口都必须是可重入的函数，不能是只跑一次的 IIFE：
// 数据脚本重新执行后要能再渲染一遍。
assert.ok(indexHtml.includes('function applyData()'), '首页必须有可重入的 applyData');
assert.ok(dailyHtml.includes('function applyData()'), '日报必须有可重入的 applyData');
assert.ok(healthViewScript.includes('window.HealthBoard = { render }'),
  'health-view.js 必须暴露可重入的 render');

// 重渲染必须重建条目索引：日报的「原文依据」按 id 查条目，
// 沿用旧索引会让新数据的证据链接全部解析失败。
assert.ok(dailyHtml.includes('function rebuildItemIndex()'), '日报重渲染必须重建 id → 条目索引');
assert.ok(dailyHtml.includes('rebuildItemIndex();'), 'applyData 必须调用 rebuildItemIndex');
// 重渲染必须清空容器，否则新旧两份内容会叠在一起。
assert.ok(dailyHtml.includes('container.innerHTML = totalHtml;'),
  '日报重渲染必须整体替换容器内容，不能只在内有内容时写入');

// 首页重渲染要保留已展开的分页，否则用户往下读时内容会被挤回第一页。
assert.ok(indexHtml.includes('var pagesLoaded = currentPage;'), '首页重渲染必须记住已展开的分页数');
assert.ok(indexHtml.includes('for (var p = 1; p < pagesLoaded; p++) renderFeed(true);'),
  '首页重渲染必须把已展开的分页补回来');

// === 数据截至时间必须常驻显示 ===
// 缓存可能先给旧内容，没有时间戳用户无从判断眼前数据是新的还是隔夜的。
assert.ok(indexHtml.includes('id="dataStamp"'), '首页必须有数据截至时间容器');
assert.ok(indexHtml.includes('function renderDataStamp()'), '首页必须实现 renderDataStamp');
assert.ok(indexHtml.includes('renderDataStamp();'), 'applyData 必须调用 renderDataStamp');
assert.ok(dailyHtml.includes('id="reportStamp"'), '日报必须有数据截至时间容器');
assert.ok(dailyHtml.includes('function renderStamp()'), '日报必须实现 renderStamp');
assert.ok(dailyHtml.includes('renderStamp();'), 'applyData 必须调用 renderStamp');
assert.ok(styles.includes('.report-stamp'), '日报数据时间需要样式');
// 时间必须按北京时间展示，与站点整体口径一致。
assert.ok(dailyHtml.includes("timeZone: 'Asia/Shanghai'"), '日报数据时间必须固定北京时间');
assert.ok(indexHtml.includes('beijingParts(data.generatedAt)'), '首页数据时间必须走北京时间换算');

// === 已提交的首页载荷必须真的能被执行 ===
// 载荷是生成物、随仓库提交，任何手工改动或重生成脚本的 bug 都会直接上线。
// 实测踩过：重生成时只取了导航常量的首行，把多行 JSON 截断成
// `window.CATEGORIES = [`，页面整片报「数据加载失败」而仓库里看不出任何异常。
// 源码断言（上面那些）管不到产物，这里必须真的执行一遍。
{
  const homePath = path.join(root, 'data-home.js');
  assert.ok(fs.existsSync(homePath), 'data-home.js 必须随仓库提交，否则下次 CI 运行前首页会 404');
  const sandbox = { window: {} };
  // eslint-disable-next-line no-new-func
  new Function('window', fs.readFileSync(homePath, 'utf8'))(sandbox.window);
  const w = sandbox.window;

  assert.ok(Array.isArray(w.CATEGORIES) && w.CATEGORIES.length > 0, '首页载荷的 CATEGORIES 必须可解析且非空');
  assert.ok(Array.isArray(w.CONTENT_FILTERS) && w.CONTENT_FILTERS.length > 0, '首页载荷的 CONTENT_FILTERS 必须可解析且非空');
  assert.ok(w.CATEGORY_CONFIG && w.CATEGORY_CONFIG.regulatory, '首页载荷的 CATEGORY_CONFIG 必须可解析');
  assert.ok(w.FINHOT_DATA && Array.isArray(w.FINHOT_DATA.items), '首页载荷的 FINHOT_DATA.items 必须是数组');
  assert.ok(w.FINHOT_DATA.items.length > 0, '首页载荷不能是空列表');
  assert.ok(typeof w.FINHOT_DATA.date === 'string' && w.FINHOT_DATA.date, '首页载荷必须带 date');
  assert.ok(typeof w.FINHOT_DATA.generatedAt === 'string' && w.FINHOT_DATA.generatedAt, '首页载荷必须带 generatedAt');

  // 载荷里的字段必须落在白名单内：多带字段就是把优化又退回去。
  const homeFields = new Set();
  const block = fetchScript.slice(
    fetchScript.indexOf('const HOME_ITEM_FIELDS'),
    fetchScript.indexOf('function slimHomeItems'),
  );
  for (const match of block.matchAll(/'([a-zA-Z_][a-zA-Z0-9_]*)'/g)) homeFields.add(match[1]);
  const stray = new Set();
  w.FINHOT_DATA.items.forEach(item => {
    Object.keys(item).forEach(key => { if (!homeFields.has(key)) stray.add(key); });
  });
  assert.strictEqual(stray.size, 0, `首页载荷出现了白名单外的字段：${[...stray].join(', ')}`);
}

// === cached 复用：证据为空时不得渲染「未绑定原文依据」===
// 复用上一轮正文时证据 id 已随条目轮换失效，后端会清空数组；此时再渲染那行字
// 读起来就像页面出错。ids 给了却解析不出来才是真失败，必须保留告警。
const evidenceStart = dailyHtml.indexOf('function renderEvidence(ids)');
const evidenceSrc = dailyHtml.slice(evidenceStart, dailyHtml.indexOf('\n  }', evidenceStart) + 4);
const renderEvidence = new Function(
  'escapeHtml',
  'itemById',
  'safeHttpUrl',
  `${evidenceSrc}; return renderEvidence;`,
)(
  value => String(value),
  { ok: { sourceName: '新华社', title: '标题', sourceUrl: 'https://example.com/a' } },
  value => (typeof value === 'string' && /^https?:/.test(value) ? value : ''),
);
assert.ok(renderEvidence(['ok']).includes('evidence-box'), '有依据时必须渲染链接');
assert.strictEqual(renderEvidence([]), '', '空数组不得渲染任何东西');
assert.strictEqual(renderEvidence(undefined), '', 'undefined 不得渲染任何东西');
assert.ok(renderEvidence(['missing']).includes('未绑定原文依据'), '给了 id 却解析不出时必须保留告警');

console.log('frontend tests passed');
