'use strict';

const assert = require('assert');
const {
  DEFAULT_MODEL,
  RateLimitOpenError,
  callChat,
  callChatWithRetry,
  coerceScore,
  createChannelGuards,
  createDispatcher,
  createRateLimitGuard,
  extractJSON,
  isRateLimitError,
  parseEndpoint,
  resolveAnalysisChannels,
  resolveLLMConfig,
  runPool,
} = require('../scripts/llm');

// === isRateLimitError ===
// SenseNova 免费端点的真实返回体（callChat 会加上 `HTTP 429: ` 前缀）
assert.strictEqual(
  isRateLimitError(new Error('HTTP 429: {"error":{"message":"inference exceeds tpm/rpm limit","code":"429003"}}')),
  true, 'SenseNova tpm/rpm 限流应识别',
);
assert.strictEqual(
  isRateLimitError(new Error('HTTP 429: too many requests')),
  true, '标准 429 应识别',
);
assert.strictEqual(
  isRateLimitError(new Error('{"error":{"type":"rate_limit_error"}}')),
  true, '仅凭 type 字段也要识别（自定义端点措辞不保证带状态码）',
);
assert.strictEqual(isRateLimitError(new Error('LLM timeout')), false, '超时不算限流');
assert.strictEqual(isRateLimitError(new Error('HTTP 500: boom')), false);

// === createRateLimitGuard ===
const guardTest = createRateLimitGuard({ threshold: 3, windowSize: 5 });
assert.strictEqual(guardTest.open, false, '初始不熔断');
guardTest.recordRateLimit();
assert.strictEqual(guardTest.open, false, '1/3 不熔断');
guardTest.recordRateLimit();
guardTest.recordSuccess();
assert.strictEqual(guardTest.count429(), 2, '成功不清零计数，只滑动');
guardTest.recordRateLimit();
assert.strictEqual(guardTest.open, true, `窗口内 429 达 3 次应熔断（实际 ${guardTest.count429()}）`);
assert.strictEqual(guardTest.total, 3, 'total 记录累计 429 总数');

const windowTest = createRateLimitGuard({ threshold: 3, windowSize: 5 });
windowTest.recordRateLimit();
windowTest.recordSuccess();
windowTest.recordRateLimit();
windowTest.recordSuccess();
windowTest.recordRateLimit();
assert.strictEqual(windowTest.count429(), 3);
assert.strictEqual(windowTest.open, true, '成功穿插不应稀释阈值（这正是用滑动窗口而非连续计数的原因）');

// 窗口容量是硬约束：容量 3 时第 4 次 push 就把最早的 429 挤出，阈值不再累计。
const capTest = createRateLimitGuard({ threshold: 3, windowSize: 3 });
for (const outcome of ['429', 'ok', '429', 'ok', '429']) {
  if (outcome === '429') capTest.recordRateLimit();
  else capTest.recordSuccess();
}
assert.strictEqual(capTest.count429(), 2, `窗口只留最近 3 次（实际 ${capTest.count429()}）`);
assert.strictEqual(capTest.total, 3, 'total 仍记累计值，不受窗口容量影响');
assert.strictEqual(capTest.open, false, '窗口容量不足时不应误熔断');

// === createChannelGuards：渠道级独立计数（P1 核心）===
// 旧实现整个阶段共用一个计数器，主渠道与备选的 429 混在同一个窗口里，
// 累计到阈值就把整段中止——2026-12-21 run #7 实证 120 条只成功 48 条、
// 72 条被放弃，而熔断打开后备选渠道仍在成功。
const chain3 = [
  { name: 'sensenova', apiKey: 'k' },
  { name: 'sensenova:deepseek-flash', apiKey: 'k' },
  { name: 'sensenova:sensenova-6.8-flash', apiKey: 'k' },
];
const cg = createChannelGuards(chain3, { threshold: 2, windowSize: 4 });
assert.strictEqual(cg.size, 3, '每个渠道一个独立计数器');
assert.strictEqual(cg.allOpen(), false, '初始全链未熔断');

// 把主渠道打到熔断：其它渠道必须不受影响。
cg.get('sensenova').recordRateLimit();
cg.get('sensenova').recordRateLimit();
assert.strictEqual(cg.get('sensenova').open, true, '主渠道达阈值应熔断');
assert.strictEqual(cg.allOpen(), false, '主渠道熔断≠ 全链熔断，这是 P1 的关键');
assert.strictEqual(cg.anyOpen(), true);
assert.deepStrictEqual(cg.openNames(), ['sensenova']);

// 备选渠道的 429 只记在自己头上，不污染主渠道。
cg.get('sensenova:sensenova-6.8-flash').recordRateLimit();
assert.strictEqual(cg.get('sensenova').count429(), 2, '备选的 429 不应计入主渠道');
assert.strictEqual(cg.get('sensenova:sensenova-6.8-flash').open, false, '备选只 1 次 429，未达阈值');

// 备选成功不应冲淡主渠道的 429 计数（与旧 guard 语义一致）。
cg.get('sensenova:sensenova-6.8-flash').recordSuccess();
assert.strictEqual(cg.get('sensenova').count429(), 2);

// 全部渠道都熔断才算整段该收手。
cg.get('sensenova:deepseek-flash').recordRateLimit();
cg.get('sensenova:deepseek-flash').recordRateLimit();
cg.get('sensenova:sensenova-6.8-flash').recordRateLimit();
assert.strictEqual(cg.allOpen(), true, '全链熔断才应整段中止');

// 聚合视图只供日志/错误信息，不代表任何单渠道的真实窗口。
// 各渠道累计：sensenova 2 + deepseek-flash 2 + 6.8-flash 2 = 6。
assert.strictEqual(cg.total, 6, '聚合 total = 各渠道累计之和');
assert.strictEqual(cg.count429(), 6, '聚合 count429 = 各渠道窗口内 429 之和');
assert.ok(cg.summary().includes('sensenova'), 'summary 应标出渠道名');
assert.ok(cg.summary().includes('熔断'), 'summary 应标出熔断状态');

// 无名渠道与空链要安全降级，不能凭空造计数器。
assert.strictEqual(createChannelGuards([], {}), null, '空链返回 null（调用方退回单 guard）');
assert.strictEqual(createChannelGuards(undefined, {}), null);
assert.strictEqual(createChannelGuards([{ apiKey: 'k' }], {}), null, '渠道无 name 时不注册');
// 重名渠道只注册一次，否则同一渠道会有两个计数器互相看不见。
assert.strictEqual(
  createChannelGuards([{ name: 'a', apiKey: 'k' }, { name: 'a', apiKey: 'k' }], {}).size,
  1, '同名渠道只注册一次',
);

const sliding = createRateLimitGuard({ threshold: 2, windowSize: 2 });
sliding.recordRateLimit();
sliding.recordRateLimit();
assert.strictEqual(sliding.open, true);
sliding.recordSuccess();
sliding.recordSuccess();
assert.strictEqual(sliding.count429(), 0, '旧 429 应被挤出窗口');
assert.strictEqual(sliding.open, true, '已熔断不因窗口滑出而自动恢复（批次语义）');
sliding.trip();
assert.strictEqual(sliding.open, true, 'trip() 可手动触发');

// === parseEndpoint ===
assert.deepStrictEqual(parseEndpoint(''), { host: 'token.sensenova.cn', path: '/v1/chat/completions' });
assert.deepStrictEqual(parseEndpoint(undefined), { host: 'token.sensenova.cn', path: '/v1/chat/completions' });
assert.deepStrictEqual(parseEndpoint('https://api.longcat.chat/openai/v1/chat/completions'), { host: 'api.longcat.chat', path: '/openai/v1/chat/completions' });

// 只给到版本段（文档里推荐的写法）时必须补全末段，否则会 POST 到 `/v1` 直接 404。
// 工作流注释明确写着「baseUrl 需显式给全（含 /v1）」，实测按注释填就会挂。
assert.deepStrictEqual(parseEndpoint('https://api.example.com/v1'),
  { host: 'api.example.com', path: '/v1/chat/completions' },
  '只给版本段时需补全 /chat/completions');
assert.deepStrictEqual(parseEndpoint('https://api.example.com/plan/v1'),
  { host: 'api.example.com', path: '/plan/v1/chat/completions' },
  '带子路径的版本段同样要补全末段');
// 尾部斜杠不能拼出 `//chat/completions`
assert.deepStrictEqual(parseEndpoint('https://api.example.com/v1/'),
  { host: 'api.example.com', path: '/v1/chat/completions' },
  '尾部斜杠需被归一化');
// 已经写全的不能重复追加
assert.deepStrictEqual(parseEndpoint('https://api.example.com/v1/chat/completions'),
  { host: 'api.example.com', path: '/v1/chat/completions' },
  '已含 chat/completions 时不得重复追加');
// 不带版本段的也要能用
assert.deepStrictEqual(parseEndpoint('https://api.example.com'),
  { host: 'api.example.com', path: '/chat/completions' });

// === extractJSON ===
assert.deepStrictEqual(extractJSON('```json\n{"a":1}\n```', null), { a: 1 });
assert.deepStrictEqual(extractJSON('前缀 {"a":1} 后缀', null), { a: 1 });
assert.deepStrictEqual(extractJSON('{"a":1', null), { a: 1 }, '截断的 JSON 补全括号');
assert.strictEqual(extractJSON('完全不是JSON', 'fallback'), 'fallback');

// === coerceScore ===
assert.strictEqual(coerceScore('85'), 85);
assert.strictEqual(coerceScore(85.6), 86);
assert.strictEqual(coerceScore(150), 100, '超界收敛');
assert.strictEqual(coerceScore(-5), 0);
assert.strictEqual(coerceScore('abc'), null);

// === callChat：fetchImpl 注入 ===
(async () => {
  const r1 = await callChat([{ role: 'user', content: 'hi' }], {
    apiKey: 'k',
    fetchImpl: async (messages, opts) => {
      assert.strictEqual(opts.model, 'sensenova-6.9-flash', '默认模型（2026-12-15 实测 deepseek-flash 持续 429，换成 6.9）');
      return '{"attentionScore": 60}';
    },
  });
  assert.strictEqual(r1, '{"attentionScore": 60}');

  const r2 = await callChat([{ role: 'user', content: 'hi' }], {
    apiKey: 'k',
    baseUrl: 'https://api.longcat.chat/openai/v1/chat/completions',
    model: 'LongCat-2.5-Preview',
    fetchImpl: async (messages, opts) => {
      assert.strictEqual(opts.model, 'LongCat-2.5-Preview');
      return 'ok';
    },
  });
  assert.strictEqual(r2, 'ok');

  await assert.rejects(() => callChat([{ role: 'user', content: 'x' }], {}), /apiKey required/);

  // === callChatWithRetry：429 重试后成功 ===
  let attempts = 0;
  const retried = await callChatWithRetry([{ role: 'user', content: 'x' }], {
    apiKey: 'k',
    retryDelays: [1, 1],
    fetchImpl: async () => {
      attempts += 1;
      if (attempts === 1) throw new Error('HTTP 429: too many');
      return 'done';
    },
  }, 'test');
  assert.strictEqual(retried, 'done');
  assert.strictEqual(attempts, 2);

  // === callChatWithRetry：失败时用 fallback 渠道重试一次 ===
  const fb = await callChatWithRetry([{ role: 'user', content: 'x' }], {
    apiKey: 'k',
    fetchImpl: async () => { throw new Error('HTTP 500: boom'); },
    fallback: { apiKey: 'fallback-key', fetchImpl: async () => 'fallback-ok' },
  }, 'test');
  assert.strictEqual(fb, 'fallback-ok', '主渠道失败应落到 fallback');

  // === callChatWithRetry：guard 已熔断时不发任何请求 ===
  const preTripped = createRateLimitGuard({ threshold: 1, windowSize: 1 });
  preTripped.recordRateLimit();
  let touched = false;
  await assert.rejects(
    () => callChatWithRetry([{ role: 'user', content: 'x' }], {
      apiKey: 'k',
      guard: preTripped,
      fetchImpl: async () => { touched = true; return 'nope'; },
    }, 'test'),
    error => error instanceof RateLimitOpenError && error.code === 'RATE_LIMIT_OPEN',
    '熔断后应抛 RateLimitOpenError',
  );
  assert.strictEqual(touched, false, '熔断后不应再调用 fetchImpl');

  // === callChatWithRetry：429 把窗口打满时立刻抛哨兵错误，不继续退避 ===
  const blow = createRateLimitGuard({ threshold: 2, windowSize: 4 });
  let blowCalls = 0;
  const t0 = Date.now();
  await assert.rejects(
    () => callChatWithRetry([{ role: 'user', content: 'x' }], {
      apiKey: 'k',
      guard: blow,
      retryDelays: [50, 50, 50],
      fetchImpl: async () => { blowCalls += 1; throw new Error('HTTP 429: tpm/rpm limit'); },
    }, 'test'),
    error => error.code === 'RATE_LIMIT_OPEN',
  );
  assert.strictEqual(blowCalls, 2, `达到阈值即中止，不应重试满 4 次（实际 ${blowCalls}）`);
  assert.ok(Date.now() - t0 < 500, '不应把退避时间睡满');

  // === callChatWithRetry：未达阈值时仍正常重试成功 ===
  const g2 = createRateLimitGuard({ threshold: 5, windowSize: 10 });
  let okCalls = 0;
  const okv = await callChatWithRetry([{ role: 'user', content: 'x' }], {
    apiKey: 'k',
    guard: g2,
    retryDelays: [1, 1],
    fetchImpl: async () => { okCalls += 1; if (okCalls === 1) throw new Error('HTTP 429: tpm/rpm limit'); return 'done'; },
  }, 'test');
  assert.strictEqual(okv, 'done');
  assert.strictEqual(okCalls, 2);
  assert.strictEqual(g2.open, false, '一次 429 不该熔断');

  // === 关键不变量：熔断只针对主渠道，绝不能跳过 fallback ===
  // fallback 是另一家供应商的独立配额，不共享限流窗口。
  // 早期实现熔断打开就直接 throw，导致「主渠道限流」退化成「全渠道放弃」。
  const gFb = createRateLimitGuard({ threshold: 2, windowSize: 4 });
  let fbPrimary = 0;
  let fbFallback = 0;
  const viaFallback = await callChatWithRetry([{ role: 'user', content: 'x' }], {
    apiKey: 'pk',
    guard: gFb,
    retryDelays: [1, 1],
    fetchImpl: async () => { fbPrimary += 1; throw new Error('HTTP 429: tpm/rpm limit'); },
    fallback: { apiKey: 'fbk', model: 'backup-model', fetchImpl: async () => { fbFallback += 1; return 'FALLBACK_OK'; } },
  }, 'test');
  assert.strictEqual(viaFallback, 'FALLBACK_OK', '熔断触发后应切到备用渠道');
  assert.strictEqual(fbFallback, 1, '备用渠道应被调用一次');
  assert.strictEqual(gFb.open, true, '主渠道熔断状态仍然记录');
  assert.strictEqual(fbPrimary, 2, '主渠道在熔断前只应打到阈值');

  // 熔断在「入口」就已打开时（上一批遗留），仍要放行 fallback
  const gPre = createRateLimitGuard({ threshold: 1, windowSize: 1 });
  gPre.recordRateLimit();
  let prePrimary = 0;
  let preFallback = 0;
  const pre = await callChatWithRetry([{ role: 'user', content: 'x' }], {
    apiKey: 'pk',
    guard: gPre,
    fetchImpl: async () => { prePrimary += 1; return 'PRIMARY'; },
    fallback: { apiKey: 'fbk', fetchImpl: async () => { preFallback += 1; return 'FALLBACK_OK'; } },
  }, 'test');
  assert.strictEqual(pre, 'FALLBACK_OK');
  assert.strictEqual(prePrimary, 0, '熔断已开时不应再打主渠道');
  assert.strictEqual(preFallback, 1);

  // fallback 自身失败：抛错要带上主渠道原因，便于排查
  await assert.rejects(
    () => callChatWithRetry([{ role: 'user', content: 'x' }], {
      apiKey: 'pk',
      guard: createRateLimitGuard({ threshold: 1, windowSize: 1 }),
      fetchImpl: async () => { throw new Error('HTTP 429: primary limited'); },
      fallback: { apiKey: 'fbk', fetchImpl: async () => { throw new Error('HTTP 500: backup down'); } },
    }, 'test'),
    /primary limited \| fallback: HTTP 500/,
    '两渠道都失败时应合并错误信息且标明渠道',
  );

  // fallback 不应被主渠道的 guard 连坐：主渠道熔断后 fallback 成功不应让 guard 记成功
  const gIsolate = createRateLimitGuard({ threshold: 2, windowSize: 4 });
  await callChatWithRetry([{ role: 'user', content: 'x' }], {
    apiKey: 'pk',
    guard: gIsolate,
    retryDelays: [1, 1],
    fetchImpl: async () => { throw new Error('HTTP 429: tpm/rpm limit'); },
    fallback: { apiKey: 'fbk', fetchImpl: async () => 'FB' },
  }, 'test');
  assert.strictEqual(gIsolate.count429(), 2, 'fallback 成功不应冲淡主渠道的 429 计数');

  // === 三级渠道链：前两家都限流时必须能走到第三家 ===
  const three = await callChatWithRetry([{ role: 'user', content: 'x' }], {
    apiKey: 'k1',
    channels: [
      { name: 'primary-c', apiKey: 'k1', baseUrl: '', model: 'm1' },
      { name: 'second-c', apiKey: 'k2', baseUrl: '', model: 'm2' },
      { name: 'sensenova', apiKey: 'k3', baseUrl: '', model: 'm3' },
    ],
    guard: createRateLimitGuard({ threshold: 2, windowSize: 4 }),
    retryDelays: [1, 1],
    fetchImpl: async (messages, o) => {
      if (o.model === 'm1') throw new Error('HTTP 429: primary limited');
      if (o.model === 'm2') throw new Error('HTTP 429: second limited');
      return 'THIRD_OK';
    },
  }, 'test');
  assert.strictEqual(three, 'THIRD_OK', '两级限流后应落到第三级渠道');

  // 整条链全挂：错误信息要包含每一家，便于判断该续哪个额度
  await assert.rejects(
    () => callChatWithRetry([{ role: 'user', content: 'x' }], {
      apiKey: 'k1',
      channels: [
        { name: 'primary-c', apiKey: 'k1', model: 'm1' },
        { name: 'second-c', apiKey: 'k2', model: 'm2' },
      ],
      retryDelays: [1, 1],
      fetchImpl: async () => { throw new Error('HTTP 429: all limited'); },
    }, 'test'),
    /second-c: HTTP 429/,
    '错误信息应标明每级渠道',
  );

  // 单渠道且限流时不应因为「有链」就误以为有备用
  await assert.rejects(
    () => callChatWithRetry([{ role: 'user', content: 'x' }], {
      apiKey: 'k1',
      channels: [{ name: 'only', apiKey: 'k1', model: 'm1' }],
      guard: createRateLimitGuard({ threshold: 1, windowSize: 1 }),
      fetchImpl: async () => { throw new Error('HTTP 429: only limited'); },
    }, 'test'),
    error => error.code === 'RATE_LIMIT_OPEN' || /429/.test(error.message),
    '单渠道限流应报限流而非「no channel available」',
  );

  // === P1：渠道级熔断（guards）——链首熔断不等于整段该收手 ===
  // 旧实现共用单 guard：链首 429 累计到阈值就把整段中止，备选明明可用却不再尝试。
  const cgChain = [
    { name: 'sensenova', apiKey: 'k', baseUrl: '', model: 'm-primary' },
    { name: 'sensenova:backup', apiKey: 'k', baseUrl: '', model: 'm-backup' },
  ];
  const cgGuards = createChannelGuards(cgChain, { threshold: 2, windowSize: 4 });
  // 预先把链首打到熔断，模拟「上一批遗留」。
  cgGuards.get('sensenova').recordRateLimit();
  cgGuards.get('sensenova').recordRateLimit();
  assert.strictEqual(cgGuards.get('sensenova').open, true);

  let cgPrimary = 0;
  let cgBackup = 0;
  const cgOk = await callChatWithRetry([{ role: 'user', content: 'x' }], {
    apiKey: 'k',
    channels: cgChain,
    guards: cgGuards,
    retryDelays: [1, 1],
    fetchImpl: async (messages, o) => {
      if (o.model === 'm-primary') { cgPrimary += 1; throw new Error('HTTP 429: primary'); }
      cgBackup += 1;
      return 'BACKUP_OK';
    },
  }, 'test');
  assert.strictEqual(cgOk, 'BACKUP_OK', '链首熔断时必须落到备选，而不是整段放弃');
  assert.strictEqual(cgPrimary, 0, '链首已熔断，不应再发请求');
  assert.strictEqual(cgBackup, 1, '备选应被调用一次');
  assert.strictEqual(cgGuards.allOpen(), false, '备选成功时全链不应算熔断');

  // 全链都熔断：必须抛哨兵错误（调用方据此判为限流中止，而非条目失败）。
  const deadGuards = createChannelGuards(cgChain, { threshold: 1, windowSize: 2 });
  deadGuards.get('sensenova').recordRateLimit();
  deadGuards.get('sensenova:backup').recordRateLimit();
  let deadTouched = 0;
  await assert.rejects(
    () => callChatWithRetry([{ role: 'user', content: 'x' }], {
      apiKey: 'k',
      channels: cgChain,
      guards: deadGuards,
      retryDelays: [1, 1],
      fetchImpl: async () => { deadTouched += 1; return 'SHOULD_NOT_HAPPEN'; },
    }, 'test'),
    error => error.code === 'RATE_LIMIT_OPEN',
    '全链熔断应抛限流哨兵错误',
  );
  assert.strictEqual(deadTouched, 0, '全链熔断时不应再发任何请求');

  // 渠道级计数互不污染：备选的 429 不能把链首一起熔断。
  const isoGuards = createChannelGuards(cgChain, { threshold: 2, windowSize: 4 });
  let isoCalls = 0;
  const iso = await callChatWithRetry([{ role: 'user', content: 'x' }], {
    apiKey: 'k',
    channels: cgChain,
    guards: isoGuards,
    retryDelays: [1, 1],
    fetchImpl: async (messages, o) => {
      isoCalls += 1;
      if (o.model === 'm-primary') return 'PRIMARY_OK';
      throw new Error('HTTP 429: backup limited');
    },
  }, 'test');
  assert.strictEqual(iso, 'PRIMARY_OK', '链首可用时不应走备选');
  assert.strictEqual(isoCalls, 1, '链首成功即返回，不应再试备选');
  assert.strictEqual(isoGuards.get('sensenova').open, false, '链首没被 429 不应熔断');
  assert.strictEqual(isoGuards.get('sensenova:backup').count429(), 0, '备选没被调用，不应有计数');

  // guards 路径下备选渠道的 429 也要记到它自己头上（否则坏渠道会一直被反复试）。
  const recGuards = createChannelGuards(cgChain, { threshold: 5, windowSize: 10 });
  await callChatWithRetry([{ role: 'user', content: 'x' }], {
    apiKey: 'k',
    channels: cgChain,
    guards: recGuards,
    retryDelays: [1],
    fetchImpl: async (messages, o) => {
      if (o.model === 'm-primary') throw new Error('HTTP 500: primary down');
      throw new Error('HTTP 429: backup limited');
    },
  }, 'test').catch(() => {});
  assert.strictEqual(recGuards.get('sensenova:backup').count429(), 1,
    '备选渠道的 429 应记到它自己的计数器上');
  assert.strictEqual(recGuards.get('sensenova').count429(), 0,
    '链首的 500 不是限流，不应计入 429');

  // 旧语义（只传 guard）必须保持不变：链首熔断即视为整段熔断，备选仍放行。
  const oldGuard = createRateLimitGuard({ threshold: 1, windowSize: 1 });
  oldGuard.recordRateLimit();
  let oldPrimary = 0;
  let oldBackup = 0;
  const oldPath = await callChatWithRetry([{ role: 'user', content: 'x' }], {
    apiKey: 'k',
    guard: oldGuard,
    retryDelays: [1],
    fetchImpl: async () => { oldPrimary += 1; return 'PRIMARY'; },
    fallback: { apiKey: 'k2', fetchImpl: async () => { oldBackup += 1; return 'FB'; } },
  }, 'test');
  assert.strictEqual(oldPath, 'FB', '旧语义：链首熔断时放行 fallback');
  assert.strictEqual(oldPrimary, 0);
  assert.strictEqual(oldBackup, 1);

  // === runPool：并发执行且互不影响 ===
  const order = [];
  const tasks = [1, 2, 3, 4, 5].map(n => async () => {
    await new Promise(res => setTimeout(res, 10 - n));
    order.push(n);
    if (n === 3) throw new Error('x');
    return n * 10;
  });
  const results = await runPool(tasks, 3);
  assert.deepStrictEqual(results.map(r => (r.ok ? r.value : 'ERR')), [10, 20, 'ERR', 40, 50]);

  // === createDispatcher：相邻取号至少间隔 staggerMs（压瞬时 RPS）===
  // 6 路齐发在 SenseNova 上实测 1/6 直接 429，派发错开 300ms 后全通过。
  // 阈值取 staggerMs 的一半：定时器抖动只会让间隔变大，不会让它变小。
  const waitSlot = createDispatcher(120);
  const stamps = [];
  await Promise.all([0, 1, 2].map(async () => { await waitSlot(); stamps.push(Date.now()); }));
  const gaps = stamps.slice(1).map((t, i) => t - stamps[i]);
  assert.ok(gaps.every(g => g >= 60), `取号间隔应接近 staggerMs（实际 ${gaps.join(',')}ms）`);

  // 关闭错峰时必须是空操作，不能凭空引入延迟。
  const noStaggerStart = Date.now();
  await createDispatcher(0)();
  await createDispatcher(undefined)();
  assert.ok(Date.now() - noStaggerStart < 50, 'staggerMs <= 0 时不应等待');

  // === resolveLLMConfig ===
  const custom = resolveLLMConfig({
    FINHOT_LLM_API_KEY: 'ak-longcat',
    FINHOT_LLM_BASE_URL: 'https://api.longcat.chat/openai/v1/chat/completions',
    FINHOT_LLM_MODEL: 'LongCat-2.5-Preview',
    DEEPSEEK_API_KEY: 'sk-sensenova',
  });
  assert.strictEqual(custom.primary.apiKey, 'ak-longcat');
  assert.strictEqual(custom.primary.model, 'LongCat-2.5-Preview');
  assert.ok(custom.fallback, '自定义渠道应自动挂 SenseNova 兜底');
  assert.strictEqual(custom.fallback.apiKey, 'sk-sensenova');

  const def = resolveLLMConfig({ DEEPSEEK_API_KEY: 'sk-sensenova' });
  assert.strictEqual(def.primary.apiKey, 'sk-sensenova');
  assert.strictEqual(def.primary.baseUrl, '');
  assert.strictEqual(def.primary.name, 'sensenova', '未配自定义端点时 SenseNova 是主渠道');
  assert.strictEqual(def.primary.model, 'sensenova-6.9-flash', '主模型默认 6.9');
  assert.strictEqual(def.fallback.name, 'sensenova:deepseek-flash', '第二个渠道是第一个备选模型');
  assert.deepStrictEqual(
    def.channels.map(c => c.name),
    ['sensenova', 'sensenova:deepseek-flash', 'sensenova:sensenova-6.8-flash'],
    '同一把 key 的每个模型各占一个渠道（限流按模型资源池算）'
  );
  assert.ok(def.channels.every(c => c.apiKey === 'sk-sensenova'), '备选模型共用同一把 key');

  const none = resolveLLMConfig({});
  assert.strictEqual(none.configured, false);
  assert.strictEqual(none.channels.length, 0);

  // === 渠道链：配了就用，按 custom → sensenova（+备选模型）排序 ===
  const chain = resolveLLMConfig({
    FINHOT_LLM_API_KEY: 'ak-custom',
    FINHOT_LLM_BASE_URL: 'https://api.longcat.chat/openai/v1/chat/completions',
    FINHOT_LLM_MODEL: 'LongCat-2.5-Preview',
    DEEPSEEK_API_KEY: 'sk-sensenova',
  });
  assert.deepStrictEqual(chain.channels.map(c => c.name), [
    'custom', 'sensenova', 'sensenova:deepseek-flash', 'sensenova:sensenova-6.8-flash',
  ]);
  assert.strictEqual(chain.primary.name, 'custom', '链首=显式指定的 custom');
  assert.strictEqual(chain.fallback.name, 'sensenova', '保留旧字段：第二个渠道当 fallback');
  assert.strictEqual(chain.channels[1].apiKey, 'sk-sensenova', 'SenseNova 垫底');

  // 只配自定义端点、没给 baseUrl/model 时不该凭空造端点
  const bareCustom = resolveLLMConfig({ FINHOT_LLM_API_KEY: 'ak-custom' });
  assert.strictEqual(bareCustom.channels[0].baseUrl, '', '未给 baseUrl 就留空，由 DEFAULT 兜底');
  assert.strictEqual(bareCustom.channels[0].model, 'sensenova-6.9-flash', '未给 model 时回落到渠道默认模型');

  // === FINHOT_LLM_SENSENOVA_MODEL 覆盖主模型 ===
  const overridden = resolveLLMConfig({
    DEEPSEEK_API_KEY: 'sk-sensenova',
    FINHOT_LLM_SENSENOVA_MODEL: 'sensenova-6.8-flash',
  });
  assert.strictEqual(overridden.primary.model, 'sensenova-6.8-flash', '显式指定的模型优先于默认值');
  assert.deepStrictEqual(
    overridden.channels.map(c => c.model),
    ['sensenova-6.8-flash', 'deepseek-flash'],
    '主模型与备选重名时必须去重，不能自己兜底自己'
  );

  // 备选模型可用 FINHOT_LLM_SENSENOVA_FALLBACK_MODELS 改顺序/内容；空串=不要备选
  const reordered = resolveLLMConfig({
    DEEPSEEK_API_KEY: 'sk-sensenova',
    FINHOT_LLM_SENSENOVA_FALLBACK_MODELS: 'sensenova-6.8-flash, deepseek-flash',
  });
  assert.deepStrictEqual(
    reordered.channels.map(c => c.model),
    ['sensenova-6.9-flash', 'sensenova-6.8-flash', 'deepseek-flash'],
    '备选顺序按给定的来，逗号/空格分隔都认'
  );
  const noFallback = resolveLLMConfig({
    DEEPSEEK_API_KEY: 'sk-sensenova',
    FINHOT_LLM_SENSENOVA_FALLBACK_MODELS: '',
  });
  assert.strictEqual(noFallback.channels.length, 1, '显式设成空串表示不要备选模型');
  assert.strictEqual(noFallback.fallback, undefined);

  // 已下线的渠道不得再被启用：即使仓库里还留着旧 secret，也不该进渠道链。
  // （这条是给「token 过期后删渠道」兜底，避免有人把渠道加回来时静默恢复。）
  const legacy = resolveLLMConfig({
    STEPFUN_API_KEY: 'sk-legacy',
    FINHOT_LLM_STEPFUN_BASE_URL: 'https://api.stepfun.com/v1',
    FINHOT_LLM_STEPFUN_MODEL: 'step-3.7-flash',
    DEEPSEEK_API_KEY: 'sk-sensenova',
  });
  assert.ok(
    legacy.channels.every(c => !/stepfun/i.test(c.name)),
    '已下线的渠道不得再进渠道链'
  );

  // === resolveAnalysisChannels：AI 分析专用渠道 ===
  // 评分与AI 分析的最优渠道不同（评分怕限流、分析怕超时），所以各配各的。
  // 核心约束：专用渠道只影响分析路径，绝不能改动评分渠道链的顺序。

  // 未配置时必须与 resolveLLMConfig 完全一致——这是「不配就不变」的向后兼容契约。
  const analysisDefault = resolveAnalysisChannels({ DEEPSEEK_API_KEY: 'sk-sensenova' });
  assert.deepStrictEqual(
    analysisDefault,
    resolveLLMConfig({ DEEPSEEK_API_KEY: 'sk-sensenova' }).channels,
    '未配专用渠道时，分析链必须与评分链逐字段相同'
  );

  // 配了就插到链首，且原评分链原样跟在后面。
  const withLongcat = resolveAnalysisChannels({
    FINHOT_LLM_ANALYSIS_API_KEY: 'ak_longcat',
    FINHOT_LLM_ANALYSIS_BASE_URL: 'https://api.longcat.chat/openai/v1/chat/completions',
    FINHOT_LLM_ANALYSIS_MODEL: 'LongCat-2.6-Flash-Preview',
    DEEPSEEK_API_KEY: 'sk-sensenova',
  });
  assert.strictEqual(withLongcat[0].name, 'analysis', '专用渠道必须排在链首');
  assert.strictEqual(withLongcat[0].apiKey, 'ak_longcat');
  assert.strictEqual(withLongcat[0].baseUrl, 'https://api.longcat.chat/openai/v1/chat/completions');
  assert.strictEqual(withLongcat[0].model, 'LongCat-2.6-Flash-Preview');
  assert.deepStrictEqual(
    withLongcat.slice(1),
    resolveLLMConfig({ DEEPSEEK_API_KEY: 'sk-sensenova' }).channels,
    '专用渠道不得改变原有评分渠道链的内容与顺序'
  );

  // 关键回归：只配专用渠道时评分链不受影响——两者必须解耦。
  assert.deepStrictEqual(
    resolveLLMConfig({
      FINHOT_LLM_ANALYSIS_API_KEY: 'ak_longcat',
      FINHOT_LLM_ANALYSIS_BASE_URL: 'https://api.longcat.chat/openai/v1',
      DEEPSEEK_API_KEY: 'sk-sensenova',
    }).channels.map(c => c.name),
    ['sensenova', 'sensenova:deepseek-flash', 'sensenova:sensenova-6.8-flash'],
    '分析专用变量不得进入评分渠道链'
  );

  // ⚠️ 缺 baseUrl 必须跳过而不是兜底成 SenseNova：
  // 这正是 StepFun「key 存在但 baseUrl 为空」导致整轮全量失败的那个坑。
  const missingBase = resolveAnalysisChannels({
    FINHOT_LLM_ANALYSIS_API_KEY: 'ak_longcat',
    DEEPSEEK_API_KEY: 'sk-sensenova',
  });
  assert.ok(
    missingBase.every(c => c.name !== 'analysis'),
    '缺 baseUrl 的专用渠道必须被跳过，不能带着外部模型名打到 SenseNova'
  );
  assert.strictEqual(missingBase.length, 3, '跳过后仍保留原评分链作为兜底');

  // 没给model 时回落到 DEFAULT_MODEL，不留空（空 model 会被 API 拒）。
  const noModel = resolveAnalysisChannels({
    FINHOT_LLM_ANALYSIS_API_KEY: 'ak_longcat',
    FINHOT_LLM_ANALYSIS_BASE_URL: 'https://api.longcat.chat/openai/v1',
  });
  assert.strictEqual(noModel[0].model, DEFAULT_MODEL, '未给 model 时回落到默认模型');
  assert.strictEqual(noModel.length, 1, '没配 SenseNova key 时链里只有专用渠道');

  // 全空时返回空数组——调用方据此判定「没配任何渠道」走规则兜底。
  assert.deepStrictEqual(resolveAnalysisChannels({}), [], '无任何 key 时应返回空链');
  // 空串/纯空白不能被当成有效 key
  assert.deepStrictEqual(
    resolveAnalysisChannels({ FINHOT_LLM_ANALYSIS_API_KEY: '   ' }),
    [],
    '纯空白 key 必须视为未配置'
  );

  console.log('llm tests passed');
})().catch(error => { console.error(error); process.exit(1); });
