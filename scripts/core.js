'use strict';

const VALID_CATEGORIES = new Set(['regulatory', 'products', 'industry', 'research', 'insights']);
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024;
const MAX_REDIRECTS = 5;

function isSafeHttpUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * 归一化发布时间为 ISO 字符串。
 *
 * 为什么要显式处理时区：很多国内源的发布时间是**不带时区的北京时间串**
 * （如慧保天下的 `2026-10-21 19:56`、正文页meta 里的 `2026-10-21 19:56`）。
 * `new Date('2026-10-21 19:56')` 的解析结果**依赖运行时 TZ**：
 *   - TZ=Asia/Shanghai（本机）→ 11:56Z ✅ 正确
 *   - TZ=UTC（GitHub Actions runner）→ 19:56Z❌ 快了 8 小时
 * CI 与本机结果不一致 → 同一条新闻在两次采集里时间戳差 8 小时 → 排序错乱、
 * 相对时间显示错误（甚至出现「未来时间」被前端渲染成空）。
 *
 * 规则：
 *   - 带时区标识（Z / ±HH:MM）的串按标准解析，不干预；
 *   - 形如 `YYYY-MM-DD HH:mm(:ss)` 或 `YYYY-MM-DDTHH:mm(:ss)` 的**无时区**串，
 *     显式按 Asia/Shanghai (+08:00) 解释；
 *   - 其他格式（如 RFC822 的 RSS pubDate）走标准解析。
 */
const CN_TZ_OFFSET = '+08:00';
const CN_TZ_OFFSET_MS = 8 * 3600000;

/**
 * 取「北京墙上时钟」的各字段。
 *
 * 与 `normalizePublishedAt` 配对使用：后者把北京时间串解析成**绝对时刻**（UTC ISO），
 * 前者把绝对时刻还原成**北京墙上时钟**（用户看到的钟面时间）。
 *
 * 为什么需要它：排序与展示的语义是「北京时间」，不是「UTC」。
 * 绝对时刻参与排序是对的，但拿去显示钟面时间时必须换算回北京时区，
 * 否则处在非 UTC+8 的浏览器上会看到差 8 小时的钟面。
 *
 * @param {string|Date} value ISO 串或 Date
 * @returns {{year:number,month:number,day:number,hour:number,minute:number,weekday:number}|null}
 */
function beijingWallClock(value) {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  // 整体平移 8 小时后，UTC 字段即等于北京墙上时钟字段
  const shifted = new Date(date.getTime() + CN_TZ_OFFSET_MS);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
    hour: shifted.getUTCHours(),
    minute: shifted.getUTCMinutes(),
    weekday: shifted.getUTCDay(),
  };
}

/**
 * 判断时间戳是否落在「未来」。
 *
 * 用途：新闻的发布时间不可能晚于当前时刻。若某个条目的 publishedAt 在未来，
 * 说明它被错误地加了偏移（历史上 CI 把北京时间串当 UTC 存，多了 8 小时），
 * 这类条目会因"时间最大"而霸占列表首位 —— 必须识别出来。
 *
 * 容差 2 小时：允许源站与本地存在小幅时钟漂移，也允许定时发布的稿件。
 *
 * @param {string|Date} value
 * @param {number} [nowMs] 参考时刻（便于测试）
 * @param {number} [toleranceMs] 容差
 * @returns {boolean}
 */
function isFutureTimestamp(value, nowMs, toleranceMs) {
  if (!value) return false;
  const date = value instanceof Date ? value : new Date(value);
  const timestamp = date.getTime();
  if (Number.isNaN(timestamp)) return false;
  const now = Number.isFinite(nowMs) ? nowMs : Date.now();
  const tolerance = Number.isFinite(toleranceMs) ? toleranceMs : 2 * 3600000;
  return timestamp > now + tolerance;
}

function normalizePublishedAt(value) {
  if (!value) return null;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    // 无时区的本地时间串：显式按北京时间解释，不受运行时 TZ 影响
    const naive = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?$/);
    if (naive) {
      const [, y, mo, d, h, mi, s] = naive;
      const withOffset = `${y}-${mo}-${d}T${h}:${mi}:${s || '00'}${CN_TZ_OFFSET}`;
      const parsed = new Date(withOffset);
      if (!Number.isNaN(parsed.getTime())) return parsed.toISOString();
    }
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

function containsCorruptedText(value) {
  if (typeof value !== 'string') return false;
  return value.includes('\uFFFD') || /�{1,}|���/.test(value);
}

function normalizeTitle(value) {
  if (typeof value !== 'string') return '';
  return Array.from(value.normalize('NFKC').toLowerCase())
    .filter(char => /[\p{L}\p{N}]/u.test(char))
    .join('');
}

/**
 * 无序对键：用于"预计算的模型 pairwise 判定表"（events-llm.js → clusterEvents）。
 * 与顺序无关，与 eventSimilarity 使用同一套 normalizeTitle，保证判定表能命中。
 */
function eventPairKey(titleA, titleB) {
  const parts = [normalizeTitle(titleA || ''), normalizeTitle(titleB || '')].sort();
  return `${parts[0]}||${parts[1]}`;
}

function titleBigrams(value) {
  const normalized = normalizeTitle(value);
  const counts = new Map();
  for (let index = 0; index < normalized.length - 1; index += 1) {
    const token = normalized.slice(index, index + 2);
    counts.set(token, (counts.get(token) || 0) + 1);
  }
  return { normalized, counts };
}

function numericSignature(value) {
  return String(value || '')
    .normalize('NFKC')
    .match(/\d+(?:\.\d+)?%?/g) || [];
}

function hasDirectionalConflict(left, right) {
  const pairs = [
    [['上涨', '上升', '增长', '增加', '走高', '新高'], ['下跌', '下降', '减少', '走低', '新低']],
    [['盈利', '扭亏', '增盈'], ['亏损', '转亏', '减盈']],
    [['放宽', '上调', '加息'], ['收紧', '下调', '降息']],
  ];
  return pairs.some(([positive, negative]) => (
    positive.some(word => left.includes(word)) && negative.some(word => right.includes(word))
  ) || (
    negative.some(word => left.includes(word)) && positive.some(word => right.includes(word))
  ));
}

function bigramSimilarity(left, right) {
  const a = titleBigrams(left);
  const b = titleBigrams(right);
  if (!a.normalized || !b.normalized) return 0;
  if (a.normalized === b.normalized) return 1;
  if (a.normalized.length < 8 || b.normalized.length < 8) return 0;

  let overlap = 0;
  for (const [token, count] of a.counts) {
    overlap += Math.min(count, b.counts.get(token) || 0);
  }
  const total = [...a.counts.values()].reduce((sum, count) => sum + count, 0)
    + [...b.counts.values()].reduce((sum, count) => sum + count, 0);
  return total > 0 ? (2 * overlap) / total : 0;
}

function editSimilarity(left, right) {
  const a = normalizeTitle(left);
  const b = normalizeTitle(right);
  if (!a || !b) return 0;
  if (a === b) return 1;
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let row = 1; row <= a.length; row += 1) {
    const current = [row];
    for (let column = 1; column <= b.length; column += 1) {
      const substitution = previous[column - 1] + (a[row - 1] === b[column - 1] ? 0 : 1);
      current[column] = Math.min(previous[column] + 1, current[column - 1] + 1, substitution);
    }
    previous = current;
  }
  return 1 - previous[b.length] / Math.max(a.length, b.length);
}

function titleSimilarity(left, right) {
  return Math.max(bigramSimilarity(left, right), editSimilarity(left, right));
}

// === 事件匹配原语（shared by analysis.js / history.js） ===
// 背景：旧实现用 `交集 / min(|A|,|B|)`（包含度）当相似度，短标题被长标题包含即接近 1.0；
// 又用「共同主题词 >= 2 就强制 0.60」当提权，而同一栏目的任意两篇稿件几乎必然共享
// 保险/监管这类粗主题，于是不同日期、不同事件的稿件被并成同一个事件。
// 现在改为：真正的 Jaccard + 严格锚点（必须共享具体主体，而不只是粗主题）+ 时间窗。

/** 同一事件允许的最大时间跨度（小时）。跨越它的两条资讯不可能是"同一次发生"。 */
const EVENT_WINDOW_HOURS = 72;

/** 主体词表：监管机构、金融机构、险企、海外市场与主要指数。用于事件主体的严格锚定。 */
const EVENT_SUBJECTS = [
  // 监管与自律组织
  '中国人民银行', '央行', '证监会', '金监总局', '金融监管总局', '银保监', '外管局', '发改委', '财政部',
  '深交所', '上交所', '北交所', '港交所', '基金业协会', '保险业协会', '交易商协会', '金融监管',
  // 险企
  '中国平安', '平安人寿', '中国人寿', '国寿', '中国太保', '太保', '中国人保', '人保', '新华保险',
  '泰康', '太平人寿', '友邦', '中意人寿', '中英人寿', '中邮人寿', '陆家嘴国泰', '复星保德信',
  '华泰人寿', '大家保险', '阳光保险', '中华联合', '大地保险', '众安', '弘康', '信泰', '复星联合',
  // 证券与银行
  '中信证券', '中金公司', '华泰证券', '天风证券', '招商银行', '兰州银行', '工商银行', '建设银行',
  '农业银行', '中国银行', '泸州老窖', '高测股份', '欣旺达', '万邦医药', '近岸蛋白',
  // 海外央行与市场
  '美联储', '欧洲央行', '欧央行', '日本央行', '英格兰银行',
  '以色列', '瑞典', '西班牙', '沙特', '德国', '法国', '英国', '美国', '俄罗斯', '印度', '韩国', '日本',
  // 市场与指数
  'A股', '港股', '美股', '恒指', '恒生科技指数', '沪深300', '中证500', '中证1000',
  '纳斯达克', '标普500', '道琼斯', '北向资金', '南向资金',
];

/** 主题词：只作为辅助信号，不再单独提权（旧实现就是在这里出的事）。 */
const EVENT_TOPIC_MARKERS = [
  '保险', '私募', '基金', '证券', '银行', '央行', '利率', '降息', '降准', '加息', '债券', 'ETF',
  '监管', '处罚', '政策', '房地产', '人工智能', '养老', '量化', '汇率', 'A股', '港股', '美股',
];

/**
 * 日频行情播报：同一模板每天刷新，只有数字不同。
 * 它们是错误聚类的最大来源（"截至收盘…上涨0.02%"这类），直接不参与事件归组。
 */
const MARKET_TICK_PATTERNS = [
  /截至收盘/, /午间休盘/, /盘前/, /尾盘/, /盘中/, /开盘涨跌/, /涨跌幅/,
  /连板股追踪/, /龙虎榜丨/, /两市双双/, /沪深两市/, /题材股/, /个股涨停/, /指数上涨/, /指数下跌/, /指数收/,
];

/** 时间性盘点与汇总：本身就是多事件打包，没有单一焦点。 */
const ROUNDUP_PATTERNS = [
  /晚间公告/, /早报/, /周报/, /日报/, /一周回顾/, /一周要闻/, /要闻回顾/, /今日看点/, /每日盘点/,
];

function matchesAny(patterns, value) {
  const text = typeof value === 'string' ? value : '';
  if (!text) return false;
  return patterns.some(pattern => pattern.test(text));
}

function isMarketTickTitle(value) {
  return matchesAny(MARKET_TICK_PATTERNS, value);
}

function isRoundupTitle(value) {
  return matchesAny(ROUNDUP_PATTERNS, value);
}

/** 非事件类标题：行情播报 + 时间性盘点。用于事件聚类排除。 */
function isNonEventTitle(value) {
  return isMarketTickTitle(value) || isRoundupTitle(value);
}

/** 标题的 bigram 集合（保留数字，因为数字是事件身份的一部分）。 */
function bigramTokenSet(value) {
  const normalized = normalizeTitle(value);
  const tokens = new Set();
  for (let index = 0; index < normalized.length - 1; index += 1) tokens.add(normalized.slice(index, index + 2));
  return tokens;
}

/** 真正的 Jaccard：交集 / 并集。不会因为一方较短就虚高。 */
function jaccardSimilarity(left, right) {
  const a = left instanceof Set ? left : bigramTokenSet(left);
  const b = right instanceof Set ? right : bigramTokenSet(right);
  if (!a.size || !b.size) return 0;
  let intersection = 0;
  a.forEach(token => { if (b.has(token)) intersection += 1; });
  if (intersection === 0) return 0;
  return intersection / (a.size + b.size - intersection);
}

/** 提取标题主体：优先命中词表（取最长匹配），否则取动作词/标点之前的首个短语。 */
function primarySubject(value) {
  const title = typeof value === 'string' ? value.trim() : '';
  if (!title) return '';
  const matched = EVENT_SUBJECTS.filter(subject => title.includes(subject)).sort((a, b) => b.length - a.length);
  if (matched.length > 0) return matched[0];
  // 回退：主体通常出现在标题最前面，止于首个标点、动作词或时间标记
  const head = title.split(/[：:，,。；;、（）()\[\]【】|｜/\\-]/)[0] || '';
  const cut = head.split(/(发布|宣布|推出|获批|核准|增资|减持|回购|净利|营收|业绩|上半年|下半年|一季度|前三季度|全年|盘中|涨停|跌停)/)[0] || '';
  const candidate = cut.replace(/[0-9０-９%％.,，、]+$/g, '').trim();
  return candidate.length >= 2 && candidate.length <= 12 ? candidate : '';
}

/** 两条标题共享的主题词数量。 */
function sharedTopicCount(left, right) {
  const a = String(left || '');
  const b = String(right || '');
  return EVENT_TOPIC_MARKERS.filter(marker => a.includes(marker) && b.includes(marker)).length;
}

/**
 * 事件相似度（0–1）。
 * 1) 共享具体主体 + 至少一个共同主题 → 视为同一主体的持续报道，提到锚点下限；
 * 2) 否则用 Jaccard，并要求达到调用方给定的门槛才算同一事件。
 */
const ANCHOR_FLOOR = 0.62;

// === 相似度特征记忆化 ===
// reconcileEvents 的输入是「活跃条目 + 800 条历史」≈ 1000 条标题，窗口内要比较
// 约 40 万对。旧实现每对都重算一遍 bigram 集合（normalizeTitle + 建 Set）、
// 主体（对 76 个词做 includes + sort）和主题词，10.7s 里有 9.9s 花在这上面。
//
// 特征只依赖标题字符串本身，所以按标题缓存是**纯缓存**、不改变任何结果。
// 实测（真实 data.js + history.json，908 条标题，395 843 对）：
//   10 692 ms → 810 ms（13.2x），≥0.5 命中数 963 → 963，逐对结果完全一致。
//
// 缓存有上限：标题数量随历史增长，进程长跑时不能无限占内存。
const SIMILARITY_CACHE_LIMIT = 20000;
const similarityFeatureCache = new Map();

function similarityFeatures(title) {
  // 直接用原值做键（Map 支持任意键）：不能把非字符串都归到 '' 这个键上，
  // 否则 `eventSimilarity(123, x)` 与 `eventSimilarity(null, x)` 会共用同一份特征，
  // 而两者的主题词集合其实不同（`String(123 || '')` 是 '123'）。
  const cached = similarityFeatureCache.get(title);
  if (cached) return cached;
  const text = String(title || '');
  const features = {
    tokens: bigramTokenSet(title),
    subject: primarySubject(title),
    topics: EVENT_TOPIC_MARKERS.filter(marker => text.includes(marker)),
  };
  if (similarityFeatureCache.size >= SIMILARITY_CACHE_LIMIT) similarityFeatureCache.clear();
  similarityFeatureCache.set(title, features);
  return features;
}

function eventSimilarity(left, right) {
  const a = similarityFeatures(left);
  const b = similarityFeatures(right);
  const jaccard = jaccardSimilarity(a.tokens, b.tokens);
  if (a.subject && a.subject === b.subject) {
    // 主题词交集大小：两边都命中的 marker 数，与 sharedTopicCount 等价。
    let shared = 0;
    for (const marker of a.topics) if (b.topics.includes(marker)) shared += 1;
    if (shared >= 1) return Math.max(jaccard, ANCHOR_FLOOR);
  }
  return jaccard;
}

/** 两条时间戳的小时间隔；任一方缺失或非法时返回 null。 */
function hoursBetween(leftIso, rightIso) {
  if (!leftIso || !rightIso) return null;
  const left = new Date(leftIso).getTime();
  const right = new Date(rightIso).getTime();
  if (!Number.isFinite(left) || !Number.isFinite(right)) return null;
  return Math.abs(left - right) / 3600000;
}

/** 是否落在同一事件允许的时间窗内。任一方时间缺失时不阻断（交由相似度把关）。 */
function withinEventWindow(leftIso, rightIso, hours) {
  const gap = hoursBetween(leftIso, rightIso);
  if (gap === null) return true;
  const limit = Number.isFinite(hours) && hours > 0 ? hours : EVENT_WINDOW_HOURS;
  return gap <= limit;
}

/** 事件身份里带上的日期桶，避免"同标题不同日期"撞成同一个 eventId。 */
function eventDateBucket(iso) {
  if (!iso) return 'unknown';
  const timestamp = new Date(iso).getTime();
  if (!Number.isFinite(timestamp)) return 'unknown';
  return new Date(timestamp).toISOString().slice(0, 10);
}

function dedupTitleSignature(value) {
  return normalizeTitle(value)
    .replaceAll('年度', '年')
    .replaceAll('的', '');
}

function titlesLikelyDuplicate(left, right) {
  const a = normalizeTitle(left);
  const b = normalizeTitle(right);
  if (a.length < 8 || b.length < 8) return false;
  if (a === b) return true;

  const lengthRatio = Math.min(a.length, b.length) / Math.max(a.length, b.length);
  if (lengthRatio < 0.88) return false;
  if (numericSignature(left).join('|') !== numericSignature(right).join('|')) return false;
  if (hasDirectionalConflict(a, b)) return false;
  if (dedupTitleSignature(left) === dedupTitleSignature(right)) return true;
  return editSimilarity(left, right) >= 0.94 && bigramSimilarity(left, right) >= 0.86;
}

function itemPreferenceScore(item) {
  const tierRank = { S0: 4, S1: 3, S2: 2, S3: 1 };
  const evidenceRank = {
    official_notice: 4,
    structured_data: 3,
    financial_media: 2,
    news_flash: 1,
  };
  const tier = item && (item.sourceTier || item.tier);
  const summaryLength = String(item && item.summary || '').trim().length;
  const score = Number(item && item.score) || 0;
  return (tierRank[tier] || 0) * 100000
    + (evidenceRank[item && item.evidenceType] || 0) * 10000
    + score * 100
    + Math.min(summaryLength, 500);
}

function preferredDuplicate(left, right) {
  const scoreDifference = itemPreferenceScore(right) - itemPreferenceScore(left);
  if (scoreDifference !== 0) return scoreDifference > 0 ? right : left;
  return publishedTime(right) > publishedTime(left) ? right : left;
}

function deduplicateSimilarTitles(items) {
  const result = [];
  for (const item of Array.isArray(items) ? items : []) {
    const duplicateIndex = result.findIndex(existing => titlesLikelyDuplicate(existing.title, item && item.title));
    if (duplicateIndex === -1) {
      result.push(item);
      continue;
    }
    result[duplicateIndex] = preferredDuplicate(result[duplicateIndex], item);
  }
  return result;
}

function publishedTime(item) {
  const value = item && item.publishedAt;
  if (!value) return 0;
  const timestamp = new Date(value).getTime();
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function sortAndLimit(items, maxItems) {
  return items
    .slice()
    .sort((a, b) => publishedTime(b) - publishedTime(a))
    .slice(0, maxItems);
}

/**
 * 按发布时间截断，但保证每个来源至少留 `minPerSource` 条。
 *
 * 为什么需要：`maxItems`（前端 MAX_ITEMS = 150）是展示上限，纯按发布时间截断时，
 * 时效窗口长的来源会被窗口短的新闻源整体挤出——实测知乎 40 条内容只有 3 条留在前端，
 * 等于这个数据源白接。这不是给某个来源加分：分数、门槛、排序全部不变，
 * 只保证"产出过有效内容的来源一定被看到几条"。
 *
 * 留底名额会被压缩到 `floor(maxItems / 来源数)`，保证留底总数不超上限——
 * 否则"每个来源留几条"会被最后那次截断随机吃掉，保证就落空了。
 */
function limitWithSourceReserve(items, maxItems, minPerSource) {
  const source = Array.isArray(items) ? items : [];
  const ranked = source.slice().sort((a, b) => publishedTime(b) - publishedTime(a));
  const limit = Number.isInteger(maxItems) && maxItems > 0 ? maxItems : ranked.length;
  if (limit >= ranked.length) return ranked;
  const reserve = Number.isInteger(minPerSource) && minPerSource > 0 ? minPerSource : 0;
  if (reserve === 0) return ranked.slice(0, limit);

  const groups = new Map();
  source.forEach(item => {
    const key = item && typeof item.sourceName === 'string' ? item.sourceName : '';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });
  // 名额预算：留底总数不能超过上限本身，否则"每个来源留几条"会被最后的截断吃掉。
  const perSourceReserve = Math.min(reserve, Math.floor(limit / groups.size));
  if (perSourceReserve === 0) return ranked.slice(0, limit);
  const token = item => (item && item.id) || (item && item.sourceUrl) || '';
  const kept = new Set();
  // 每个来源的留底名额给该来源**最新**的几条，而不是数组里最靠前的几条。
  [...groups.keys()].sort().forEach(key => {
    groups.get(key)
      .slice()
      .sort((a, b) => publishedTime(b) - publishedTime(a))
      .slice(0, perSourceReserve)
      .forEach(item => kept.add(token(item)));
  });
  for (const item of ranked) {
    if (kept.size >= limit) break;
    kept.add(token(item));
  }
  return ranked.filter(item => kept.has(token(item))).slice(0, limit);
}

function qualityErrors(items) {
  const errors = [];
  const seenUrls = new Set();
  const seenIds = new Set();
  const seenTitles = [];

  items.forEach((item, index) => {
    const prefix = `items[${index}]`;
    if (!item || typeof item !== 'object') {
      errors.push(`${prefix}: must be an object`);
      return;
    }
    if (typeof item.title !== 'string' || item.title.trim().length < 4) {
      errors.push(`${prefix}.title: missing or too short`);
    }
    if (typeof item.id !== 'string' || !/^news_[a-f0-9]{12}$/.test(item.id)) {
      errors.push(`${prefix}.id: invalid stable ID`);
    } else if (seenIds.has(item.id)) {
      errors.push(`${prefix}.id: duplicate stable ID`);
    } else {
      seenIds.add(item.id);
    }
    if (!isSafeHttpUrl(item.sourceUrl)) {
      errors.push(`${prefix}.sourceUrl: unsafe or invalid URL`);
    } else if (seenUrls.has(item.sourceUrl)) {
      errors.push(`${prefix}.sourceUrl: duplicate URL`);
    } else {
      seenUrls.add(item.sourceUrl);
    }
    if (!VALID_CATEGORIES.has(item.category)) {
      errors.push(`${prefix}.category: invalid category`);
    }
    if (item.publishedAt !== null && item.publishedAt !== undefined && !normalizePublishedAt(item.publishedAt)) {
      errors.push(`${prefix}.publishedAt: invalid date`);
    }
    if (containsCorruptedText(item.title) || containsCorruptedText(item.summary || '')) {
      errors.push(`${prefix}: corrupted replacement characters detected`);
    }
    if (seenTitles.some(title => titlesLikelyDuplicate(title, item.title))) {
      errors.push(`${prefix}.title: near-duplicate title`);
    } else {
      seenTitles.push(item.title);
    }
    const scenarioKeys = ['insurance', 'marketEducation', 'privateFundSales'];
    if (!item.scenarioScores || scenarioKeys.some(key => {
      const value = item.scenarioScores[key];
      return !value || !Number.isFinite(value.score) || value.score < 0 || value.score > 100 || !Array.isArray(value.reasons);
    })) {
      errors.push(`${prefix}.scenarioScores: invalid or incomplete`);
    }
    if (!scenarioKeys.includes(item.primaryScene)) {
      errors.push(`${prefix}.primaryScene: invalid or missing`);
    }
    if (typeof item.selectedForFeatured !== 'boolean') {
      errors.push(`${prefix}.selectedForFeatured: must be boolean`);
    }
    if (!Array.isArray(item.contentTags) || item.contentTags.some(tag => typeof tag !== 'string')) {
      errors.push(`${prefix}.contentTags: must be a string array`);
    }
  });

  return errors;
}

function assertDataQuality(items) {
  if (!Array.isArray(items)) throw new Error('Output items must be an array');
  const errors = qualityErrors(items);
  if (errors.length > 0) {
    const preview = errors.slice(0, 10).join('; ');
    throw new Error(`Data quality gate failed (${errors.length}): ${preview}`);
  }
}

function beijingDateString(date) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date || new Date());
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

/**
 * 修复历史上被 CI 误采的时间戳（北京时间无时区串被当成 UTC，多 8 小时）。
 *
 * 背景：修复 normalizePublishedAt 之前，CI（TZ=UTC）采集国内源时会把
 * `2026-10-20 17:59`（北京时间）存成 `17:59Z`，而正确值是 `09:59Z`。
 * 这类条目的浏览器本地显示时间会跑到次日，排序也随之错乱。
 *
 * 修复策略（只针对能自证的条目，不做全局偏移）：
 * 慧保天下的详情页 URL 里带发布日期（`/htm/pc/20261020/6194.html`），
 * 可用它做交叉校验。硬约束是：**回退 8 小时后必须与 URL 日期一致**，否则一律不动。
 *
 * 在此硬约束下有两条触发通道：
 *   A. 跨日错位 —— 原值的北京日历日比 URL 日期晚一天（多加了 8 小时）；
 *   B. 同日错位 —— 原值的北京日历日与 URL 日期相同，光看日期无法自证，
 *      但「发布时间在未来」本身就是错位铁证（新闻不可能晚于当下发布）。
 *      典型案例：源站 `2026-10-21 11:56`（北京时间）被当成 UTC 存成 `11:56Z`，
 *      渲染回北京是 19:56 —— 比当下还晚几小时，会霸占列表首位。
 *
 * 为什么不满足任一条就原样返回 —— 宁可漏修，不可错修。
 *
 * @param {object} item 条目（需含 publishedAt / sourceUrl）
 * @returns {object} { publishedAt, timeFixed }，timeFixed 标记是否发生修正
 */
function repairTimezoneSkew(item, options) {
  const original = item && item.publishedAt;
  if (!original) return { publishedAt: original, timeFixed: false };
  const url = typeof item.sourceUrl === 'string' ? item.sourceUrl : '';
  const urlDateMatch = url.match(/\/(\d{4})(\d{2})(\d{2})\//);
  if (!urlDateMatch) return { publishedAt: original, timeFixed: false };

  const urlDate = `${urlDateMatch[1]}-${urlDateMatch[2]}-${urlDateMatch[3]}`;
  const parsed = new Date(original);
  if (Number.isNaN(parsed.getTime())) return { publishedAt: original, timeFixed: false };

  // 以 UTC+08:00 还原「北京日历日」（与前端展示口径一致）
  const localDayOf = date => {
    const shifted = new Date(date.getTime() + CN_TZ_OFFSET_MS);
    return shifted.toISOString().slice(0, 10);
  };

  const shiftedBack = new Date(parsed.getTime() - CN_TZ_OFFSET_MS);
  // 回退 8 小时后必须与 URL 日期自证一致 —— 这是硬约束，不满足就宁可不修
  if (localDayOf(shiftedBack) !== urlDate) return { publishedAt: original, timeFixed: false };

  // 通道 A：跨日错位。原值显示的北京日历日比 URL 日期晚一天 → 多加了 8 小时。
  if (localDayOf(parsed) !== urlDate) {
    return { publishedAt: shiftedBack.toISOString(), timeFixed: true };
  }

  // 通道 B：同日错位。原值显示的日历日与 URL 日期相同，光看日期无法自证 ——
  // 但「发布时间在未来」本身就是错位铁证：新闻不可能晚于当下发布。
  // 典型案例：源站 `2026-10-21 11:56`（北京时间）被当成 UTC 存成 `11:56Z`，
  // 渲染回北京是 19:56 —— 比当下还晚好几个小时，会霸占列表首位。
  const opts = options || {};
  if (isFutureTimestamp(parsed, opts.nowMs, opts.toleranceMs)) {
    return { publishedAt: shiftedBack.toISOString(), timeFixed: true };
  }

  return { publishedAt: original, timeFixed: false };
}

/**
 * 重采覆盖：把源站新采到的 publishedAt 写回旧条目。
 *
 * 为什么必须有这一步：CI 每次运行都会重新抓取全部源，但旧条目因
 * 「URL 已存在」被整体跳过 —— 也就是说**旧条目的 publishedAt 永远保持
 * 第一次采集时的值**，即便后来修好了解析逻辑。
 *
 * 历史教训：修复 normalizePublishedAt 之前，CI（TZ=UTC）把北京时间串
 * `2026-10-21 11:56` 存成了 `11:56Z`，渲染回北京是 19:56（未来 7 小时），
 * 于是这类条目霸占列表首位。解析逻辑修好后，旧条目里的坏值依然在 ——
 * 必须让「重采到」这件事本身成为一次数据修正。
 *
 * 源站是唯一真相：新采到的值直接覆盖旧值，不做任何启发式猜测。
 * 这比「靠日期自证」可靠得多 —— 同日错位（不跨日、也不在未来）在本地
 * 根本无法与正确值区分，但重采时源站会给出确切答案。
 *
 * @param {Map} byUrl URL → 旧条目
 * @param {object} freshItem 新采到的条目
 * @returns {boolean} 是否发生了覆盖
 */
function refreshTimestampFromFresh(byUrl, freshItem) {
  if (!byUrl || typeof byUrl.get !== 'function') return false;
  if (!freshItem || !freshItem.sourceUrl || !freshItem.publishedAt) return false;
  const cached = byUrl.get(freshItem.sourceUrl);
  if (!cached) return false;
  const fresh = normalizePublishedAt(freshItem.publishedAt);
  if (!fresh) return false;
  // 已经是同一个值就不必再动，避免每轮都写 timeFixed 标记
  if (cached.publishedAt === fresh) return false;
  cached.publishedAt = fresh;
  cached.timeFixed = true;
  return true;
}

module.exports = {
  ANCHOR_FLOOR,
  EVENT_SUBJECTS,
  EVENT_TOPIC_MARKERS,
  EVENT_WINDOW_HOURS,
  MAX_REDIRECTS,
  MAX_RESPONSE_BYTES,
  VALID_CATEGORIES,
  assertDataQuality,
  beijingDateString,
  beijingWallClock,
  bigramTokenSet,
  containsCorruptedText,
  deduplicateSimilarTitles,
  eventDateBucket,
  eventPairKey,
  eventSimilarity,
  hoursBetween,
  isFutureTimestamp,
  isMarketTickTitle,
  isNonEventTitle,
  isRoundupTitle,
  isSafeHttpUrl,
  jaccardSimilarity,
  limitWithSourceReserve,
  normalizePublishedAt,
  normalizeTitle,
  primarySubject,
  repairTimezoneSkew,
  qualityErrors,
  refreshTimestampFromFresh,
  sharedTopicCount,
  sortAndLimit,
  titleSimilarity,
  titlesLikelyDuplicate,
  withinEventWindow,
};
