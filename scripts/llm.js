'use strict';
/**
 * 共享 LLM 客户端（OpenAI 兼容 /v1/chat/completions）。
 *
 * 多提供方可配置：
 * - 默认 SenseNova（token.sensenova.cn），沿用 DEEPSEEK_API_KEY；
 *   主模型 sensenova-6.9-flash，可用 FINHOT_LLM_SENSENOVA_MODEL 覆盖。
 * - SenseNova 侧还有备选模型链（FINHOT_LLM_SENSENOVA_FALLBACK_MODELS）：
 *   主模型限流/不可用时按顺序换模型。同一个 key、同一个账号，
 *   但**每个模型有独立的资源池**——实测 deepseek-flash 报
 *   `resource pool instance rpm exhausted` 时，6.8/6.9 仍可正常调用。
 * - 可用 FINHOT_LLM_BASE_URL + FINHOT_LLM_API_KEY + FINHOT_LLM_MODEL 切到任意兼容端点
 *   （实测过 LongCat：https://api.longcat.chat/openai/v1/chat/completions，
 *    模型 LongCat-2.5-Preview，额度到 2026-10-25）。
 * - callChatWithRetry 支持渠道链：主渠道最终失败后按顺序试后面的渠道。
 *
 * 设计约束：LLM 任何失败都不允许中断主流程——调用方负责 try/catch 后回退启发式。
 * 注意推理类模型会把 token 花在 reasoning 上，maxTokens 要给足余量。
 */

const https = require('https');

const DEFAULT_HOST = 'token.sensenova.cn';
const DEFAULT_PATH = '/v1/chat/completions';
// 2026-12-15 实测（同一把 key）：deepseek-flash 连续 429 `resource pool instance rpm exhausted`，
// sensenova-6.9-flash 正常且并发 4 全通过，故主模型换成 6.9；deepseek-flash 降为备选。
const DEFAULT_MODEL = 'sensenova-6.9-flash';
// 各渠道的默认模型。不能统一回落到 DEFAULT_MODEL——那是 SenseNova 的模型名，
// 发给别的供应商会直接「模型不存在」。渠道没给 model 时用这里对应的值。
const CHANNEL_DEFAULT_MODELS = {
  custom: DEFAULT_MODEL,
  sensenova: DEFAULT_MODEL,
};
// SenseNova 备选模型（按顺序尝试）。可用 FINHOT_LLM_SENSENOVA_FALLBACK_MODELS 覆盖：
// 不设=用这份默认；设成空串=不要备选；设成逗号分隔=用给定顺序。
const SENSENOVA_FALLBACK_MODELS = ['deepseek-flash', 'sensenova-6.8-flash'];
const DEFAULT_TIMEOUT_MS = 90000;
const MAX_RESPONSE_BYTES = 200 * 1024;

// SenseNova 等免费端点返回体形如：
//   {"error":{"message":"inference exceeds tpm/rpm limit","type":"rate_limit_error","code":"429003"}}
// callChat 会把它包成 `HTTP 429: {...}`，但自定义端点的措辞不保证带状态码前缀，
// 所以三个特征都判一遍，避免限流被当成普通失败而跳过重试。
function isRateLimitError(error) {
  const message = (error && error.message) || '';
  return /HTTP 429/i.test(message)
    || /rate_limit_error/i.test(message)
    || /429003/i.test(message)
    || /\b(tpm|rpm)\b.*limit/i.test(message);
}

/** 熔断后抛出的哨兵错误：调用方据此区分「限流中止」与「条目自身失败」。 */
class RateLimitOpenError extends Error {
  constructor(guard) {
    super(`rate limit circuit open after ${guard.total} 429s (window ${guard.count429}/${guard.window.length})`);
    this.name = 'RateLimitOpenError';
    this.code = 'RATE_LIMIT_OPEN';
    this.total = guard.total;
  }
}

/**
 * 批次级限流熔断器。
 *
 * 为什么必须有：每条新闻独立重试时，240 次请求各自重试 2 次 = 720 次请求，
 * 重试风暴本身会加剧 RPM 限流；更糟的是每条要空转 8s+16s 才放弃，
 * 120 条 ÷ 并发 4 = 30 波 × 24s ≈ 12 分钟纯 sleep，且一条都评不出来。
 *
 * 判据用「滑动窗口内 429 占比」而不是「连续 429 次数」：并发 4 时成功与429
 * 交错是常态，连续计数可能一直打不满阈值而永不熔断。
 *
 * 一旦 open 就不再自动闭合——单次CI 运行是批次语义，宁可整体回退启发式。
 *
 * options: { threshold = 12, windowSize = 30 }
 */
function createRateLimitGuard(options) {
  const opts = options || {};
  const threshold = Number.isFinite(opts.threshold) && opts.threshold > 0 ? opts.threshold : 12;
  const windowSize = Number.isFinite(opts.windowSize) && opts.windowSize > 0 ? opts.windowSize : 30;
  const window = [];
  let total = 0;
  let open = false;

  function count429() {
    let n = 0;
    for (const outcome of window) if (outcome === '429') n += 1;
    return n;
  }

  return {
    threshold,
    windowSize,
    window,
    get open() { return open; },
    get total() { return total; },
    count429,
    recordRateLimit() {
      total += 1;
      window.push('429');
      if (window.length > windowSize) window.shift();
      if (count429() >= threshold) open = true;
      return open;
    },
    recordSuccess() {
      window.push('ok');
      if (window.length > windowSize) window.shift();
    },
    /** 手动触发（如阶段总时限到期），不再发起任何请求。 */
    trip() { open = true; },
  };
}

/**
 * 渠道级熔断器组：每个渠道一个独立计数器。
 *
 * 为什么必须有（2026-12-21 线上实证）：限流是按**模型资源池**算的
 * ——deepseek-flash 报 rpm exhausted 时 6.8/6.9 照常可用。但旧实现整个阶段
 * 共用一个 guard，主渠道与备选的 429 混在同一个 30 次窗口里，累计到阈值就
 * `open = true`，随后 select-llm 把**所有**剩余条目标记为 aborted。
 *
 * 实测后果（enrich run #7）：120 条新评只成功 48 条，72 条被放弃；而同一份日志里
 * 熔断打开后仍有 4 次「已切换到备用渠道 sensenova-6.8-flash（熔断）」并成功。
 * 即**备选渠道明明还能用，整段却已经收手**——这是计数器口径错配，不是配额不够。
 *
 * 独立计数后：某渠道熔断只跳过它自己，其余渠道继续服务；
 * 只有**全部**渠道都熔断才让整段中止。
 *
 * 聚合视图（total / count429 / window）只为兼容 RateLimitOpenError 与日志，
 * 它们是各渠道之和，不代表任何一个渠道的真实窗口。
 */
function createChannelGuards(channels, options) {
  const guards = new Map();
  for (const channel of (Array.isArray(channels) ? channels : [])) {
    if (!channel || !channel.name || guards.has(channel.name)) continue;
    guards.set(channel.name, createRateLimitGuard(options));
  }
  if (guards.size === 0) return null;

  const list = () => [...guards.values()];
  return {
    size: guards.size,
    get(name) { return guards.get(name) || null; },
    names() { return [...guards.keys()]; },
    /** 全部渠道都已熔断——只有这时才该让整段中止。 */
    allOpen() { return list().every(g => g.open); },
    anyOpen() { return list().some(g => g.open); },
    openNames() { return [...guards.entries()].filter(([, g]) => g.open).map(([n]) => n); },
    // === 以下为聚合视图，仅供错误信息与日志 ===
    get total() { return list().reduce((sum, g) => sum + g.total, 0); },
    get window() { return list().flatMap(g => g.window); },
    count429() { return list().reduce((sum, g) => sum + g.count429(), 0); },
    summary() {
      return [...guards.entries()]
        .map(([name, g]) => `${name} ${g.count429()}/${g.window.length}${g.open ? '(熔断)' : ''}`)
        .join('，');
    },
  };
}

function parseEndpoint(baseUrl) {
  if (!baseUrl) return { host: DEFAULT_HOST, path: DEFAULT_PATH };
  const url = new URL(baseUrl);
  // 只给到版本段（如 https://api.example.com/v1）时，pathname 就是 `/v1`，
  // 直接拿去 POST 必然 404 —— 因为 OpenAI 兼容端点的完整路径是 `/v1/chat/completions`。
  // 所以这里补全末段；已经写全的（`/v1/chat/completions`）保持原样，不重复追加。
  const path = url.pathname + url.search;
  if (/\/chat\/completions\/?$/.test(url.pathname)) {
    return { host: url.host, path };
  }
  return { host: url.host, path: `${path.replace(/\/+$/, '')}/chat/completions` };
}

function httpsPost(host, path, data, apiKey, timeout) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(data);
    const req = https.request({
      hostname: host,
      path: path,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'Content-Length': Buffer.byteLength(body),
      },
      timeout: timeout || DEFAULT_TIMEOUT_MS,
    }, res => {
      let respBody = '';
      let receivedBytes = 0;
      res.setEncoding('utf8');
      res.on('data', chunk => {
        receivedBytes += Buffer.byteLength(chunk, 'utf8');
        if (receivedBytes > MAX_RESPONSE_BYTES) {
          res.destroy(new Error('LLM response too large'));
          return;
        }
        respBody += chunk;
      });
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(respBody);
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${respBody.substring(0, 100)}`));
        }
      });
      res.on('error', reject);
    });
    req.on('timeout', () => { req.destroy(); reject(new Error('LLM timeout')); });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

/**
 * 单次对话调用。
 * options: { apiKey, baseUrl?, model?, temperature?, maxTokens?, timeoutMs?, fetchImpl? }
 * fetchImpl 用于测试注入：签名为 (messages, options) => Promise<string>，直接返回 content。
 */
async function callChat(messages, options) {
  const opts = options || {};
  if (!opts.apiKey) throw new Error('apiKey required');
  const effective = {
    ...opts,
    model: opts.model || DEFAULT_MODEL,
    temperature: Number.isFinite(opts.temperature) ? opts.temperature : 0.7,
    maxTokens: opts.maxTokens || 2000,
  };
  if (typeof effective.fetchImpl === 'function') return effective.fetchImpl(messages, effective);
  const endpoint = parseEndpoint(effective.baseUrl);
  const data = {
    model: effective.model,
    messages,
    temperature: effective.temperature,
    max_tokens: effective.maxTokens,
  };
  const raw = await httpsPost(endpoint.host, endpoint.path, data, effective.apiKey, effective.timeoutMs || DEFAULT_TIMEOUT_MS);
  const parsed = JSON.parse(raw);
  const content = parsed && parsed.choices && parsed.choices[0] && parsed.choices[0].message && parsed.choices[0].message.content;
  if (typeof content !== 'string') throw new Error('LLM response missing content');
  return content;
}

/**
 * 带 429 重试的 callChat；主渠道最终失败后沿渠道链逐个尝试。
 * fallback: { apiKey, baseUrl?, model? }（通常 = SenseNova 兜底）。
 *
 * options 额外支持：
 * - retryDelays: 退避数组，默认 [8000, 16000]
 * - guard: createRateLimitGuard() 的实例（**旧语义**，只管链首）。
 * - guards: createChannelGuards() 的实例（**新语义**，每个渠道一个独立计数器）。
 *
 * 熔断的语义边界（重要）：熔断只针对**单个渠道**。每家供应商/每个模型资源池的配额
 * 独立，换到下一个渠道时不能沿用上一个渠道的计数，否则「主渠道限流」会退化成
 * 「全渠道放弃」——明明备选还有额度却整段收手。
 *
 * 为什么要有 guards：实测 SenseNova 的限流按**模型资源池**算（deepseek-flash 报
 * rpm exhausted 时 6.8/6.9 照常可用），但旧实现整个阶段共用一个 guard，主渠道与
 * 备选的 429 混在同一个窗口里，累计到阈值就把整段中止。2026-12-21 enrich run #7
 * 实证：120 条只成功 48 条、72 条被放弃，而同一份日志里熔断打开后仍有 4 次
 * 「已切换到备用渠道 sensenova-6.8-flash（熔断）」并**成功**——计数器口径错配，
 * 不是配额不够。
 *
 * 两条路径并存：传 guards 走渠道级；只传 guard 时保持旧行为（链首单 guard），
 * 既有调用方与测试不受影响。
 */
async function callChatWithRetry(messages, options, label) {
  const opts = options || {};
  const delays = Array.isArray(opts.retryDelays) ? opts.retryDelays : [8000, 16000];
  const guard = opts.guard || null;
  const guards = opts.guards || null;
  const chain = Array.isArray(opts.channels) && opts.channels.length
    ? opts.channels
    : [opts].concat(opts.fallback ? [opts.fallback] : []);
  const hasFallback = chain.length > 1;

  /**
   * 某个渠道自己的熔断器。
   * guards 路径按渠道名取；旧路径只有链首有 guard，备选渠道不设防
   * （备选本就是「主渠道不行时的兜底」，给它挂主渠道的计数会连坐）。
   */
  const guardFor = (channel, index) => {
    if (guards) return (channel && channel.name && guards.get(channel.name)) || null;
    return index === 0 ? guard : null;
  };

  /** 全链是否都已熔断——只有这时才该让整段中止。 */
  const allOpen = () => {
    if (guards) {
      const tracked = chain.filter(c => c && c.name && guards.get(c.name));
      return tracked.length > 0 && guards.allOpen();
    }
    return Boolean(guard && guard.open);
  };

  const openError = () => new RateLimitOpenError(guards || guard);

  /**
   * 沿渠道链逐个尝试，直到某个渠道成功。
   * 备选渠道只试一次（不重试）：它们是兜底，各自重试只会把请求量翻倍、加剧限流。
   */
  async function tryChannelChain(primaryError, labelSuffix) {
    const errors = [];
    if (primaryError) errors.push(String(primaryError.message || primaryError));
    let skippedByGuard = 0;
    let attempted = 0;

    for (let i = 0; i < chain.length; i++) {
      const channel = chain[i];
      if (i === 0 && primaryError) {
        // 链首就是当前主渠道，已经在重试循环里试过了，不重复发请求。
        continue;
      }
      if (!channel || !channel.apiKey) continue;
      const channelGuard = guardFor(channel, i);
      if (channelGuard && channelGuard.open) {
        // 该渠道自己已熔断：跳过它，但**别的渠道还能用**，不能因此整段放弃。
        errors.push(`${channel.name || 'fallback'}: 熔断跳过`);
        skippedByGuard += 1;
        continue;
      }
      attempted += 1;
      try {
        const r = await callChat(messages, {
          ...opts, ...channel, channels: undefined, fallback: undefined, guard: undefined, guards: undefined,
        });
        if (channelGuard) channelGuard.recordSuccess();
        if (typeof console !== 'undefined' && label) {
          console.error(`[llm] ${label} 已切换到备用渠道 ${channel.name || 'fallback'}${labelSuffix || ''}`);
        }
        return r;
      } catch (error) {
        // 老式 fallback 对象可能没有 name，标成 fallback 而不是 undefined。
        if (channelGuard && isRateLimitError(error)) channelGuard.recordRateLimit();
        errors.push(`${channel.name || 'fallback'}: ${error.message}`);
      }
    }
    // 一个都没试就全被熔断挡掉：这是「整段该收手」的信号，必须抛哨兵错误，
    // 否则调用方会把它当成条目自身失败（failed）而不是限流中止（aborted）。
    if (attempted === 0 && skippedByGuard > 0) throw openError();
    throw new Error(errors.join(' | ') || 'no channel available');
  }

  // 入口先看熔断。
  // 渠道级：全链都熔断才整段收手；只有链首熔断就直奔备选（备选还有额度）。
  // 旧语义：链首熔断即视为整段熔断（备选渠道没有自己的计数器）。
  const primaryGuard = guardFor(chain[0], 0);
  if (guards) {
    if (allOpen()) throw openError();
    if (primaryGuard && primaryGuard.open) return tryChannelChain(openError(), '（熔断）');
  } else if (primaryGuard && primaryGuard.open) {
    if (hasFallback) return tryChannelChain(openError(), '（熔断）');
    throw openError();
  }

  // 链首配置必须显式取 chain[0]，不能直接用 opts：
  // 只传 channels 不传顶层 model 时，opts.model 是 undefined，callChat 会回落到
  // DEFAULT_MODEL——主渠道就会打到默认模型而不是链首模型。生产路径靠 resolveOptions
  // 恰好把 primary.model 填进顶层才没暴露，但那是巧合，不是契约。
  const primaryOptions = {
    ...opts, ...chain[0], channels: undefined, fallback: undefined, guard: undefined, guards: undefined,
  };

  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const result = await callChat(messages, primaryOptions);
      if (primaryGuard) primaryGuard.recordSuccess();
      return result;
    } catch (error) {
      const rateLimited = isRateLimitError(error);

      if (rateLimited && primaryGuard) {
        primaryGuard.recordRateLimit();
        // 熔断刚被这一条触发：不要睡。有 fallback 就切过去，两者都没有才冒泡。
        if (primaryGuard.open) {
          if (hasFallback) return tryChannelChain(error);
          throw openError();
        }
      }

      if (!rateLimited || attempt === delays.length) {
        if (hasFallback) return tryChannelChain(error);
        throw error;
      }
      const delay = delays[attempt];
      if (typeof console !== 'undefined') console.error(`[llm] ${label || 'call'} rate limited; retrying in ${delay / 1000}s`);
      await new Promise(resolve => setTimeout(resolve, delay));
      // sleep 期间别的 worker 可能已把链首熔断打开：别再打链首，让位给备选。
      // 渠道级路径下要区分「链首熔断」与「全链熔断」——后者才该整段收手。
      if (primaryGuard && primaryGuard.open) {
        if (guards && !allOpen()) return tryChannelChain(error, '（熔断）');
        if (!guards && hasFallback) return tryChannelChain(error, '（熔断）');
        throw openError();
      }
    }
  }
  return '';
}

/**
 * 从环境解析模型配置，构建**有序渠道链**。
 *
 * 为什么是链而不是「主 + fallback」两个槽：真实可用的小模型端点可能有多个
 * （SenseNova / 自定义端点如 LongCat），任一家限流或欠费都不该让整轮停摆。
 *
 * 渠道顺序 = 配了就用的优先，SenseNova 垫底（免费、额度小但一直可用）。
 * 每家的配额独立，所以熔断只管当前渠道，换渠道时不携带 guard。
 *
 * 渠道字段：{ name, apiKey, baseUrl, model }
 * 自定义端点的 baseUrl 整串由 FINHOT_LLM_BASE_URL 指定，不要在代码里猜。
 *
 * SenseNova 侧会把**每个模型注册成独立渠道**（name = `sensenova` / `sensenova:<模型>`），
 * 因为实测限流是按模型资源池算的：deepseek-flash 报 rpm exhausted 时 6.8/6.9 照常可用。
 * 注意它们共用同一把 key 和同一个账号——账号级配额打满时换模型救不了，
 * 那种情况只能靠熔断早停，别指望备选模型兜底。
 */
function resolveLLMConfig(env) {
  const e = env || process.env;
  const channels = [];

  const push = (name, apiKey, baseUrl, model) => {
    if (apiKey) {
      channels.push({
        name,
        apiKey,
        baseUrl: baseUrl || '',
        // 按渠道回落默认模型，绝不跨渠道复用上一个渠道的模型名。
        model: model || CHANNEL_DEFAULT_MODELS[name] || DEFAULT_MODEL,
      });
    }
  };

  // 自定义通用端点（保留旧语义，作为显式指定的首选渠道）
  push('custom', e.FINHOT_LLM_API_KEY, e.FINHOT_LLM_BASE_URL, e.FINHOT_LLM_MODEL);

  // SenseNova：主模型可用 FINHOT_LLM_SENSENOVA_MODEL 覆盖，其后挂备选模型链。
  const sensenovaKey = e.DEEPSEEK_API_KEY;
  if (sensenovaKey) {
    const primaryModel = String(e.FINHOT_LLM_SENSENOVA_MODEL || '').trim() || DEFAULT_MODEL;
    push('sensenova', sensenovaKey, '', primaryModel);

    const rawFallbacks = e.FINHOT_LLM_SENSENOVA_FALLBACK_MODELS;
    const fallbackModels = rawFallbacks === undefined
      ? SENSENOVA_FALLBACK_MODELS
      : String(rawFallbacks).split(/[,\s]+/).map(m => m.trim()).filter(Boolean);
    const seen = new Set([primaryModel]);
    for (const model of fallbackModels) {
      // 主模型已经用掉的名字不再重复注册，否则失败时会自己兜底自己。
      if (seen.has(model)) continue;
      seen.add(model);
      push(`sensenova:${model}`, sensenovaKey, '', model);
    }
  }

  if (channels.length === 0) {
    return { channels: [], primary: undefined, fallback: undefined, configured: false };
  }

  // primary = 链首；fallback = 链中第二个（保留旧字段名，向后兼容既有调用方与测试）
  const [primary] = channels;
  return {
    channels,
    primary,
    fallback: channels.length > 1 ? channels[1] : undefined,
    configured: true,
  };
}

/**
 * 从模型输出里安全提取 JSON：去 markdown 围栏、截取首个 { 到最后一个 }、
 * 解析失败时尝试补全未闭合的括号。失败返回 fallback。
 */
function extractJSON(raw, fallback) {
  if (typeof raw !== 'string') return fallback;
  let jsonStr = raw.replace(/```json\s*\n?/g, '').replace(/\n?\s*```/g, '').trim();
  const firstBrace = jsonStr.indexOf('{');
  const lastBrace = jsonStr.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    jsonStr = jsonStr.substring(firstBrace, lastBrace + 1);
  }
  try {
    return JSON.parse(jsonStr);
  } catch (e) {
    let repaired = jsonStr;
    let openBraces = 0, openBrackets = 0;
    for (const ch of repaired) {
      if (ch === '{') openBraces++;
      else if (ch === '}') openBraces--;
      else if (ch === '[') openBrackets++;
      else if (ch === ']') openBrackets--;
    }
    while (openBrackets > 0) { repaired += ']'; openBrackets--; }
    while (openBraces > 0) { repaired += '}'; openBraces--; }
    try {
      return JSON.parse(repaired);
    } catch {
      return fallback;
    }
  }
}

/** 将 0-100 的模型输出收敛为合法整数分数；非法输出返回 null（由调用方回退）。 */
function coerceScore(value) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return null;
  return Math.max(0, Math.min(100, n));
}

/**
 * 简单并发池：tasks 是返回 Promise 的函数数组，limit 为并发上限。单个任务失败不中断其他任务。
 */
async function runPool(tasks, limit) {
  const results = new Array(tasks.length);
  let cursor = 0;
  async function worker() {
    while (cursor < tasks.length) {
      const index = cursor++;
      try {
        results[index] = { ok: true, value: await tasks[index]() };
      } catch (error) {
        results[index] = { ok: false, error };
      }
    }
  }
  const workers = [];
  for (let i = 0; i < Math.min(limit, tasks.length); i++) workers.push(worker());
  await Promise.all(workers);
  return results;
}

/**
 * 请求派发错峰器：返回 waitSlot()，保证相邻两次取号至少间隔 staggerMs。
 *
 * 为什么需要：SenseNova 的限流按瞬时 RPS 算，6 路齐发实测 1/6 直接 429
 * （8 路 3/8），派发错开 300ms 后 6 路全通过。并发上限管「同时在途多少」，
 * 错峰管「同一秒发出去几个」，两者不是一回事。
 *
 * 为什么必须由调用方在任务内部取号，而不是塞进 runPool：
 * 熔断/超时后剩下的任务本来什么都不做，若排队发生在任务之外，
 * 120 条 × 300ms 就是白等 36 秒（实测 29.7s）。放在任务里，
 * 先判「这条还要不要发」再排队，跳过的条目零成本。
 *
 * staggerMs <= 0 时 waitSlot() 是空操作。
 */
function createDispatcher(staggerMs) {
  const ms = Number.isFinite(staggerMs) && staggerMs > 0 ? staggerMs : 0;
  let nextAt = 0;
  return async function waitSlot() {
    if (ms <= 0) return;
    // 先同步占住号再 await，避免多个 worker 抢到同一个时刻。
    const now = Date.now();
    const wait = Math.max(0, nextAt - now);
    nextAt = Math.max(nextAt, now) + ms;
    if (wait > 0) await new Promise(resolve => setTimeout(resolve, wait));
  };
}

/**
 * 解析 **AI 分析**专用的渠道链。
 *
 * 为什么不直接复用 resolveLLMConfig：两条路径的最优渠道不同。
 * 评分要「240 次小请求不触限流」，最怕 RPM/TPM；AI 分析只要 2 个大请求，
 * 最怕超时和空 content。2026-12-21 run #8 实测 SenseNova 三个模型资源池同时 429
 * （评分覆盖率掉到 48/104），而同一时刻 LongCat 12s 就返回合法 JSON——
 * 评分该用的渠道和分析该用的渠道可以完全不同。
 *
 * 因此给 AI 分析一组独立变量，配了就插到链首，不影响评分路径的渠道顺序：
 *   FINHOT_LLM_ANALYSIS_API_KEY / _BASE_URL / _MODEL
 * 未配时链退化为 resolveLLMConfig 的结果，行为与引入本函数前完全一致。
 *
 * ⚠️ 专用渠道必须给 BASE_URL：缺了 parseEndpoint 会兜底成 SenseNova 主机，
 * 却带着外部模型名发过去——与 StepFun「key 存在但 baseUrl 为空」是同一个坑。
 * 这里直接跳过并告警，而不是静默发一个必然失败的请求。
 */
function resolveAnalysisChannels(env) {
  const e = env || process.env;
  const channels = [];
  const key = String(e.FINHOT_LLM_ANALYSIS_API_KEY || '').trim();
  if (key) {
    const baseUrl = String(e.FINHOT_LLM_ANALYSIS_BASE_URL || '').trim();
    if (!baseUrl) {
      if (typeof console !== 'undefined') {
        console.error('[llm] FINHOT_LLM_ANALYSIS_API_KEY 已配置但缺 FINHOT_LLM_ANALYSIS_BASE_URL，'
          + '已跳过该渠道（缺 baseUrl 会打到 SenseNova 却带外部模型名，必然失败）');
      }
    } else {
      channels.push({
        name: 'analysis',
        apiKey: key,
        baseUrl,
        model: String(e.FINHOT_LLM_ANALYSIS_MODEL || '').trim() || DEFAULT_MODEL,
      });
    }
  }
  for (const c of resolveLLMConfig(e).channels || []) {
    if (c && c.apiKey) channels.push(c);
  }
  return channels;
}

module.exports = {
  DEFAULT_MODEL,
  SENSENOVA_FALLBACK_MODELS,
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
};
