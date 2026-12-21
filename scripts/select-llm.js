'use strict';
/**
 * P1 双次独立打分（AIHOT 方法 1）。
 *
 * 对启发式预筛过的候选条目，用同一份金融评分提示词（prompts/selection-score.md）
 * 独立采样两次（temperature > 0），两次都 ≥ 门槛才进精选，展示分为两次的平均分。
 *
 * 软降级是硬约束：任何条目打分失败都回退启发式分（scoredBy 保持 'heuristic'），
 * 整个 LLM 阶段失败也不影响发布门。full 模式且配置了 DEEPSEEK_API_KEY 才运行；
 * cached 模式 / 无 key 时只恢复条目上已缓存的 LLM 分。
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const {
  RateLimitOpenError,
  callChatWithRetry,
  coerceScore,
  createChannelGuards,
  createDispatcher,
  createRateLimitGuard,
  extractJSON,
  resolveLLMConfig,
  runPool,
} = require('./llm');

const PROMPT_FILE = path.join(__dirname, '..', 'prompts', 'selection-score.md');

const DEFAULTS = {
  siteName: 'finhot',
  // 启发式分低于该值的条目不送模型（控成本；启发式 45 以下的内容几乎不可能值得精选）。
  prefilterMinScore: 45,
  // 模型入选门槛：两次独立分都必须 ≥ gate。
  // 依据 data/gold.jsonl 门槛扫描（2026-09-30，31 条）：45-50 F1 最高（75.0%）、查准 90%，
  // 60 以上查全率崩到 28%。样本少，后续随 gold 扩充再校准。
  gate: 50,
  // 单次运行最多送模型评分的条目数（×2 次调用）。
  maxItemsPerRun: 120,
  // LLM 并发上限。实测（2026-12-15，sensenova-6.9-flash + 真实 10.5KB 提示词）：
  // 6 路齐发 1/6 报 429 `rps exhausted`、8 路 3/8 失败，但**错开 300ms 起步后 6 路全通过**。
  // 所以并发给 6、必须配 staggerMs，否则等于把并发提到限流线上。
  concurrency: 6,
  // 每个 worker 延迟 i * staggerMs 起步，把瞬时 RPS 压在限流线以下。
  // 设成 0 可关闭（并发 1 时本来就无意义）。
  staggerMs: 300,
  // 独立性来源：同一提示词高温采样两次。
  temperature: 0.8,
  // 限流熔断：滑动窗口 30 次调用里 429 达到 12 次就熔断**该渠道**。
  // 关键：计数必须**按渠道分开**。SenseNova 的限流按模型资源池算（deepseek-flash 报
  // rpm exhausted 时 6.8/6.9 照常可用），共用一个计数器会把主渠道与备选的 429
  // 混在一起，累计到阈值就把整段中止——2026-12-21 run #7 实证：120 条只成功 48 条、
  // 72 条被放弃，而熔断后仍有 4 次切到 6.8 并成功。详见 llm.createChannelGuards。
  rateLimitThreshold: 12,
  rateLimitWindow: 30,
  // 429 退避（毫秒）。免费端点是 RPM/TPM 配额限流，等8s/16s 并不会让配额回来，
  // 只会把熔断前的空转拉长——真正起作用的是 threshold。所以退避给短值，
  // 让熔断尽快触发；已验证调低后熔断总耗时从 32s 降到约 8s。
  retryDelays: [1500, 3000],
  // 阶段总时限（毫秒）。即使没触发熔断（比如模型慢但没限流），
  // 也不允许单项评分阶段无限占用CI 运行时长，超时后剩余条目回退启发式。
  // 15 分钟的依据：120 条 × 2 次调用 = 240 次，单次实测 7–29s，
  // 并发 6 约需 13 分钟；原来的 8 分钟会让后半部分条目静默回退启发式分。
  stageBudgetMs: 15 * 60 * 1000,
};

function envNumber(env, name, fallback) {
  const v = Number(env[name]);
  return Number.isFinite(v) && v > 0 ? v : fallback;
}

function loadPromptTemplate(siteName) {
  const raw = fs.readFileSync(PROMPT_FILE, 'utf8');
  return raw.split('{{siteName}}').join(siteName || DEFAULTS.siteName);
}

/**
 * 提示词指纹。评分口径完全由 prompts/selection-score.md 决定，
 * 所以「这条目的模型分还能不能用」等价于「提示词有没有变过」。
 * 用指纹而不是时间窗：口径一改，所有旧分自动失效、整批重算；
 * 口径没改，就不该因为「过了 30 天」而把同一份内容重新采样一遍。
 */
function promptFingerprint(template) {
  return crypto.createHash('sha256').update(String(template || '')).digest('hex').slice(0, 16);
}

/**
 * 读条目上已存的模型分；不可用时返回 null。
 * 三个条件缺一不可：确实是模型打的、两次分值齐全、**是同一版提示词打的**。
 */
function readStoredScore(item, fingerprint) {
  if (!item || item.scoredBy !== 'llm') return null;
  if (!Array.isArray(item.llmScores) || item.llmScores.length !== 2) return null;
  if (!fingerprint || item.llmScorePromptHash !== fingerprint) return null;
  const [a, b] = item.llmScores.map(Number);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  return { a, b, avg: Math.round((a + b) / 2) };
}

function buildMessages(template, item) {
  const body = [
    `标题：${item.title || ''}`,
    `正文：${(item.summary || '').slice(0, 600)}`,
  ].join('\n');
  return [
    { role: 'system', content: template },
    { role: 'user', content: body },
  ];
}

/** 解析单次模型输出为 0-100 整数；非法输出返回 null。 */
function parseScore(raw) {
  const parsed = extractJSON(raw, null);
  if (!parsed || typeof parsed !== 'object') return null;
  return coerceScore(parsed.attentionScore);
}

/**
 * 对单个条目做双次独立打分。任一一次失败返回 null（调用方回退启发式）。
 */
async function scoreItemTwice(item, template, options) {
  const callOpts = {
    apiKey: options.apiKey,
    baseUrl: options.baseUrl,
    model: options.model,
    fallback: options.fallback,
    // 有序渠道链（多供应商轮换），比单fallback 槽更能抵御单家限流。
    channels: options.channels,
    temperature: options.temperature,
    // 推理模型会消耗大量 reasoning token（实测 800 会被思考吃光导致 content 为空），
    // 给足余量；调用方没指定就用 4000。
    maxTokens: options.maxTokens || 4000,
    fetchImpl: options.fetchImpl,
    // 渠道级熔断器组：某个渠道熔断只跳过它自己，不连累其它渠道。
    guards: options.guards,
    // 旧语义单熔断器（仅当调用方显式传入时生效，兼容既有测试与调用方）。
    guard: options.guard,
    retryDelays: options.retryDelays,
  };
  const first = await callChatWithRetry(buildMessages(template, item), callOpts, `score ${item.id} #1`);
  const a = parseScore(first);
  if (a === null) return null;
  const second = await callChatWithRetry(buildMessages(template, item), callOpts, `score ${item.id} #2`);
  const b = parseScore(second);
  if (b === null) return null;
  return { a, b, avg: Math.round((a + b) / 2) };
}

/**
 * 主入口：对 items 做双次独立打分。
 * options: { apiKey, gate?, prefilterMinScore?, maxItemsPerRun?, concurrency?, temperature?,
 *            fetchImpl?, log?, guard?, rateLimitThreshold?, rateLimitWindow?, stageBudgetMs?,
 *            forceRescore? }
 * 返回 { results, attempted, failed, skipped, aborted, abortReason, reused, promptHash }。
 * 不修改 items —— 由 applyLLMScores 统一落字段，便于测试与回退。
 *
 * reused：直接复用条目上已有、且由同一版提示词打出的模型分的条数。
 * 这是刻意的语义变更：模型分不再每次运行重采样。理由有两条——
 *   1) 命中缓存的条目，其标题与摘要本来就是冻结的（跨源去重只在源站时间戳变化时
 *      修正 publishedAt，不重写正文），重采样拿不到任何新信息；
 *   2) 旧实现每轮把 10.5KB（约 4000 token）的提示词按条重发，240 次调用约 100 万输入
 *      token，实测 97 个候选里只有 15 个拿到分，其余全在 TPM 限流里空转。
 * 提示词一改，promptHash 变化，所有旧分自动失效并整批重算；口径没改就不该重复采样。
 * forceRescore=true 可强制全量重算。
 *
 * aborted：因限流熔断或阶段超时提前收手的条目数。这些条目保持启发式分，
 * 与评分失败的条目同等对待——软降级是硬约束，绝不因外部限流阻断发布。
 */
async function selectWithLLM(items, options) {
  const opts = { ...DEFAULTS, ...(options || {}) };
  const template = loadPromptTemplate(opts.siteName);
  const promptHash = promptFingerprint(template);

  const preselected = items
    .filter(item => Number(item.score) >= opts.prefilterMinScore)
    .sort((a, b) => (b.score || 0) - (a.score || 0));

  const results = new Map();
  let reused = 0;
  const pending = [];
  for (const item of preselected) {
    const stored = opts.forceRescore ? null : readStoredScore(item, promptHash);
    if (stored) {
      results.set(item.id, stored);
      reused += 1;
    } else {
      pending.push(item);
    }
  }
  const candidates = pending.slice(0, opts.maxItemsPerRun);

  const log = opts.log || (() => {});
  // 渠道级熔断器组：每个渠道独立计数。
  // 只有「全链都熔断」才该让整段收手——旧实现共用一个 guard，主渠道的 429 会
  // 把备选渠道一起误杀（2026-12-21 run #7：72 条被放弃，而熔断后 6.8 仍成功 4 次）。
  // 调用方显式传 guard 时保留旧语义（单计数器），既有测试与调用方不受影响。
  const channels = Array.isArray(opts.channels) ? opts.channels : [];
  const guards = opts.guard
    ? null
    : createChannelGuards(channels, {
      threshold: opts.rateLimitThreshold,
      windowSize: opts.rateLimitWindow,
    });
  const guard = opts.guard || (guards ? null : createRateLimitGuard({
    threshold: opts.rateLimitThreshold,
    windowSize: opts.rateLimitWindow,
  }));
  /** 整段是否该收手：渠道级看全链熔断，旧语义看单计数器。 */
  const circuitOpen = () => (guards ? guards.allOpen() : Boolean(guard && guard.open));
  /** 熔断统计，用于日志。 */
  const guardStats = () => (guards
    ? `${guards.count429()} 次（${guards.summary()}）`
    : `${guard.count429()}/${guard.window.length}，累计 ${guard.total} 次`);

  let failed = 0;
  let aborted = 0;
  let abortReason = '';
  const startedAt = Date.now();
  const budgetMs = Number.isFinite(opts.stageBudgetMs) ? opts.stageBudgetMs : 0;
  // 派发错峰：并发 > 1 才有瞬时 RPS 问题，串行时不需要（加了只是白等）。
  const waitSlot = createDispatcher(opts.concurrency > 1 ? opts.staggerMs : 0);

  const tasks = candidates.map(item => async () => {
    if (circuitOpen()) {
      aborted += 1;
      if (!abortReason) abortReason = 'rate-limited';
      return;
    }
    // 阶段总时限：拿到预算耗尽后不再发起新条目，已在途的允许收尾。
    if (budgetMs > 0 && Date.now() - startedAt >= budgetMs) {
      aborted += 1;
      if (!abortReason) abortReason = 'stage-budget-exceeded';
      return;
    }
    // 排队必须放在「这条还要不要发」之后：熔断/超时后剩下的条目直接返回，
    // 若先排队，120 条 × 300ms 就是白等半分钟。
    await waitSlot();
    let r;
    try {
      r = await scoreItemTwice(item, template, { ...opts, guard, guards });
    } catch (error) {
      // 熔断哨兵错误：整段中止，不算条目自身失败。
      if (error instanceof RateLimitOpenError || error.code === 'RATE_LIMIT_OPEN') {
        aborted += 1;
        if (!abortReason) abortReason = 'rate-limited';
        return;
      }
      failed += 1;
      return;
    }
    if (r === null) { failed += 1; return; }
    results.set(item.id, r);
  });
  await runPool(tasks, opts.concurrency);

  if (circuitOpen() && !abortReason) abortReason = 'rate-limited';
  const elapsed = Date.now() - startedAt;
  const scored = results.size - reused;
  log(`[llm-select] 预筛 ${preselected.length} 条：复用 ${reused} 条，新评 ${candidates.length} 条`
    + `（成功 ${scored}，失败 ${failed}）`);
  if (abortReason) {
    log(`[llm-select] 提前中止（${abortReason}）：${aborted} 条未评分，回退启发式分`
      + `｜429 计数 ${guardStats()}`
      + `｜耗时 ${(elapsed / 1000).toFixed(1)}s`);
  } else {
    log(`[llm-select] 耗时 ${(elapsed / 1000).toFixed(1)}s`
      + (guards ? `｜429 ${guardStats()}` : ''));
  }
  return {
    results,
    attempted: candidates.length,
    failed,
    skipped: items.length - preselected.length,
    aborted,
    abortReason,
    reused,
    promptHash,
  };
}

/**
 * 把 LLM 结果落到条目上：展示分 = 两次平均，入选 = 两次都过门槛。
 * promptHash 随分值一起落盘——下次运行靠它判断这份分是否仍然有效。
 */
function applyLLMScores(items, results, gate, promptHash) {
  const g = Number.isFinite(gate) ? gate : DEFAULTS.gate;
  let applied = 0;
  for (const item of items) {
    const r = results && results.get(item.id);
    if (!r) continue;
    item.attentionScore = r.avg;
    item.llmScores = [r.a, r.b];
    item.scoredBy = 'llm';
    item.score = r.avg;
    item.passesTierGate = r.a >= g && r.b >= g;
    if (promptHash) item.llmScorePromptHash = promptHash;
    applied += 1;
  }
  return applied;
}

/**
 * cached 模式 / 无 key：enrichItem 已用启发式重算了 score，这里把条目上缓存的
 * LLM 分恢复回来（字段随 data.js / history.json 持久化）。
 */
function restoreStoredLLMScore(item, gate) {
  const g = Number.isFinite(gate) ? gate : DEFAULTS.gate;
  if (item.scoredBy !== 'llm' || !Array.isArray(item.llmScores) || item.llmScores.length !== 2) return false;
  const [a, b] = item.llmScores.map(Number);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
  item.attentionScore = Math.round((a + b) / 2);
  item.score = item.attentionScore;
  item.passesTierGate = a >= g && b >= g;
  return true;
}

function resolveOptions(env) {
  const e = env || process.env;
  const config = resolveLLMConfig(e);
  const primary = config.primary || {};
  return {
    gate: envNumber(e, 'FINHOT_LLM_GATE', DEFAULTS.gate),
    prefilterMinScore: envNumber(e, 'FINHOT_LLM_PREFILTER_MIN', DEFAULTS.prefilterMinScore),
    maxItemsPerRun: envNumber(e, 'FINHOT_LLM_MAX_ITEMS', DEFAULTS.maxItemsPerRun),
    concurrency: envNumber(e, 'FINHOT_LLM_CONCURRENCY', DEFAULTS.concurrency),
    // 错峰起步不能用 envNumber：它只接受正数，而「设成 0 关闭错峰」是合法诉求。
    staggerMs: e.FINHOT_LLM_STAGGER_MS === undefined || e.FINHOT_LLM_STAGGER_MS === ''
      ? DEFAULTS.staggerMs
      : Math.max(0, Number(e.FINHOT_LLM_STAGGER_MS) || 0),
    rateLimitThreshold: envNumber(e, 'FINHOT_LLM_RL_THRESHOLD', DEFAULTS.rateLimitThreshold),
    rateLimitWindow: envNumber(e, 'FINHOT_LLM_RL_WINDOW', DEFAULTS.rateLimitWindow),
    retryDelays: Array.isArray(DEFAULTS.retryDelays) ? DEFAULTS.retryDelays.slice() : undefined,
    stageBudgetMs: envNumber(e, 'FINHOT_LLM_STAGE_BUDGET_MS', DEFAULTS.stageBudgetMs),
    // 逃生阀：设成 1/true 时忽略条目上已有的模型分，全量重采样。
    // 正常不需要——提示词一改 promptHash 就会变，旧分自动失效。
    forceRescore: /^(1|true|yes)$/i.test(String(e.FINHOT_LLM_FORCE_RESCORE || '')),
    temperature: DEFAULTS.temperature,
    // 无任何渠道配置时 primary 为 undefined，这里给空对象占位，
    // 避免 resolveOptions 在「一个 key 都没配」的场景直接崩 TypeError。
    apiKey: primary.apiKey,
    baseUrl: primary.baseUrl,
    model: primary.model,
    fallback: config.fallback,
    // 完整渠道链：换供应商限流时整条链一起换。
    channels: config.channels,
    configured: config.configured,
  };
}

module.exports = {
  DEFAULTS,
  PROMPT_FILE,
  applyLLMScores,
  buildMessages,
  loadPromptTemplate,
  parseScore,
  promptFingerprint,
  readStoredScore,
  resolveOptions,
  restoreStoredLLMScore,
  scoreItemTwice,
  selectWithLLM,
};