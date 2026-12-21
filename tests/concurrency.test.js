'use strict';

// 并发化改造的等价性契约。
//
// 这轮优化的核心主张是「并发取、按原顺序落库，结果逐字节不变」。
// 断言不能只写「跑通了」——必须证明两件事同时成立：
//   1) 真的并发了（否则优化没生效，测试却绿着）；
//   2) 产出与串行版本完全一致（否则就是拿正确性换速度）。
// 少了任何一条，这类改造就会在几个月后变成一个查不出来的隐性行为漂移。

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const core = require(path.join(root, 'scripts/core.js'));
const { fetchHuibaoxian } = require(path.join(root, 'scripts/huibaoxian.js'));
const { refreshMacro } = require(path.join(root, 'scripts/macro.js'));

// ───────────────────────── 1. 相似度记忆化 ─────────────────────────

// 记忆化前的实现，与 core.js 的原始逻辑逐行一致。
function legacyEventSimilarity(left, right) {
  const jaccard = core.jaccardSimilarity(left, right);
  const subjectA = core.primarySubject(left);
  const subjectB = core.primarySubject(right);
  if (subjectA && subjectA === subjectB && core.sharedTopicCount(left, right) >= 1) {
    return Math.max(jaccard, 0.62);
  }
  return jaccard;
}

// 覆盖：同主体同主题（走锚点下限）、纯 Jaccard、完全不相关、数字标题、边界输入。
const SIMILARITY_INPUTS = [
  '中国人寿发布2026年半年报，净利润同比增长12%',
  '中国人寿上半年净利润同比增长12%',
  '中国人寿回应偿付能力充足率问题',
  '平安集团宣布回购计划',
  '平安集团回购计划落地',
  '证监会发布新一轮退市制度修订',
  '美联储议息会议维持利率不变',
  '上海黄金交易所Au99.99收盘价上涨',
  '123',
  '0',
  '',
  '   ',
  null,
  undefined,
  {},
  [],
];

for (let i = 0; i < SIMILARITY_INPUTS.length; i += 1) {
  for (let j = 0; j < SIMILARITY_INPUTS.length; j += 1) {
    const left = SIMILARITY_INPUTS[i];
    const right = SIMILARITY_INPUTS[j];
    assert.strictEqual(
      core.eventSimilarity(left, right),
      legacyEventSimilarity(left, right),
      `记忆化后与旧实现不一致：(${JSON.stringify(left)}, ${JSON.stringify(right)})`
    );
  }
}

// 缓存键必须是原始值本身，而不是 String(title || '') 之类的归一化值。
// 这条无法用「结果不同」来证（0 / '' / null / undefined 在旧实现里本就得同结果），
// 真正能证的是上面那张全量交叉表：17 个输入两两比较，含 null / undefined / 0 / '' / {} / []，
// 只要键被归一化成同一个值而特征不同，表里就会出现不一致。
assert.strictEqual(core.eventSimilarity(null, '中国人寿'), legacyEventSimilarity(null, '中国人寿'));

// ───────────────────────── 2. 慧保天下：串行 vs 并发 ─────────────────────────

const HB_BASE = 'http://www.huibaoxian.com.cn';
const HB_CATEGORIES = ['kb', 'yc', 'pc', 'cj', 'qc'];

function hbListHtml(cat, count) {
  const blocks = [];
  for (let i = 1; i <= count; i += 1) {
    const day = String(10 + i).padStart(2, '0');
    blocks.push(
      `<dl><h3><a href="${HB_BASE}/htm/${cat}/202610${day}/100${i}.html">${cat}栏目第${i}篇</a></h3>`
      + `<dd><p>列表页摘要${i}</p></dd></dl>`
    );
  }
  return blocks.join('\n');
}

function hbDetailHtml(cat, i) {
  const day = String(10 + i).padStart(2, '0');
  return `<div class="hl_c_title"><h2>${cat}栏目第${i}篇</h2></div>`
    + `<div class="hl_c_twid">2026-10-${day} 11:56</div>`
    + `<div class="hl_c_wcid">详情页导语${i}</div>`
    + `<div class="hl_body"><p>正文段落${i}</p></div>`;
}

function makeHbFetcher(delayMs) {
  const stats = { calls: 0, inFlight: 0, maxInFlight: 0 };
  const fetchText = async url => {
    stats.calls += 1;
    stats.inFlight += 1;
    stats.maxInFlight = Math.max(stats.maxInFlight, stats.inFlight);
    try {
      await new Promise(resolve => setTimeout(resolve, delayMs));
      const listMatch = url.match(/\/htm\/([a-z]+)\/$/);
      if (listMatch) return hbListHtml(listMatch[1], 4);
      const detailMatch = url.match(/\/htm\/([a-z]+)\/\d{8}\/(\d+)\.html$/);
      if (detailMatch) return hbDetailHtml(detailMatch[1], Number(detailMatch[2]) % 100);
      throw new Error(`unexpected url: ${url}`);
    } finally {
      stats.inFlight -= 1;
    }
  };
  return { fetchText, stats };
}

async function hbEquivalence() {
  const serial = makeHbFetcher(5);
  const parallel = makeHbFetcher(5);

  const serialResult = await fetchHuibaoxian({
    concurrency: 1,
    maxPagesPerCategory: 1,
    maxItemsPerCategory: 4,
    fetchText: serial.fetchText,
  });
  const parallelResult = await fetchHuibaoxian({
    concurrency: 8,
    maxPagesPerCategory: 1,
    maxItemsPerCategory: 4,
    fetchText: parallel.fetchText,
  });

  assert.ok(serialResult.items.length > 0, '桩数据必须产出条目，否则等价性断言是空的');
  assert.deepStrictEqual(
    parallelResult.items,
    serialResult.items,
    '并发抓取的结果必须与串行逐字段一致（含顺序）'
  );
  assert.strictEqual(
    parallel.stats.calls,
    serial.stats.calls,
    '并发不应改变请求总数（少抓或多抓都算行为漂移）'
  );

  // 证明真的并发了：并发版的最大在途数必须 > 1，串行版必须恒为 1。
  assert.strictEqual(serial.stats.maxInFlight, 1, 'concurrency=1 时必须严格串行');
  assert.ok(
    parallel.stats.maxInFlight > 1,
    `并发版最大在途数应 > 1，实际 ${parallel.stats.maxInFlight} —— 优化没有生效`
  );

  // 观测盲区修复：慧保天下以前不传 durationMs，sourceHealth 里恒为 0。
  for (const result of [serialResult, parallelResult]) {
    assert.ok(
      Number.isFinite(result.health.durationMs) && result.health.durationMs > 0,
      `慧保天下必须上报 durationMs，实际 ${result.health.durationMs}`
    );
  }

  // 5 个栏目各 4 条，栏目内按列表页顺序。
  assert.strictEqual(serialResult.items.length, HB_CATEGORIES.length * 4);
  const categoryOrder = serialResult.items.map(item => item.original.huibaoxianCategory);
  assert.strictEqual(new Set(categoryOrder).size, HB_CATEGORIES.length, '五个栏目都必须有数据');
  // 同一栏目的 4 条必须连续且按列表页顺序出现（并发最容易破坏的就是这个顺序）。
  const firstOfEach = HB_CATEGORIES.map(code => categoryOrder.indexOf(
    serialResult.items.find(item => item.sourceUrl.includes(`/htm/${code}/`)).original.huibaoxianCategory
  ));
  assert.deepStrictEqual(
    firstOfEach,
    [...firstOfEach].sort((a, b) => a - b),
    '各栏目在结果里的先后必须与 CATEGORIES 声明顺序一致'
  );
}

// ───────────────────────── 3. 宏观：并发取、按声明顺序落库 ─────────────────────────

async function macroOrdering() {
  const started = [];
  let callIndex = 0;
  let inFlight = 0;
  let maxInFlight = 0;

  // 延迟随调用序号递减 → 后发起的先完成，制造「完成顺序 ≠ 声明顺序」。
  const fail = label => async () => {
    const index = callIndex;
    callIndex += 1;
    started.push(label);
    inFlight += 1;
    maxInFlight = Math.max(maxInFlight, inFlight);
    try {
      await new Promise(resolve => setTimeout(resolve, Math.max(1, 60 - index * 5)));
      throw new Error(`boom-${label}-${index}`);
    } finally {
      inFlight -= 1;
    }
  };

  const deps = {
    now: new Date('2026-08-12T02:00:00Z'),
    getJson: fail('getJson'),
    getText: fail('getText'),
    fetchJson: fail('fetchJson'),
    fetchText: fail('fetchText'),
  };

  const macro = {
    schemaVersion: '1.0',
    updatedAt: '2026-08-11T00:00:00.000Z',
    indicators: [
      { key: 'lpr1y', name: 'LPR 1年期', value: '3.00%', numericValue: 3.0, mode: 'auto' },
      { key: 'lpr5y', name: 'LPR 5年期以上', value: '3.50%', numericValue: 3.5, mode: 'auto' },
      { key: 'us10y', name: '美债 10年期', value: '4.70%', numericValue: 4.7, mode: 'auto' },
      { key: 'usdcny', name: '美元兑人民币', value: '6.7442', numericValue: 6.7442, mode: 'auto' },
      { key: 'gold', name: '现货黄金', value: '$4,393', numericValue: 4393, mode: 'auto' },
      { key: 'cngold', name: '国内金价', value: '¥889.40', numericValue: 889.4, mode: 'auto' },
    ],
  };

  const { report } = await refreshMacro(macro, deps);

  // 落库顺序必须跟 AUTO_REFRESHERS 的声明顺序，而不是完成顺序。
  assert.deepStrictEqual(
    report.kept,
    ['lpr1y', 'lpr5y', 'us10y', 'usdcny', 'gold', 'cngold'],
    'report.kept 必须按 refresher 声明顺序，不能按完成顺序'
  );
  assert.strictEqual(report.errors.length, 5, '五个 refresher 都应记录错误');
  assert.ok(
    report.errors[0].startsWith('lpr1y/lpr5y:'),
    `第一个错误应来自 LPR refresher，实际 ${report.errors[0]}`
  );
  assert.ok(
    report.errors[4].startsWith('cngold:'),
    `最后一个错误应来自国内金价 refresher，实际 ${report.errors[4]}`
  );

  // 证明确实并发了：必须出现多个 refresher 同时在途。
  assert.ok(started.length >= 5, `应至少发起 5 次请求，实际 ${started.length}`);
  assert.ok(
    maxInFlight > 1,
    `宏观 refresher 最大在途数应 > 1，实际 ${maxInFlight} —— 并发没有生效`
  );
}

// ───────────────────────── 4. 源码结构性契约 ─────────────────────────

function coreSourceContracts() {
  const src = fs.readFileSync(path.join(root, 'scripts/core.js'), 'utf8');
  // 上面那张交叉表只能证「等价」，证不了「真的缓存了」——把实现整个退回旧版它照样绿。
  // 所以再锁一层结构：eventSimilarity 必须走 similarityFeatures 的缓存路径。
  assert.ok(
    /function similarityFeatures\(title\)/.test(src) && /const similarityFeatureCache = new Map\(\)/.test(src),
    'core.js 必须保留按标题缓存的 similarityFeatures'
  );
  const body = src.slice(src.indexOf('function eventSimilarity('));
  assert.ok(
    /similarityFeatures\(left\)/.test(body) && /similarityFeatures\(right\)/.test(body),
    'eventSimilarity 必须从缓存取特征，不能每对重算'
  );
  assert.ok(
    !/jaccardSimilarity\(left, right\)/.test(body),
    'eventSimilarity 不能退回每对重算 bigram 集合的写法'
  );
  // 缓存必须有上限，否则长跑进程会无限占内存。
  assert.ok(/SIMILARITY_CACHE_LIMIT/.test(src), '相似度缓存必须有容量上限');
}

function fetchSourceContracts() {
  const src = fs.readFileSync(path.join(root, 'scripts/fetch.js'), 'utf8');

  // 源级并行：必须并发发起、按 SOURCES 原顺序处理。
  assert.ok(
    /Promise\.all\(SOURCES\.map\(fetchOneSource\)\)/.test(src),
    '源抓取必须并发发起（Promise.all(SOURCES.map(fetchOneSource))）'
  );
  assert.ok(
    /for \(let index = 0; index < SOURCES\.length; index \+= 1\)/.test(src)
      && /sourceResults\[index\]/.test(src),
    '处理必须按 SOURCES 原顺序用 sourceResults[index] 回放'
  );
  // 旧写法一旦复活，跨源去重顺序就会变。
  assert.ok(
    !/for \(const src of SOURCES\) \{\s*\n\s*console\.error\(`\[fetching\]/.test(src),
    '不能退回「边取边处理」的串行循环'
  );

  // 分阶段计时必须落到产物里。
  assert.ok(/phaseTimings: phase\.timings/.test(src), '分阶段耗时必须写入 sourceHealth');

  // AI 分析两次调用必须并行，且不能再有硬等。
  assert.ok(
    /runSection\(call1Messages, 16000, 'call 1\/2'\)/.test(src)
      && /runSection\(call2Messages, 8000, 'call 2\/2'\)/.test(src),
    '两次分析调用必须都走 runSection'
  );
  assert.ok(
    !/setTimeout\(resolve, 5000\)/.test(src),
    '两次调用之间的 5 秒硬等必须删除'
  );

  // AI 分析解析失败必须留下可诊断的信息，并且重试一次。
  // 2026-12-21 run #10 的 call 1/2 就是「内容非空但解析不出对象」，旧实现只打一句
  // unparsable，既不知道失败模式、也不重试——半个页面的板块静默回落规则模板。
  assert.ok(
    /parseSection\(raw, label\)/.test(src)
      && /unparsable JSON \(len=/.test(src)
      && /head=\$\{JSON\.stringify\(text\.slice\(0, 160\)\)\}/.test(src),
    '解析失败必须打印长度与首尾片段'
  );
  assert.ok(
    /沿渠道链重试一次/.test(src) && /parseSection\(raw2, label\)/.test(src),
    '内容非空但 JSON 无法解析时必须沿渠道链重试一次'
  );
}

(async () => {
  await hbEquivalence();
  console.log('huibaoxian 并发等价 tests passed');
  await macroOrdering();
  console.log('macro 并发顺序 tests passed');
  coreSourceContracts();
  console.log('core.js 结构契约 tests passed');
  fetchSourceContracts();
  console.log('fetch.js 结构契约 tests passed');
  console.log('concurrency tests passed');
})().catch(error => {
  console.error(error);
  process.exit(1);
});
