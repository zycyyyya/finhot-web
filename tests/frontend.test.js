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
const enrichWorkflow = fs.readFileSync(path.join(root, '.github', 'workflows', 'enrich.yml'), 'utf8');
const updateWorkflow = fs.readFileSync(path.join(root, '.github', 'workflows', 'update.yml'), 'utf8');

// 首页仍然用全量数据，行为不变。
assert.ok(indexHtml.includes('<script src="data.js"></script>'), '首页必须继续引用全量 data.js');
// 日报与关于页必须改用各自的精简载荷，否则拆分等于没做。
assert.ok(dailyHtml.includes('<script src="data-daily.js"></script>'), '日报必须引用 data-daily.js');
assert.ok(!dailyHtml.includes('src="data.js"'), '日报不得再引用全量 data.js');
assert.ok(aboutHtml.includes('src="data-health.js"'), '关于页必须引用 data-health.js');
assert.ok(!aboutHtml.includes('src="data.js"'), '关于页不得再引用全量 data.js');

// fetch.js 必须真的写出这两个文件，且日报条目按 evidenceItemIds 过滤、只带四个字段。
assert.ok(fetchScript.includes('data-daily.js'), 'fetch.js 必须写出 data-daily.js');
assert.ok(fetchScript.includes('data-health.js'), 'fetch.js 必须写出 data-health.js');
assert.ok(fetchScript.includes('function slimDailyItems'), '日报条目必须走 slimDailyItems 过滤');
assert.ok(fetchScript.includes("key === 'evidenceItemIds'"), '必须按 evidenceItemIds 收集被引用的条目');
assert.ok(fetchScript.includes('const DAILY_FILE'), '必须声明 DAILY_FILE');
assert.ok(fetchScript.includes('const HEALTH_FILE'), '必须声明 HEALTH_FILE');
// 只带渲染「原文依据」链接要用的四个字段，多带一个字段都是白传的字节。
const slimFields = fetchScript.slice(
  fetchScript.indexOf('function slimDailyItems'),
  fetchScript.indexOf('// === Main ==='),
);
['id: item.id', 'title: item.title', 'sourceName: item.sourceName', 'sourceUrl: item.sourceUrl']
  .forEach(fragment => assert.ok(slimFields.includes(fragment), `精简条目缺少字段: ${fragment}`));
assert.ok(!slimFields.includes('scoreBreakdown'), '精简条目不得带上评分明细');
assert.ok(!slimFields.includes('scenarioScores'), '精简条目不得带上场景分');

// 两个 workflow 都必须把新文件提交上去，否则线上页面会 404。
[enrichWorkflow, updateWorkflow].forEach((workflow, i) => {
  const name = i === 0 ? 'enrich.yml' : 'update.yml';
  assert.ok(workflow.includes('data-daily.js'), `${name} 必须提交 data-daily.js`);
  assert.ok(workflow.includes('data-health.js'), `${name} 必须提交 data-health.js`);
});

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
