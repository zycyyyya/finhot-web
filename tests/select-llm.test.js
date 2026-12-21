'use strict';

const assert = require('assert');
const fs = require('fs');
const {
  DEFAULTS,
  applyLLMScores,
  buildMessages,
  loadPromptTemplate,
  parseScore,
  promptFingerprint,
  resolveOptions,
  restoreStoredLLMScore,
  scoreItemTwice,
  selectWithLLM,
} = require('../scripts/select-llm');

// === loadPromptTemplate ===
const template = loadPromptTemplate('finhot');
assert.ok(template.includes('finhot'), '{{siteName}} 应被替换');
assert.ok(!template.includes('{{siteName}}'), '不应残留占位符');
assert.ok(template.includes('attentionScore'), '模板应包含输出契约');

// === buildMessages ===
const msgs = buildMessages(template, { title: '央行降准0.5个百分点', summary: '央行公告' });
assert.strictEqual(msgs.length, 2);
assert.strictEqual(msgs[0].role, 'system');
assert.strictEqual(msgs[1].role, 'user');
assert.ok(msgs[1].content.includes('央行降准0.5个百分点'));
assert.ok(msgs[1].content.includes('央行公告'));

// === parseScore ===
assert.strictEqual(parseScore('{"attentionScore": 72}'), 72);
assert.strictEqual(parseScore('```json\n{"attentionScore": 65}\n```'), 65);
assert.strictEqual(parseScore('{"attentionScore": "abc"}'), null);
assert.strictEqual(parseScore('不是json'), null);

(async () => {
  // === scoreItemTwice：正常与失败 ===
  const good = await scoreItemTwice(
    { id: 'a', title: 't', summary: 's' },
    template,
    { apiKey: 'k', fetchImpl: async () => '{"attentionScore": 70}' },
  );
  assert.deepStrictEqual(good, { a: 70, b: 70, avg: 70 });

  const bad = await scoreItemTwice(
    { id: 'a', title: 't', summary: 's' },
    template,
    { apiKey: 'k', fetchImpl: async () => '垃圾输出' },
  );
  assert.strictEqual(bad, null, '解析失败应返回 null（回退启发式）');

  // === selectWithLLM：预筛、上限、失败软降级 ===
  const items = [];
  for (let i = 0; i < 10; i++) {
    items.push({ id: `n${i}`, title: `标题${i}`, summary: 's', score: 40 + i });
  }
  let calls = 0;
  const sel = await selectWithLLM(items, {
    apiKey: 'k',
    prefilterMinScore: 45,
    maxItemsPerRun: 3,
    fetchImpl: async (messages) => {
      calls += 1;
      // 按标题确定性失败：n7 永远失败，不受并发交错影响。
      if (messages[1].content.includes('标题7')) return 'bad';
      return '{"attentionScore": 60}';
    },
    log: () => {},
  });
  assert.strictEqual(sel.attempted, 3, '预筛(>=45)后 5 条，再被 maxItemsPerRun=3 截断');
  assert.strictEqual(sel.results.size, 2, '1 次失败被软降级');
  assert.strictEqual(calls, 5, '成功条目各 2 次 + 失败条目第 1 次即返回（不再浪费第 2 次）');
  assert.strictEqual(sel.results.get('n9').avg, 60);
  assert.ok(!sel.results.has('n7'));

  // === applyLLMScores ===
  const pool = [
    { id: 'n5', score: 50, passesTierGate: false },
    { id: 'n6', score: 49, passesTierGate: false },
    { id: 'n9', score: 10, passesTierGate: false },
  ];
  const results = new Map([
    ['n5', { a: 55, b: 45, avg: 50 }],
    ['n6', { a: 62, b: 58, avg: 60 }],
  ]);
  const applied = applyLLMScores(pool, results, 50);
  assert.strictEqual(applied, 2);
  const p5 = pool.find(p => p.id === 'n5');
  const p6 = pool.find(p => p.id === 'n6');
  const p9 = pool.find(p => p.id === 'n9');
  assert.strictEqual(p5.score, 50);
  assert.strictEqual(p5.scoredBy, 'llm');
  assert.deepStrictEqual(p5.llmScores, [55, 45]);
  assert.strictEqual(p5.passesTierGate, false, '一次 45 < 50 → 不过');
  assert.strictEqual(p6.passesTierGate, true, '两次都 ≥ 50 → 过');
  assert.strictEqual(p9.scoredBy, undefined, '未评分的条目不动');

  // === restoreStoredLLMScore ===
  const cached = { id: 'c1', score: 12, scoredBy: 'llm', llmScores: [66, 54] };
  assert.strictEqual(restoreStoredLLMScore(cached, 50), true);
  assert.strictEqual(cached.score, 60, '恢复为两次平均');
  assert.strictEqual(cached.passesTierGate, true);
  const broken = { id: 'c2', score: 12, scoredBy: 'llm', llmScores: [66] };
  assert.strictEqual(restoreStoredLLMScore(broken, 50), false, '缺分值不恢复');
  const plain = { id: 'c3', score: 12 };
  assert.strictEqual(restoreStoredLLMScore(plain, 50), false);

  // === selectWithLLM：全量 429 时必须快速熔断，而不是逐条重试空转 ===
  // 复现 CI 卡顿场景：120 条 × 2 次 = 240 次请求打免费端点，全部 429。
  const floodItems = [];
  for (let i = 0; i < 120; i++) {
    floodItems.push({ id: `f${i}`, title: `标题${i}`, summary: 's', score: 40 + (i % 30) });
  }
  let floodCalls = 0;
  const floodStart = Date.now();
  const floodLogs = [];
  const flood = await selectWithLLM(floodItems, {
    apiKey: 'k',
    prefilterMinScore: 45,
    maxItemsPerRun: 120,
    concurrency: 4,
    rateLimitThreshold: 8,
    rateLimitWindow: 20,
    retryDelays: [10, 20],
    fetchImpl: async () => { floodCalls += 1; throw new Error('HTTP 429: {"code":"429003"}'); },
    log: line => floodLogs.push(line),
  });
  const floodElapsed = Date.now() - floodStart;
  assert.strictEqual(flood.results.size, 0, '全限流时不应有成功评分');
  assert.strictEqual(flood.abortReason, 'rate-limited', '应判定为限流中止');
  assert.ok(flood.aborted > 0, '应有条目标记为未评分');
  assert.ok(floodCalls <= 24,
    `熔断后请求数应远小于 240（实际 ${floodCalls}）`);
  assert.ok(floodElapsed < 8000,
    `全限流时应在数秒内收手，而不是空转 12 分钟（实际 ${floodElapsed}ms）`);
  assert.ok(floodLogs.some(l => l.includes('提前中止')), '应输出中止原因日志');
  assert.ok(floodLogs.some(l => l.includes('429 计数')), '日志应带 429 计数便于排查');

  // === selectWithLLM：阶段时限到期后收手 ===
  const slowItems = [];
  for (let i = 0; i < 30; i++) {
    slowItems.push({ id: `s${i}`, title: `标题${i}`, summary: 's', score: 60 });
  }
  let slowTicks = 0;
  const budget = await selectWithLLM(slowItems, {
    apiKey: 'k',
    prefilterMinScore: 45,
    concurrency: 1,
    stageBudgetMs: 40,
    fetchImpl: async () => {
      slowTicks += 1;
      await new Promise(r => setTimeout(r, 10));
      return '{"attentionScore": 60}';
    },
    log: () => {},
  });
  assert.ok(slowTicks < 30, `时限到期后应停止发起新请求（实际发起 ${slowTicks}）`);
  assert.strictEqual(budget.abortReason, 'stage-budget-exceeded');
  assert.ok(budget.aborted > 0);

  // === selectWithLLM：部分成功时中止，仍保留已拿到的分 ===
  const mixedItems = [];
  for (let i = 0; i < 40; i++) {
    mixedItems.push({ id: `m${i}`, title: `标题${i}`, summary: 's', score: 60 });
  }
  let mixedCalls = 0;
  const mixed = await selectWithLLM(mixedItems, {
    apiKey: 'k',
    prefilterMinScore: 45,
    concurrency: 1,
    rateLimitThreshold: 3,
    rateLimitWindow: 10,
    retryDelays: [1],
    fetchImpl: async () => {
      mixedCalls += 1;
      // 前 5 次成功（每条 2 次 = 前 2 条拿满分），之后全 429。
      if (mixedCalls <= 5) return '{"attentionScore": 70}';
      throw new Error('HTTP 429: inference exceeds tpm/rpm limit');
    },
    log: () => {},
  });
  assert.ok(mixed.results.size > 0, '中止前已成功的条目应保留模型分');
  assert.strictEqual(mixed.abortReason, 'rate-limited');

  // === 模型分增量复用（promptHash 口径）===
  // 复用是刻意的语义变更：命中缓存的条目正文本来就冻结，重采样拿不到新信息，
  // 只会把 4000 token 的提示词按条重发、把 TPM 配额烧光。
  // 但复用必须绑提示词版本，否则改了评分口径还在用旧分，界面看不出任何差别。
  const reuseHash = promptFingerprint(loadPromptTemplate('finhot'));
  assert.ok(/^[0-9a-f]{16}$/.test(reuseHash), '提示词指纹应是 16 位十六进制');

  const reuseItems = [
    // 已由当前提示词打过：应复用，零请求。
    { id: 'r1', title: '旧条目1', summary: 's', score: 70, scoredBy: 'llm', llmScores: [66, 54], llmScorePromptHash: reuseHash },
    // 提示词版本不同：必须重算，否则等于用旧口径冒充当前口径。
    { id: 'r2', title: '旧条目2', summary: 's', score: 70, scoredBy: 'llm', llmScores: [66, 54], llmScorePromptHash: 'deadbeefdeadbeef' },
    // 根本没有指纹（升级前存的老数据）：重算一次，之后就稳定了。
    { id: 'r3', title: '旧条目3', summary: 's', score: 70, scoredBy: 'llm', llmScores: [66, 54] },
    // 分值不全：重算。
    { id: 'r4', title: '旧条目4', summary: 's', score: 70, scoredBy: 'llm', llmScores: [66], llmScorePromptHash: reuseHash },
    // 全新条目：评分。
    { id: 'r5', title: '新条目5', summary: 's', score: 70 },
  ];
  let reuseCalls = 0;
  const reuse = await selectWithLLM(reuseItems, {
    apiKey: 'k',
    prefilterMinScore: 45,
    maxItemsPerRun: 120,
    concurrency: 2,
    fetchImpl: async () => { reuseCalls += 1; return '{"attentionScore": 61}'; },
    log: () => {},
  });
  assert.strictEqual(reuse.reused, 1, '只有指纹匹配的 r1 应被复用');
  assert.strictEqual(reuse.attempted, 4, '其余 4 条必须送模型');
  assert.strictEqual(reuseCalls, 8, '4 条 × 双次采样 = 8 次请求；复用的一条必须是零请求');
  assert.deepStrictEqual(reuse.results.get('r1'), { a: 66, b: 54, avg: 60 }, '复用必须原样保留两次原始分');
  assert.strictEqual(reuse.results.get('r2').avg, 61, '提示词版本不符必须重算');

  // 落盘时必须把指纹一起写上，否则下一轮无法判断这份分还有没有效。
  const stamped = [{ id: 'r5', score: 0 }];
  applyLLMScores(stamped, new Map([['r5', { a: 61, b: 61, avg: 61 }]]), 50, reuse.promptHash);
  assert.strictEqual(stamped[0].llmScorePromptHash, reuse.promptHash, '应用模型分时必须落提示词指纹');

  // 逃生阀：forceRescore 时即使指纹匹配也全量重算。
  let forceCalls = 0;
  const forced = await selectWithLLM(reuseItems, {
    apiKey: 'k',
    prefilterMinScore: 45,
    maxItemsPerRun: 120,
    concurrency: 2,
    forceRescore: true,
    fetchImpl: async () => { forceCalls += 1; return '{"attentionScore": 61}'; },
    log: () => {},
  });
  assert.strictEqual(forced.reused, 0, 'forceRescore 下不得复用');
  assert.strictEqual(forceCalls, 10, '5 条 × 双次采样 = 10 次请求');

  // 复用不得绕过门槛：门槛变了要按新门槛重判，而不是沿用旧结论。
  const regate = [{ id: 'g1', score: 70, scoredBy: 'llm', llmScores: [66, 54], llmScorePromptHash: reuseHash }];
  const regateResult = await selectWithLLM(regate, {
    apiKey: 'k',
    prefilterMinScore: 45,
    fetchImpl: async () => { throw new Error('不应发起请求'); },
    log: () => {},
  });
  applyLLMScores(regate, regateResult.results, 70, regateResult.promptHash);
  assert.strictEqual(regate[0].passesTierGate, false, '门槛提到 70 后，66/54 应判不过');
  applyLLMScores(regate, regateResult.results, 50, regateResult.promptHash);
  assert.strictEqual(regate[0].passesTierGate, true, '门槛 50 时 66/54 应判过');

  // === resolveOptions：env 覆盖 ===
  const opts = resolveOptions({
    DEEPSEEK_API_KEY: 'sk-x',
    FINHOT_LLM_GATE: '55',
    FINHOT_LLM_MAX_ITEMS: '9',
  });
  assert.strictEqual(opts.gate, 55);
  assert.strictEqual(opts.maxItemsPerRun, 9);
  assert.strictEqual(opts.apiKey, 'sk-x');
  assert.strictEqual(opts.configured, true);
  assert.strictEqual(opts.forceRescore, false, '默认不强制重算');
  assert.strictEqual(
    resolveOptions({ DEEPSEEK_API_KEY: 'sk-x', FINHOT_LLM_FORCE_RESCORE: '1' }).forceRescore,
    true
  );

  const tuned = resolveOptions({
    DEEPSEEK_API_KEY: 'sk-x',
    FINHOT_LLM_RL_THRESHOLD: '5',
    FINHOT_LLM_RL_WINDOW: '11',
    FINHOT_LLM_STAGE_BUDGET_MS: '60000',
  });
  assert.strictEqual(tuned.rateLimitThreshold, 5);
  assert.strictEqual(tuned.rateLimitWindow, 11);
  assert.strictEqual(tuned.stageBudgetMs, 60000);

  // 未配置 env 时应回落到 DEFAULTS 的熔断阈值，而非 undefined
  const bare = resolveOptions({ DEEPSEEK_API_KEY: 'sk-x' });
  assert.strictEqual(bare.rateLimitThreshold, DEFAULTS.rateLimitThreshold);
  assert.ok(DEFAULTS.stageBudgetMs > 0, '阶段总时限必须有默认值');

  const custom = resolveOptions({
    FINHOT_LLM_API_KEY: 'ak-y',
    FINHOT_LLM_BASE_URL: 'https://api.longcat.chat/openai/v1/chat/completions',
    FINHOT_LLM_MODEL: 'LongCat-2.5-Preview',
    DEEPSEEK_API_KEY: 'sk-x',
  });
  assert.strictEqual(custom.apiKey, 'ak-y');
  assert.strictEqual(custom.model, 'LongCat-2.5-Preview');
  assert.ok(custom.fallback, '自定义渠道自动挂 SenseNova 兜底');

  const none = resolveOptions({});
  assert.strictEqual(none.configured, false);

  // === P1 回归：熔断必须按渠道独立计数（2026-12-21 线上事故）===
  // 事故：整个阶段共用一个 guard，主渠道与备选的 429 混在同一个窗口里，
  // 累计到阈值就把整段中止——120 条只成功 48 条、72 条被放弃，
  // 而同一份日志里熔断打开后仍有 4 次切到 6.8 并成功。
  // 判据：主渠道被打到熔断后，备选渠道仍可用，条目不应被标记为 aborted。
  const chanItems = [];
  for (let i = 0; i < 40; i++) {
    chanItems.push({ id: `c${i}`, title: `标题${i}`, summary: 's', score: 60 });
  }
  let primaryHits = 0;
  let backupHits = 0;
  const chanLogs = [];
  const chanResult = await selectWithLLM(chanItems, {
    apiKey: 'k-primary',
    model: 'm-primary',
    channels: [
      { name: 'sensenova', apiKey: 'k-primary', baseUrl: '', model: 'm-primary' },
      { name: 'sensenova:backup', apiKey: 'k-primary', baseUrl: '', model: 'm-backup' },
    ],
    concurrency: 1,
    rateLimitThreshold: 3,
    rateLimitWindow: 10,
    retryDelays: [1],
    staggerMs: 0,
    fetchImpl: async (messages, o) => {
      if (o.model === 'm-primary') {
        primaryHits += 1;
        throw new Error('HTTP 429: resource pool instance rpm exhausted');
      }
      backupHits += 1;
      return '{"attentionScore": 66}';
    },
    log: line => chanLogs.push(line),
  });

  assert.strictEqual(chanResult.abortReason, '',
    '主渠道熔断但备选可用时，整段不应中止（旧实现会在这里放弃剩余条目）');
  assert.strictEqual(chanResult.aborted, 0, '不应有条目被标记为未评分');
  assert.strictEqual(chanResult.results.size, 40,
    `备选渠道可用时全部条目都应拿到模型分（实际 ${chanResult.results.size}/40）`);
  assert.ok(backupHits >= 80, `备选渠道应承担全部打分（每条 2 次，实际 ${backupHits} 次）`);
  assert.ok(primaryHits <= 10,
    `主渠道熔断后不应再被反复重试（实际 ${primaryHits} 次）`);
  assert.ok(chanLogs.some(l => l.includes('sensenova:backup')),
    '日志应标出实际用了哪个备选渠道');

  // 反向：全链都熔断时必须整段收手，不能继续空转。
  const deadItems = [];
  for (let i = 0; i < 40; i++) {
    deadItems.push({ id: `d${i}`, title: `标题${i}`, summary: 's', score: 60 });
  }
  let deadCalls = 0;
  const dead = await selectWithLLM(deadItems, {
    apiKey: 'k',
    model: 'm-primary',
    channels: [
      { name: 'sensenova', apiKey: 'k', baseUrl: '', model: 'm-primary' },
      { name: 'sensenova:backup', apiKey: 'k', baseUrl: '', model: 'm-backup' },
    ],
    concurrency: 1,
    rateLimitThreshold: 3,
    rateLimitWindow: 10,
    retryDelays: [1],
    staggerMs: 0,
    fetchImpl: async () => { deadCalls += 1; throw new Error('HTTP 429: all exhausted'); },
    log: () => {},
  });
  assert.strictEqual(dead.abortReason, 'rate-limited', '全链熔断应判定为限流中止');
  assert.ok(dead.aborted > 0, '应有条目标记为未评分');
  assert.ok(deadCalls <= 40, `全链熔断后应快速收手（实际 ${deadCalls} 次请求）`);

  console.log('select-llm tests passed');
})().catch(error => { console.error(error); process.exit(1); });
