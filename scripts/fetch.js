#!/usr/bin/env node
// finhot-web Incremental RSS Fetcher
// Only adds NEW content - URL dedup, title dedup, auto-expire old items, max 150 kept
// Usage: node scripts/fetch.js

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const { parseStringPromise } = require('xml2js');
const {
  MAX_REDIRECTS,
  MAX_RESPONSE_BYTES,
  assertDataQuality,
  beijingDateString,
  containsCorruptedText,
  deduplicateSimilarTitles,
  isSafeHttpUrl,
  limitWithSourceReserve,
  normalizePublishedAt,
  normalizeTitle,
  refreshTimestampFromFresh,
  repairTimezoneSkew,
  sortAndLimit,
} = require('./core');
const {
  applyBusinessCuration,
  buildScenarioScores,
  businessCurationStats,
  normalizeAIAnalysis,
  stableItemId,
} = require('./analysis');
const {
  adaptiveFetchWindow,
  assertPublicationGate,
  buildSourceHealth,
  publicationGateErrors,
  publicSourceHealth,
  resolveThresholds,
  sanitizeError,
  summarizeSourceHealth,
} = require('./health');
const {
  loadEvents,
  loadHistory,
  mergeHistory,
  projectActiveEventClusters,
  reconcileEvents,
  writeHistoryFiles,
} = require('./history');
const {
  TIER_GATES,
  PRODUCT_NAME_PENALTY,
  applyProductNamePenalty,
  isHardLeadAd,
  isRankingAd,
  scoreItem,
  tierGateFor,
} = require('./scoring');
const {
  ZHIHU_QUERIES,
  fetchZhihu,
} = require('./zhihu');
const { fetchHuibaoxian } = require('./huibaoxian');
const {
  DEFAULT_MODEL,
  parseEndpoint,
  resolveAnalysisChannels,
  resolveLLMConfig,
} = require('./llm');
const {
  applyLLMScores,
  resolveOptions: resolveLLMSelectOptions,
  restoreStoredLLMScore,
  selectWithLLM,
} = require('./select-llm');
const {
  judgeEventPairs,
  summarizeEvents,
} = require('./events-llm');
const {
  defaultDeps: macroDefaultDeps,
  formatMacroContext,
  loadMacro,
  publicMacro,
  refreshMacro,
  writeMacro,
} = require('./macro');

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
// RSSHub instances — tried in order per route. First instance serving a FRESH feed wins.
// (liumingye instance was found serving 2-month-stale cache for /cls/telegraph on 2026-07-24)
const RSSHUB_INSTANCES = [
  'https://rsshub.rssforever.com',
  'https://rsshub-balancer.virworks.moe',
  'https://rsshub.liumingye.cn',
];
const MAX_ITEMS = 150;
const MAX_AGE_DAYS = 7;
/** 每个产出有效内容的来源在前端列表里至少保留的条数（见 core.limitWithSourceReserve）。 */
const SOURCE_RESERVE_MIN = 6;
const INITIAL_SOURCE_FETCH_LIMIT = 30;
const EXPANDED_SOURCE_FETCH_LIMIT = 50;
const DATA_FILE = path.resolve(__dirname, '..', 'data.js');
/**
 * 板块专用的精简数据文件。
 *
 * 三个板块是三个独立 HTML，切换＝整页重载。原来三页都拉同一份 data.js
 * （gzip 后约 69KB），而 AI 日报只用 aiAnalysis + 条目的 id/标题/链接，
 * 关于页只用 sourceHealth —— 实测国内访问 GitHub Pages 首字节 1–6s，
 * 于是每切一次板块都要为用不上的字段再等一遍。
 *
 * 拆成两个小文件后：关于页约 1.5KB、日报约 10KB（gzip），切换基本秒开；
 * 首页仍用全量 data.js，行为不变。
 */
const DAILY_FILE = path.resolve(__dirname, '..', 'data-daily.js');
const HEALTH_FILE = path.resolve(__dirname, '..', 'data-health.js');
/**
 * 首页专用的精简载荷。
 *
 * 首页是唯一还在吃全量 data.js 的页面，而它实际只读 20 个条目字段。
 * 全量 data.js 里的 aiAnalysis、sourceHealth、keywordIndex、KEYWORD_INDEX
 * 以及条目上的采集/评分留档字段（fetchedAt、evidenceBreakdown、llmScores 等）
 * 首页一个字节都用不到，却要一起下载 —— 实测国内访问 GitHub Pages 首字节
 * 1–8s、吞吐 0.4–9 KB/s，多传的就是多等的。
 *
 * data.js 本身必须保留全量：fetch.js 的 loadExisting() 要从它读回 items 和
 * aiAnalysis 做增量去重与 cached 复用，裁剪它会直接破坏采集链路。
 */
const HOME_FILE = path.resolve(__dirname, '..', 'data-home.js');
const REPORT_DIR = path.resolve(__dirname, '..', 'reports');
const HEALTH_REPORT_FILE = path.join(REPORT_DIR, 'source-health.json');
const FETCH_TIMEOUT = 15000; // 15s per request
const MAX_RETRIES = 3;

const SOURCES = [
  { route: '/caixin/latest',            sourceName: '\u8d22\u65b0\u7f51',    category: 'industry',    tier: 'S2', evidenceType: 'financial_media' },
  { route: '/wallstreetcn/news/global', sourceName: '\u534e\u5c14\u8857\u89c1\u95fb', category: 'industry', tier: 'S2', evidenceType: 'financial_media' },
  { route: '/yicai/news',               sourceName: '\u7b2c\u4e00\u8d22\u7ecf',  category: 'industry',    tier: 'S2', evidenceType: 'financial_media' },
  { route: '/cls/telegraph',            sourceName: '\u8d22\u8054\u793e',    category: 'industry',    tier: 'S3', evidenceType: 'news_flash' },
  { route: '/cls/depth',                sourceName: '\u8d22\u8054\u793e',    category: 'research',    tier: 'S2', evidenceType: 'financial_media' },
  { route: '/36kr/newsflashes',         sourceName: '36\u6c2a',     category: 'insights',    tier: 'S3', evidenceType: 'news_flash' },
  { route: '/szse/notice',              sourceName: '\u6df1\u4ea4\u6240',    category: 'regulatory',  tier: 'S0', evidenceType: 'official_notice' },
  { route: '/gov/csrc/news/c100028/common_xq_list.shtml', sourceName: '\u8bc1\u76d1\u4f1a', category: 'regulatory', tier: 'S0', evidenceType: 'official_notice', maxAgeDays: 14 },
  // Direct RSS — 英为财情 (Investing.com)
  // 替换为市场资讯+技术分析，提升内容深度
  { directUrl: 'https://cn.investing.com/rss/news_25.rss',             sourceName: '\u82f1\u4e3a\u8d22\u60c5', category: 'industry',  tier: 'S2', evidenceType: 'financial_media' },
  { directUrl: 'https://cn.investing.com/rss/news_95.rss',            sourceName: '\u82f1\u4e3a\u8d22\u60c5', category: 'research',   tier: 'S2', evidenceType: 'financial_media' },
  // 知乎搜索：补充保险从业者视角内容（产品实测、避坑、展业方法）。走官方开放平台接口，不是 RSS。
  // 内容为个人创作，一律按 S3（快讯/观点线索）对待，入选门槛最高；EditTime 是最后编辑时间而非发布时间。
  {
    transport: 'zhihu',
    sourceName: '\u77e5\u4e4e',
    category: 'insights',
    tier: 'S3',
    tierLabel: '\u4ece\u4e1a\u8005\u89c2\u70b9',
    evidenceType: 'ugc_opinion',
    maxAgeDays: 30,
    discoveredVia: 'Zhihu OpenAPI',
  },
];

const TIER_LABELS = {
  S0: '\u6743\u5a01\u539f\u59cb\u6e90',
  S1: '\u7ed3\u6784\u5316\u6570\u636e\u6e90',
  S2: '\u4e13\u4e1a\u8d22\u7ecf\u5a92\u4f53',
  S3: '\u5feb\u8baf/\u89c2\u70b9\u7ebf\u7d22',
};

const CATEGORY_TAGS = {
  regulatory: '\u76d1\u7ba1\u653f\u7b56', products: '\u4ea7\u54c1\u53d1\u5e03', industry: '\u884c\u4e1a\u52a8\u6001',
  research: '\u7814\u7a76\u62a5\u544a', insights: '\u89c2\u70b9',
};

function sourceFetchWindow(acceptedCount) {
  return adaptiveFetchWindow(acceptedCount, INITIAL_SOURCE_FETCH_LIMIT, EXPANDED_SOURCE_FETCH_LIMIT);
}

function withFetchLimit(value, limit) {
  const url = new URL(value);
  url.searchParams.set('limit', String(limit));
  return url.toString();
}

function parseFeed(xml) {
  return parseStringPromise(xml, { explicitArray: false }).then(data => {
    const channel = data.rss?.channel;
    if (!channel?.item) throw new Error('empty feed');
    const rawItems = Array.isArray(channel.item) ? channel.item : [channel.item];
    const newest = Math.max(0, ...rawItems.map(item => {
      const timestamp = item.pubDate ? new Date(item.pubDate).getTime() : 0;
      return Number.isNaN(timestamp) ? 0 : timestamp;
    }));
    return {
      rawItems,
      newest,
      latestPublishedAt: newest > 0 ? new Date(newest).toISOString() : null,
    };
  });
}

function sourceForItem(item) {
  return SOURCES.find(src => src.sourceName === item.sourceName) || {
    sourceName: item.sourceName || '\u672a\u77e5\u6765\u6e90',
    category: item.category || 'industry',
    tier: item.sourceTier || item.tier || 'S3',
    evidenceType: item.evidenceType || 'unknown',
  };
}

// === Title dedup helpers ===
function buildTitleSet(items) {
  const s = new Set();
  for (const i of items) {
    const n = normalizeTitle(i.title);
    if (n.length >= 6) s.add(n);
  }
  return s;
}

// === Existing data loader ===
function loadExisting() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const assignIdx = raw.indexOf('window.FINHOT_DATA');
    if (assignIdx === -1) return { items: [], existingUrls: new Set(), titleSet: new Set(), byUrl: new Map(), aiAnalysis: null };
    const eqIdx = raw.indexOf('=', assignIdx);
    if (eqIdx === -1) return { items: [], existingUrls: new Set(), titleSet: new Set(), byUrl: new Map(), aiAnalysis: null };
    let start = raw.indexOf('{', eqIdx);
    if (start === -1) return { items: [], existingUrls: new Set(), titleSet: new Set(), byUrl: new Map(), aiAnalysis: null };
    let depth = 0, end = start;
    for (; end < raw.length; end++) {
      if (raw[end] === '{') depth++;
      else if (raw[end] === '}') { depth--; if (depth === 0) { end++; break; } }
    }
    const jsonStr = raw.substring(start, end);
    const data = JSON.parse(jsonStr);
    const items = data.items || [];
    const urls = new Set(items.map(i => i.sourceUrl).filter(Boolean));
    const titleSet = buildTitleSet(items);
    // URL → 旧条目 索引：重采时用来把源站的新时间戳覆盖回旧条目。
    // 没有这个索引，历史坏时间戳永远修不掉 —— 旧条目因 URL 已存在而被整体跳过，
    // 新采到的正确值根本没有机会写回。
    const byUrl = new Map();
    items.forEach((item) => {
      if (item && item.sourceUrl) byUrl.set(item.sourceUrl, item);
    });
    console.error(`[load] already ${items.length} records, ${titleSet.size} title hashes`);
    return { items, existingUrls: urls, titleSet, byUrl, aiAnalysis: data.aiAnalysis || null };
  } catch (e) {
    console.error(`[load] no existing data, starting fresh: ${e.message}`);
    return { items: [], existingUrls: new Set(), titleSet: new Set(), byUrl: new Map(), aiAnalysis: null };
  }
}

// === HTTP fetch with timeout, redirect and response-size limits ===
function httpGet(url, timeout, opts, redirectCount) {
  return new Promise((resolve, reject) => {
    if (!isSafeHttpUrl(url)) {
      reject(new Error(`unsafe URL: ${url}`));
      return;
    }

    const redirects = redirectCount || 0;
    const mod = url.startsWith('https:') ? https : http;
    const options = Object.assign({ headers: { 'User-Agent': UA }, timeout: timeout || FETCH_TIMEOUT }, opts || {});
    const req = mod.get(url, options, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        if (redirects >= MAX_REDIRECTS) {
          reject(new Error(`too many redirects: ${url}`));
          return;
        }
        const nextUrl = new URL(res.headers.location, url).toString();
        httpGet(nextUrl, timeout, opts, redirects + 1).then(resolve, reject);
        return;
      }
      if (res.statusCode < 200 || res.statusCode >= 300) {
        res.resume();
        reject(new Error(`HTTP ${res.statusCode}: ${url}`));
        return;
      }

      let body = '';
      let receivedBytes = 0;
      res.setEncoding('utf8');
      res.on('data', chunk => {
        receivedBytes += Buffer.byteLength(chunk, 'utf8');
        if (receivedBytes > MAX_RESPONSE_BYTES) {
          res.destroy(new Error(`response too large: ${url}`));
          return;
        }
        body += chunk;
      });
      res.on('end', () => resolve(body));
      res.on('error', reject);
    });
    req.on('timeout', () => { req.destroy(); reject(new Error('timeout')); });
    req.on('error', reject);
  });
}

// === HTTP fetch with retry ===
async function fetchWithRetry(url, retries, opts) {
  let lastErr;
  const retryCount = Number.isInteger(retries) && retries > 0 ? retries : MAX_RETRIES;
  for (let i = 0; i < retryCount; i++) {
    try {
      return await httpGet(url, FETCH_TIMEOUT, opts);
    } catch (e) {
      lastErr = e;
      if (i < retryCount - 1) await new Promise(r => setTimeout(r, 1000 * (i + 1)));
    }
  }
  throw lastErr;
}

// === RSS parser — multi-instance with stale-feed detection ===
// Tries each RSSHub instance in order. A feed whose newest item is older than
// MAX_AGE_DAYS is treated as stale cache and the next instance is tried.
async function fetchRSS(source) {
  const route = source.route;
  const startedAt = Date.now();
  const staleCutoff = Date.now() - (source.maxAgeDays || MAX_AGE_DAYS) * 86400000;
  const attempts = [];
  let lastError = '';
  let sawStaleFeed = false;

  for (const base of RSSHUB_INSTANCES) {
    const endpoint = `${base}${route}`;
    const attemptStartedAt = Date.now();
    try {
      const xml = await fetchWithRetry(endpoint, MAX_RETRIES);
      let parsed = await parseFeed(xml);
      let rawItems = parsed.rawItems;
      let acceptedRawItems = rawItems.filter(item => item.title && item.link);
      let fetchWindow = sourceFetchWindow(acceptedRawItems.length);
      let expandedRequestError = '';
      if (fetchWindow.fetchLimitExpanded) {
        const expandedEndpoint = withFetchLimit(endpoint, EXPANDED_SOURCE_FETCH_LIMIT);
        try {
          const expandedXml = await fetchWithRetry(expandedEndpoint, 1);
          const expandedParsed = await parseFeed(expandedXml);
          const expandedAccepted = expandedParsed.rawItems.filter(item => item.title && item.link);
          if (expandedAccepted.length >= acceptedRawItems.length) {
            parsed = expandedParsed;
            rawItems = expandedParsed.rawItems;
            acceptedRawItems = expandedAccepted;
            fetchWindow = sourceFetchWindow(acceptedRawItems.length);
          }
        } catch (error) {
          expandedRequestError = sanitizeError(error);
          console.error(`[expand warn] ${route} via ${base}: ${expandedRequestError}; keeping initial feed`);
        }
      }
      const latestPublishedAt = parsed.latestPublishedAt;
      const stale = parsed.newest > 0 && parsed.newest < staleCutoff;
      attempts.push({
        endpoint,
        success: true,
        stale,
        durationMs: Date.now() - attemptStartedAt,
        itemCount: rawItems.length,
        latestPublishedAt,
        expandedRequestError,
      });
      if (stale) {
        sawStaleFeed = true;
        lastError = `stale feed: newest item ${latestPublishedAt}`;
        console.error(`[stale feed] ${route} via ${base}: newest item ${latestPublishedAt.substring(0, 10)}, trying next instance`);
        continue;
      }
      if (base !== RSSHUB_INSTANCES[0]) console.error(`[fallback] ${route} served by ${base}`);
      const items = acceptedRawItems.slice(0, fetchWindow.fetchLimit).map(item => {
        const publishedAt = normalizePublishedAt(item.pubDate);
        return {
          title: (item.title || '').replace(/<[^>]*>/g, '').trim(),
          sourceUrl: item.link || '',
          publishedAt,
          fetchedAt: new Date().toISOString(),
          timeConfidence: publishedAt ? 'source' : 'unknown',
          summary: (item.description || '').replace(/<[^>]*>/g, '').trim().substring(0, 200),
        };
      });
      return {
        items,
        health: buildSourceHealth(source, {
          items,
          success: true,
          usable: items.length > 0,
          stale: false,
          durationMs: Date.now() - startedAt,
          latestPublishedAt,
          usedEndpoint: base,
          rawItemCount: rawItems.length,
          acceptedItemCount: acceptedRawItems.length,
          ...fetchWindow,
          attempts,
        }),
      };
    } catch (error) {
      lastError = sanitizeError(error);
      attempts.push({ endpoint, success: false, stale: false, durationMs: Date.now() - attemptStartedAt, itemCount: 0, errorSummary: lastError });
      console.error(`[fetch error] ${route} via ${base}: ${lastError}`);
    }
  }
  return {
    items: [],
    health: buildSourceHealth(source, {
      items: [],
      success: false,
      usable: false,
      stale: sawStaleFeed,
      durationMs: Date.now() - startedAt,
      errorSummary: lastError || 'all RSSHub instances failed',
      attempts,
    }),
  };
}

// === Direct RSS fetcher (not via RSSHub) ===
// Supports investing.com / other standalone RSS endpoints.
// TLS certificate verification remains enabled; certificate failures must be fixed at environment level.
async function fetchDirectRSS(source) {
  const directUrl = source.directUrl;
  const startedAt = Date.now();
  const attemptStartedAt = Date.now();
  try {
    const xml = await fetchWithRetry(directUrl, MAX_RETRIES);
    const data = await parseStringPromise(xml, { explicitArray: false });
    const channel = data.rss?.channel;
    if (!channel?.item) throw new Error('empty feed');
    const rawItems = Array.isArray(channel.item) ? channel.item : [channel.item];
    const acceptedRawItems = rawItems.filter(item => item.title && item.link);
    const fetchWindow = sourceFetchWindow(acceptedRawItems.length);
    const items = acceptedRawItems.slice(0, fetchWindow.fetchLimit).map(item => {
      const publishedAt = normalizePublishedAt(item.pubDate);
      return {
        title: (item.title || '').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').trim(),
        sourceUrl: item.link || '',
        publishedAt,
        fetchedAt: new Date().toISOString(),
        timeConfidence: publishedAt ? 'source' : 'unknown',
        summary: (item.description || '').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').trim().substring(0, 200),
      };
    });
    const newest = Math.max(0, ...items.map(item => item.publishedAt ? new Date(item.publishedAt).getTime() : 0));
    const latestPublishedAt = newest > 0 ? new Date(newest).toISOString() : null;
    const stale = newest > 0 && newest < Date.now() - (source.maxAgeDays || MAX_AGE_DAYS) * 86400000;
    const attempts = [{ endpoint: directUrl, success: true, stale, durationMs: Date.now() - attemptStartedAt, itemCount: items.length, latestPublishedAt }];
    if (stale) console.error(`[stale feed] ${source.sourceName}: newest item ${latestPublishedAt.substring(0, 10)}`);
    return {
      items,
      health: buildSourceHealth(source, {
        items,
        success: true,
        usable: items.length > 0 && !stale,
        stale,
        durationMs: Date.now() - startedAt,
        latestPublishedAt,
        usedEndpoint: directUrl,
        rawItemCount: rawItems.length,
        acceptedItemCount: acceptedRawItems.length,
        ...fetchWindow,
        attempts,
      }),
    };
  } catch (error) {
    const errorSummary = sanitizeError(error);
    console.error(`[direct fetch error] ${source.sourceName}: ${errorSummary}`);
    return {
      items: [],
      health: buildSourceHealth(source, {
        items: [],
        success: false,
        usable: false,
        stale: false,
        durationMs: Date.now() - startedAt,
        errorSummary,
        attempts: [{ endpoint: directUrl, success: false, stale: false, durationMs: Date.now() - attemptStartedAt, itemCount: 0, errorSummary }],
      }),
    };
  }
}

// === Content relevance filter ===
// Domain keyword taxonomy — organized by sector for easy audit & expansion
// All keywords sourced from real financial insurance domain usage patterns
const FINANCE_KEYWORD_MAP = {
  insurance: [
    // 保险通用
    '保险', '险企', '保费', '赔付', '理赔', '精算', '偿付能力', '保额', '保单', '再保险',
    '保险业', '保险法', '保险公司', '保险产品', '保险销售', '保险中介', '互联网保险',
    // 人身险
    '养老', '养老金', '年金', '个人养老金', '第三支柱', '退休',
    '健康险', '重疾险', '寿险', '终身寿险', '增额终身寿', '分红险', '万能险', '投连险',
    '百万医疗', '惠民保',
    // 财产险
    '车险', '财险', '责任险', '意外险', '医疗险', '农业保险', '信用保险',
    // 险企品牌
    '中国平安', '国寿', '太保', '人保', '新华保险', '泰康', '大家保险', '友邦',
    '太平人寿', '阳光保险', '中华联合', '大地保险',
  ],
  banking: [
    '银行', '央行', '商业银行', '城商行', '农商行', '村镇银行', '民营银行',
    '利率', '贷款利率', '存款利率', 'LPR', 'MLF', 'SLF', '逆回购', '降准', '降息', '加息',
    '流动性', '准备金', '净息差', '拨备',
    '房贷', '按揭', '消费贷', '经营贷', '信用贷',
    '存款', '大额存单', '结构性存款', '通知存款',
    '理财', '理财产品', '净值化', '破净',
  ],
  securities: [
    '股票', 'A股', '港股', '美股', '大盘', '指数', '沪深300', '中证500', '中证1000',
    'ETF', 'LOF', '公募基金', '私募基金', '对冲基金', '量化',
    '债券', '国债', '信用债', '可转债', '公司债', '城投债', '地方债', '利率债',
    '期货', '期权', '衍生品', '融资融券',
    'IPO', '上市', '退市', '打新', '定增', '减持', '增持', '回购',
    '券商', '投行', '自营', '经纪', '做市',
    '投资者', '散户', '机构', '北向资金', '南向资金',
  ],
  regulation: [
    '监管', '金融监管', '银保监', '金监总局', '证监会', '央行', '金融委',
    '深交所', '上交所', '北交所', '新三板', '港交所', '交易商协会', '基金业协会',
    '合规', '处罚', '罚单', '问责', '整改', '取缔', '约谈', '通报',
    '条款', '办法', '通知', '指引', '意见', '规定', '条例', '法规', '解读',
    '牌照', '资质', '返佣', '飞单', '误导销售',
  ],
  macro: [
    '经济', '宏观经济', '经济运行', '稳增长', '保就业', '高质量发展',
    'GDP', 'CPI', 'PPI', 'PMI', 'M2', '社融', '信贷', '外贸',
    '货币政策', '财政政策', '产业政策', '宏观调控', '逆周期', '跨周期',
    '汇率', '人民币', '外汇', '跨境', '离岸', '在岸', '美元', '欧元', '日元',
    '通胀', '通缩', '滞胀', '衰退', '复苏',
    '房地产', '地产', '楼市', '住房', '保障房', '收储', '限购', '限贷',
    '消费', '投资', '出口', '进口', '进出口', '贸易', '产业链', '供应链',
    '就业', '失业', '收入', '居民杠杆', '共同富裕',
    // 全球市场 / 大宗商品
    '黄金', '金价', '原油', '大宗商品', '工业', '利润', '股市', '美联储', '财报', '欧央行',
  ],
  trust_wealth: [
    '信托', '家族信托', '资产配置', '财富管理', '私人银行',
    '资管', '净值', 'FOF', 'MOM', 'CTA',
    '非标', '标品', '固收', '现金管理', '权益', '另类', '多资产',
    '净值型', '预期收益', '业绩基准', '年化', 'IRR', '夏普',
    '募集', '认购', '赎回', '开放日', '封闭期', '锁定期',
  ],
};

// Flatten all keywords and deduplicate
const ALL_FINANCE_KEYWORDS = [...new Set(
  Object.values(FINANCE_KEYWORD_MAP).flat()
)];

function isFinanceRelated(item) {
  const text = (item.title + ' ' + (item.summary || '')).toLowerCase();
  return ALL_FINANCE_KEYWORDS.some(k => text.includes(k.toLowerCase()));
}

// === Content quality filter ===
function isLowQuality(item) {
  const t = item.title || '';
  const s = item.summary || '';
  // Too short: reject if both title and summary are too brief
  if (t.length < 8 && s.length < 20) return true;
  // Bare title only (summary empty but title ok): allow (analysis RSS often has no description)
  if (t.length < 4) return true;
  // Marketing / promo patterns
  const promoPatterns = ['\u76f4\u64ad', '\u8bfe\u7a0b', '\u62a5\u540d', '\u6d3b\u52a8\u62a5\u540d', '\u5fae\u4fe1\u53f7', '\u626b\u7801', '\u70b9\u51fb\u67e5\u770b\u66f4\u591a'];
  if (promoPatterns.some(p => t.includes(p) || s.includes(p))) return true;
  // Video-only / live stream
  if (/<video|<iframe|<embed/i.test(s)) return true;
  // 选购向导购标题叠加强引流信号 = 纯广告，直接丢弃。
  // 单纯的选购向长文（无引流动作）只降权不丢弃，保留条款解读的参考价值。
  if (isHardLeadAd(t, s)) return true;
  // 「购买平台排名,某家第一」这类导流榜单没有任何参考价值，直接丢弃。
  // 与上一条的区别：那条需要正文出现索取动作，这条只看标题结构。
  if (isRankingAd(t)) return true;
  return false;
}

// === Source-specific noise filter ===
// Filters out administrative/boilerplate content from specific sources
// that passes general relevance checks but has zero practitioner value
function isSourceNoise(item) {
  const t = item.title || '';
  // 深交所：排除上市/退市类行政公告（对私募从业者无参考价值）
  if (item.sourceName === '\u6df1\u4ea4\u6240') {
    if (/\u4e0a\u5e02\u4ea4\u6613|\u7ec8\u6b62\u4e0a\u5e02/.test(t)) return true;
  }
  // \u8bc1\u76d1\u4f1a\uff1a\u6392\u9664\u515a\u5efa/\u8868\u5f70/\u4eba\u4e8b/\u8bfe\u9898\u7c7b\u884c\u653f\u516c\u544a\uff08\u65e0\u4ece\u4e1a\u4ef7\u503c\uff09
  if (item.sourceName === '\u8bc1\u76d1\u4f1a') {
    if (/\u515a\u5efa|\u8868\u5f70|\u515a\u8bfe|\u8bfe\u9898|\u4eba\u4e8b|\u4efb\u547d|\u514d\u804c|\u9000\u4f11|\u901d\u4e16|\u8ba3\u544a|\u6170\u95ee|\u5ea7\u8c08|\u5b66\u4e60|\u51b3\u7b97/.test(t)) return true;
  }
  return false;
}

// === 从业价值评分 ===
// 评分逻辑已抽到 scripts/scoring.js：内容决定分数，来源等级只决定入选门槛（TIER_GATES）。
// 这里只负责把评分结果挂到条目上，不再做任何来源身份加分。
function enrichItem(item) {
  const src = sourceForItem(item);
  item.category = item.category || src.category;
  item.tier = src.tier;
  item.sourceTier = src.tier;
  item.sourceTierLabel = src.tierLabel || TIER_LABELS[src.tier] || '';
  item.evidenceType = item.evidenceType || src.evidenceType;
  item.discoveredVia = item.discoveredVia || 'RSSHub';
  item.id = stableItemId(item);
  // 修正历史上被 CI 误采的时间戳（北京时间串被当UTC，多 8 小时）。
  // 只在能靠 URL 日期自证时才改，宁可漏修不可错修。
  const timeRepair = repairTimezoneSkew(item);
  if (timeRepair.timeFixed) {
    item.publishedAt = timeRepair.publishedAt;
    item.timeFixed = true;
  }
  // 每次重算：旧缓存里的 scoreBreakdown 只有 authority/depth 两轴，沿用会让前端读到 undefined。
  const scoreMeta = scoreItem(item, src);
  item.score = scoreMeta.score;
  item.rawScore = scoreMeta.rawScore;
  item.scoreLabel = scoreMeta.scoreLabel;
  item.scoreBreakdown = scoreMeta.scoreBreakdown;
  item.evidenceBreakdown = scoreMeta.evidenceBreakdown;
  item.noiseCaps = scoreMeta.noiseCaps;
  item.tierGate = scoreMeta.tierGate;
  item.passesTierGate = scoreMeta.passesTierGate;
  item.confidence = scoreMeta.confidence;
  item.why = scoreMeta.why;
  item.scenarioScores = buildScenarioScores(item);
  return item;
}
// === Content-based reclassification ===
// Re-tags items from industry/insights to regulatory/products based on content keywords.
// Root cause: category was assigned at SOURCE level, so media reports about regulation
// or product launches were incorrectly tagged as 'industry' or 'insights'.
// Only reclassifies industry/insights; never touches research.
function reclassifyCategory(item) {
  if (item.category !== 'industry' && item.category !== 'insights') return;
  // 用户创作内容（知乎等）不参与监管/产品的归类改写：
  // 一篇讨论"偿付能力新规"的知乎回答不是监管原文，归到"官方监管"会误导读者。
  if (item.evidenceType === 'ugc_opinion') return;

  const text = (item.title + ' ' + (item.summary || '')).toLowerCase();

  // Regulatory: core regulator names + regulatory action/document keywords
  const REG_BODY = ['证监会','金监总局','银保监','金融监管总局','基金业协会','保险业协会','交易商协会','外管局','金融监管'];
  const REG_ACTION = ['处罚','罚单','整改','约谈','通报批评','警示函','立案','问询','监管框架','监管要求','偿付能力','合规','牌照','征求意见稿','批复','核准','备案','办法','指引','条例','规定','细则'];
  const regBodyHits = REG_BODY.filter(k => text.includes(k)).length;
  const regActionHits = REG_ACTION.filter(k => text.includes(k)).length;
  const regScore = regBodyHits * 2 + regActionHits; // body names weighted higher

  // Products: product type + product event keywords
  const PROD_TYPE = ['新基金','基金发行','分红险','增额终身寿','年金保险','万能险','投连险','etf','lof','fof','qdii','reits','理财产品','净值型','保险新品','保险产品','基金产品','养老理财'];
  const PROD_EVENT = ['首单','首批','首发','获批','产品获批','募集','认购','申报','上报','成立','发行','上架','推出'];
  const prodTypeHits = PROD_TYPE.filter(k => text.includes(k)).length;
  const prodEventHits = PROD_EVENT.filter(k => text.includes(k)).length;
  const prodScore = prodTypeHits * 2 + prodEventHits; // type names weighted higher

  // Reclassify: regulatory takes precedence over products
  if (regScore >= 3) {
    item.category = 'regulatory';
    item.tags = [CATEGORY_TAGS['regulatory']];
  } else if (prodScore >= 3) {
    item.category = 'products';
    item.tags = [CATEGORY_TAGS['products']];
  }
}

// === Build sections (store IDs only to reduce data size) ===
function buildSections(items) {
  const secs = { regulatory: [], products: [], industry: [], research: [], insights: [] };
  for (const i of items) {
    const sec = secs[i.category];
    if (sec && sec.length < 10) {
      sec.push(i.id);
    }
  }
  return secs;
}

// === Build flashes (store IDs only) ===
function buildFlashes(items) {
  return items.slice(0, 8).map(i => ({
    id: i.id,
    dotClass: i.score >= 80 ? 'flash-dot-green' : 'flash-dot-blue',
  }));
}

// === Keyword index builder ===
// Inverted index: domain keyword → [item IDs]; auto-generated each fetch
// Based on the FINANCE_KEYWORD_MAP taxonomy — covers insurance/banking/securities/regulation/macro/wealth
function buildKeywordIndex(items) {
  const index = {};

  ALL_FINANCE_KEYWORDS.forEach(kw => {
    const kl = kw.toLowerCase();
    items.forEach(item => {
      const text = (item.title + ' ' + (item.summary || '') + ' ' + (item.sourceName || '')).toLowerCase();
      if (text.includes(kl)) {
        if (!index[kw]) index[kw] = [];
        if (!index[kw].includes(item.id)) index[kw].push(item.id);
      }
    });
  });

  return index;
}

// === AI Analysis Generator ===
// 端点不再硬编码：走 llm.parseEndpoint，SenseNova 只是「没配 baseUrl 时的默认」。
// 硬编码的代价是 AI 分析永远只能用 SenseNova——2026-12-21 实测 SenseNova 三个模型
// 资源池同时 429（run #8），而同一时刻 LongCat 12s 就能出合法 JSON，却因为
// host 写死而根本用不上。
//
// 60s 对 6.9 这类推理模型偏紧：2026-12-21 enrich run #7 的 call 1/2 就在 60s 上
// 超时失败，整段 AI 分析静默回落规则模板（界面看不出差别）。
// call 1 要产出 5 个板块的嵌套 JSON、max_tokens 16000，实测需要 70–110s。
// 可用 FINHOT_LLM_ANALYSIS_TIMEOUT_MS 覆盖。
const LLM_TIMEOUT_MS = Number(process.env.FINHOT_LLM_ANALYSIS_TIMEOUT_MS) > 0
  ? Number(process.env.FINHOT_LLM_ANALYSIS_TIMEOUT_MS)
  : 120000;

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
      timeout: timeout || LLM_TIMEOUT_MS,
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
 * 单次调用。channel: { apiKey, baseUrl, model }。
 *
 * 端点走 parseEndpoint 而不是常量：host 写死时任何外部供应商都接不进来。
 * baseUrl 为空时 parseEndpoint 会回落到 SenseNova 默认端点，与旧行为一致。
 */
async function callLLM(messages, channel, maxTokens) {
  const ch = channel || {};
  const endpoint = parseEndpoint(ch.baseUrl);
  const raw = await httpsPost(endpoint.host, endpoint.path, {
    // 模型名只在 llm.js / 渠道链里维护一份：写死在这里的话，下次厂商换 ID 又要改两个地方。
    model: ch.model || DEFAULT_MODEL,
    messages,
    temperature: 0.7,
    max_tokens: maxTokens || 16000,
  }, ch.apiKey, LLM_TIMEOUT_MS);
  const data = JSON.parse(raw);
  const choice = data.choices && data.choices[0];
  const content = choice && choice.message && choice.message.content;
  // 空 content 必须显式报错。之前直接 return，调用方拿到 '' 交给 extractJSON 会
  // 静默得到 {}，于是所有板块回落到规则模板、而 generatedBy 仍标成 'llm'——
  // 界面看起来是 AI 分析，其实是关键词模板。实测 max_tokens=3000 时就是这个结果：
  // finish_reason=length，completion_tokens 打满 3000，content 长度 0。
  if (typeof content !== 'string' || !content.trim()) {
    throw new Error(`LLM returned empty content (finish_reason=${choice && choice.finish_reason})`);
  }
  return content;
}

async function callLLMWithRateLimitRetry(messages, channel, maxTokens, label) {
  const delays = [10000, 20000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      return await callLLM(messages, channel, maxTokens);
    } catch (error) {
      const rateLimited = /HTTP 429/i.test(error.message || '');
      if (!rateLimited || attempt === delays.length) throw error;
      const delay = delays[attempt];
      console.error(`[llm] ${label} rate limited; retrying in ${delay / 1000}s`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  return '';
}

/**
 * 沿渠道链逐个尝试，直到某个渠道成功。
 *
 * 为什么需要：AI 分析是单个大请求（call 1 要产出 5 个板块的嵌套 JSON、max_tokens 16000），
 * 主渠道一旦超时或返回空 content，整段就静默回落规则模板——界面看不出差别，
 * 但内容质量差一个档。2026-12-21 run #7 的 call 1/2 就是 60s 超时后直接回落。
 *
 * 限流失败同样值得切：限流按模型资源池算，主渠道限流时备选往往还能用
 * （实测 deepseek-flash 报 rpm exhausted 时 6.8/6.9 照常可用）。
 * 链首带 429 退避重试；备选**只试一次、不重试**——它们本来就是兜底，
 * 再重试只会把请求量翻倍、加剧限流。
 *
 * 每个渠道用自己的 apiKey / baseUrl / model，绝不跨渠道复用：
 * 外部供应商的 key 打不到 SenseNova，SenseNova 的模型名外部也不认。
 */
async function callLLMWithModelFallback(messages, maxTokens, label) {
  const chain = resolveAnalysisChannels(process.env);
  if (chain.length === 0) throw new Error('no LLM channel configured');
  const errors = [];
  for (let i = 0; i < chain.length; i++) {
    const channel = chain[i];
    try {
      const raw = i === 0
        ? await callLLMWithRateLimitRetry(messages, channel, maxTokens, label)
        : await callLLM(messages, channel, maxTokens);
      if (i > 0) {
        console.error(`[llm] ${label} 已切换到备用渠道 ${channel.name}:${channel.model}`);
      }
      return raw;
    } catch (error) {
      errors.push(`${channel.name}:${channel.model}: ${error.message}`);
    }
  }
  throw new Error(errors.join(' | '));
}

// Safe JSON extraction: strips markdown fences, finds first { last }, attempts repair on failure
function extractJSON(raw, fallback) {
  let jsonStr = raw.replace(/```json\s*\n?/g, '').replace(/\n?\s*```/g, '').trim();
  const firstBrace = jsonStr.indexOf('{');
  const lastBrace = jsonStr.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    jsonStr = jsonStr.substring(firstBrace, lastBrace + 1);
  }
  try {
    return JSON.parse(jsonStr);
  } catch (e) {
    // Attempt repair: truncation mitigation — close unclosed braces/brackets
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

async function generateAIAnalysisWithLLM(items, macroContext) {
  const topItems = [...items]
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .slice(0, 20);
  const macroBlock = macroContext
    ? `\n\n=====\n当前宏观环境（数据源已核实，供分析参考；只允许引用以下数值，不得编造其他宏观数据）：\n${macroContext}`
    : '';

  const articlesText = topItems.map((item, i) =>
    `[ID:${item.id}] 标题: ${item.title}\n来源: ${item.sourceName}\n日期: ${(item.publishedAt || '').substring(0, 10)}\n分类: ${item.category}\n评分: ${item.score}\n摘要: ${(item.summary || '').substring(0, 80)}`
  ).join('\n\n');

  // Weekly timeline: top 30 by score to keep context lean
  const weeklyContext = [...items]
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .slice(0, 30)
    .map(i => `[ID:${i.id}][${(i.publishedAt || '').substring(0, 10)}] ${i.title}`)
    .join('\n');

  // === Call 1: Summary, chains, matrix, trends. Allow enough room for the nested evidence JSON. ===
  const call1Messages = [
    { role: 'system', content: '你是金融保险资讯分析师。回答必须是合法的JSON格式，不要包含markdown标记或额外文字。' },
    { role: 'user', content: `高分资讯（前20条）：\n${articlesText}\n\n=====\n近7天时间线（前30条）：\n${weeklyContext}${macroBlock}\n\n=====\n生成JSON（topic≤48字，每板块2-3项，紧凑输出）：\n{\n  "dailyTakeaway": { "text": "120-150字的今日主线", "evidenceItemIds": ["news_xxx"] },\n  "dailySummary": { "highlights": [{ "text": "核心1", "evidenceItemIds": ["news_xxx"] }] },\n  "eventChain": { "summary": "概述", "chains": [{ "title": "链标题", "nodes": ["A", "B"], "causalLink": "仅描述证据支持的关联", "evidenceItemIds": ["news_xxx"] }] },\n  "industryImpact": {\n    "quadrants": {\n      "insurance": { "level": "high|medium|low|none", "summary": "概述", "items": [{ "title": "新闻标题", "impact": "影响描述", "suggestion": "建议", "evidenceItemIds": ["news_xxx"] }] },\n      "pe": { "level": "high|medium|low|none", "summary": "概述", "items": [{ "title": "新闻标题", "impact": "影响描述", "suggestion": "建议", "evidenceItemIds": ["news_xxx"] }] },\n      "banking": { "level": "high|medium|low|none", "summary": "概述", "items": [{ "title": "新闻标题", "impact": "影响描述", "suggestion": "建议", "evidenceItemIds": ["news_xxx"] }] },\n      "trust": { "level": "high|medium|low|none", "summary": "概述", "items": [{ "title": "新闻标题", "impact": "影响描述", "suggestion": "建议", "evidenceItemIds": ["news_xxx"] }] }\n    }\n  },\n  "weeklyTrends": { "summary": "概述", "trends": [{ "topic": "主题", "direction": "上升|下降|平稳", "evidence": "证据", "evidenceItemIds": ["news_xxx"] }] }\n}\n注意：每个结论必须包含 evidenceItemIds，只能引用输入中明确提供的 news_ ID；不得虚构 ID。industryImpact 下各 quadrant 的 items 必须是对象数组，不可返回纯字符串。事件链只能表达多条原文共同支持的关联，不能把同媒体连续报道写成因果。\n\ndailyTakeaway 是整页最顶部的「今日主线」，写法要求与其它板块不同：\n1. 用一段连贯的话（120-150字），把当日最重要的 2-4 条资讯串成一条线，讲清它们如何相互推进（例如 政策定调 → 资金与资产价格反应 → 机构动作），而不是把各条分别复述一遍。\n2. 禁止套话：「值得关注」「意义重大」「影响深远」「建议持续跟踪」这类不携带信息的表达一律不用。每句话要么有具体主体，要么有具体数字。\n3. 不做点位预测、不做收益承诺、不推断未被原文支持的因果。\n4. 如果当日资讯之间确实找不到可辩护的关联，就如实写「今日主线分散」，并说明各自指向，不要为凑字数硬拉因果。\n5. evidenceItemIds 给 2-4 个，必须是你串联时真正用到的那几条。` },
  ];
  // === Call 2: Talking points — insurance, PE, market ===
  const call2Messages = [
    { role: 'system', content: '你是金融保险资讯分析师，擅长将新闻转化为可直接使用的客户沟通话术。回答必须是合法的JSON格式，不要包含markdown标记或额外文字。' },
    { role: 'user', content: `高分资讯：\n${articlesText}\n\n=====\n生成JSON（topic≤48字，每板块2-3条）：\n{\n  "insurancePlanner": { "summary": "概述", "talkingPoints": [{ "topic": "话题", "point": "沟通要点", "action": "建议行动", "evidenceItemIds": ["news_xxx"] }] },\n  "peOperations": { "summary": "概述", "talkingPoints": [{ "topic": "话题", "point": "运营参考", "action": "建议行动", "evidenceItemIds": ["news_xxx"] }] },\n  "marketOutlook": { "summary": "概述", "outlooks": [{ "topic": "话题", "content": "市场展望", "evidenceItemIds": ["news_xxx"] }] }\n}\n要求：每项必须包含 evidenceItemIds，只能引用输入中提供的 news_ ID，不得虚构；话术仅作为内部沟通参考，不得写收益承诺，无相关内容则数组为空。` },
  ];
  // === 两次调用并行 ===
  // 两次调用的输出字段完全不重叠：call1 产出 dailyTakeaway / dailySummary / eventChain /
  // industryImpact / weeklyTrends，call2 产出 insurancePlanner / peOperations / marketOutlook，
  // 合并方式是 {...parsed1, ...parsed2}。因此并行与串行的结果逐字节相同。
  //
  // 旧实现串行，中间还硬等 5 秒当"防限流"。实测限流是 TPM 口径，真正的保护在
  // callLLMWithRateLimitRetry 的 429 退避里，那 5 秒纯属白等。
  //
  // 并行会把瞬时 token 速率翻倍，所以保留一条**串行补救**：某次调用最终因 429 失败时，
  // 等另一次结束后单独再试一次（此时已无并发压力），等于退回旧行为。
  // 非 429 的失败不重试，避免白烧配额。
  // 解析失败必须留下「长度 + 首尾片段」。2026-12-21 run #10 的 call 1/2 就是内容非空
  // 但 extractJSON 拿不到对象，日志只有一句 unparsable，无从判断是截断、散文还是
  // 字符串里漏了转义——下次再遇到只能靠猜。
  const parseSection = (raw, label) => {
    const text = String(raw == null ? '' : raw);
    const parsed = extractJSON(text, {});
    if (!Object.keys(parsed).length) {
      console.error(`[llm] ${label} returned unparsable JSON (len=${text.length}); `
        + `head=${JSON.stringify(text.slice(0, 160))} tail=${JSON.stringify(text.slice(-160))}`);
    }
    return parsed;
  };
  const runSection = async (messages, maxTokens, label) => {
    try {
      const raw = await callLLMWithModelFallback(messages, maxTokens, label);
      let parsed = parseSection(raw, label);
      // 「拿到内容但解析不出对象」值得再试一次：这类失败是偶发的，run #10 出现而
      // 同一 prompt 本地连打两次都返回合法 JSON。只在这种情况下重试，且只重试一次——
      // 429、超时、空 content 各有自己的路径（退避 / 换渠道 / 抛错），不混进来。
      if (!Object.keys(parsed).length) {
        console.error(`[llm] ${label} 内容非空但 JSON 无法解析，沿渠道链重试一次`);
        const raw2 = await callLLMWithModelFallback(messages, maxTokens, label);
        parsed = parseSection(raw2, label);
        if (!Object.keys(parsed).length) {
          console.error(`[llm] ${label} 重试后仍无法解析；对应板块回落规则模板`);
        }
      }
      return { parsed, rateLimited: false };
    } catch (error) {
      console.error(`[llm] ${label} failed: ${error.message}; affected sections will use rules`);
      return { parsed: {}, rateLimited: /HTTP 429/i.test(error.message || '') };
    }
  };
  const retryAlone = async (messages, maxTokens, label) => {
    console.error(`[llm] ${label} 并发下被限流，改为单独重试一次`);
    try {
      const raw = await callLLMWithModelFallback(messages, maxTokens, label);
      return parseSection(raw, label);
    } catch (error) {
      console.error(`[llm] ${label} 单独重试仍失败: ${error.message}; affected sections will use rules`);
      return {};
    }
  };

  console.error('[llm] call 1/2 + call 2/2 in parallel...');
  const [first, second] = await Promise.all([
    // max_tokens 必须给足：模型把推理量也算进配额，3000 实测会被 reasoning 吃光，
    // 返回空 content。max_tokens 是上限、不是预生成量，调高不额外计费。
    runSection(call1Messages, 16000, 'call 1/2'),
    runSection(call2Messages, 8000, 'call 2/2'),
  ]);
  let parsed1 = first.parsed;
  let parsed2 = second.parsed;
  if (first.rateLimited) parsed1 = await retryAlone(call1Messages, 16000, 'call 1/2');
  if (second.rateLimited) parsed2 = await retryAlone(call2Messages, 8000, 'call 2/2');

  return { ...parsed1, ...parsed2 };
}

async function loadAndRefreshMacro(now) {
  try {
    const macro = loadMacro();
    const { report } = await refreshMacro(macro, macroDefaultDeps(now));
    writeMacro(macro);
    console.error(`[macro] refreshed: ${report.refreshed.join(', ') || 'none'}; kept: ${report.kept.join(', ') || 'none'}`);
    report.errors.forEach(err => console.error(`[macro] error: ${err}`));
    return macro;
  } catch (error) {
    console.error(`[macro] refresh unavailable, reusing last macro.json: ${error.message}`);
    try {
      return loadMacro();
    } catch {
      return null;
    }
  }
}

async function generateAIAnalysisWithFallback(items, eventClusters, cachedAnalysis, macroContext) {
  const analysisMode = process.env.FINHOT_ANALYSIS_MODE || 'full';
  const ruleBased = generateAIAnalysis(items);
  if (analysisMode === 'cached' && cachedAnalysis && typeof cachedAnalysis === 'object') {
    console.error('[llm] safety schedule: reusing validated AI text and refreshing evidence links');
    const cachedGeneratedBy = cachedAnalysis.sourceGeneratedBy === 'llm' || cachedAnalysis.generatedBy === 'llm' ? 'llm' : 'rules';
    // keepUnsourced：复用上一轮已验证的正文时，证据 id 失效只说明条目被轮换出池，
    // 不说明结论无源。旧实现按「新生成」的标准把这类条目整条丢掉，于是 update
    // 每跑一次（条目池实测换掉 26%~74%）分析就少一批，四轮后 dailyTakeaway 直接
    // 变 null，而 generatedBy 仍标 llm —— 页面看不出失败。
    const normalized = normalizeAIAnalysis(cachedAnalysis, items, ruleBased, cachedGeneratedBy, eventClusters, { keepUnsourced: true });
    const kept = normalized.unsourcedKept || 0;
    if (kept > 0) {
      console.error(`[llm] cached 复用：${kept} 条结论的原文依据已随条目轮换失效，保留正文并清空依据链接`);
    }
    return { ...normalized, generatedBy: 'cached', sourceGeneratedBy: cachedGeneratedBy };
  }
  // 判据是「渠道链非空」而不是「DEEPSEEK_API_KEY 存在」：AI 分析已支持独立渠道，
  // 只配 FINHOT_LLM_ANALYSIS_API_KEY 时旧判据会误判成「没配 key」直接走规则。
  const channels = resolveAnalysisChannels(process.env);
  if (channels.length > 0) {
    try {
      console.error(`[llm] generating AI analysis via ${channels.map(c => `${c.name}:${c.model}`).join(' → ')}...`);
      const result = await generateAIAnalysisWithLLM(items, macroContext);
      // 两次调用都没拿到可用 JSON 时 result 是 {}，内容其实全部来自规则兜底。
      // 这种情况必须标 rules：否则界面写着「AI 生成」，读者看到的却是关键词模板，
      // 而且从外部完全无法分辨——这是最容易长期潜伏的一类故障。
      if (!result || !Object.keys(result).length) {
        console.error('[llm] no usable section returned, marking analysis as rules');
        return normalizeAIAnalysis(ruleBased, items, ruleBased, 'rules', eventClusters);
      }
      const normalized = normalizeAIAnalysis(result, items, ruleBased, 'llm', eventClusters);
      console.error('[llm] AI analysis generated and evidence-validated successfully');
      return normalized;
    } catch (e) {
      console.error(`[llm] LLM all calls failed: ${e.message}, falling back to rule-based`);
    }
  } else {
    console.error('[llm] no LLM channel configured, using rule-based analysis');
  }
  return normalizeAIAnalysis(ruleBased, items, ruleBased, 'rules', eventClusters);
}

function hasText(text, keywords) {
  const lower = (text || '').toLowerCase();
  return keywords.some(k => lower.includes(k.toLowerCase()));
}

function pickTemplate(templates, item) {
  const text = `${item.title || ''} ${item.summary || ''}`;
  for (const t of templates) {
    if (t.match && hasText(text, t.match)) return { point: t.point, action: t.action };
  }
  return { point: templates[templates.length - 1].point, action: templates[templates.length - 1].action };
}

function generateInsuranceAnalysis(items) {
  const insuranceItems = items.filter(i =>
    hasText(i.title + ' ' + (i.summary || ''), ['保险', '险企', '保费', '养老', '健康险', '寿险', '年金', '车险', '财险', '理赔', '精算', '偿付'])
  );
  if (insuranceItems.length === 0) {
    return { summary: '今日暂无专项保险资讯', talkingPoints: [] };
  }
  const templates = [
    { match: ['养老', '年金', '退休'], point: '养老金/年金市场动态，可用于退休规划客户的需求唤醒沟通', action: '整理目标客户名单，准备年金利益演示' },
    { match: ['健康险', '医疗', '重疾', '护理'], point: '健康险领域变化，适合作为客户保单年检中的风险缺口沟通素材', action: '梳理在售健康险产品矩阵，标记优势产品' },
    { match: ['利率', '降息', 'LPR', '定价', '费率'], point: '利率环境变动直接影响保险产品定价和客户购买决策', action: '测算利率变动对在售产品IRR/保额的影响' },
    { match: ['监管', '新规', '办法', '通知', '合规', '偿付能力'], point: '监管政策更新，需评估对产品设计、销售流程和客户沟通的合规影响', action: '研读新规要点，更新合规培训材料' },
    { match: ['保费', '业绩', '增长', '市场'], point: '保险行业经营数据发布，可作为与客户沟通时增强行业信心的素材', action: '摘取关键数据，制作简洁的行业趋势卡片' },
    { match: ['科技', '创新', '数字化', 'AI'], point: '保险科技/数字化转型进展，适合与高净值客户探讨行业前沿趋势', action: '整理科技赋能案例，丰富客户沟通深度' },
  ];
  const talkingPoints = insuranceItems.slice(0, 4).map(item => {
    const tpl = pickTemplate(templates, item);
    return {
      topic: (item.title || '').substring(0, 48),
      point: tpl.point,
      action: tpl.action,
      evidenceItemIds: [item.id],
    };
  });
  return {
    summary: `今日 ${insuranceItems.length} 条保险相关资讯，以下为规划师客户沟通参考`,
    talkingPoints,
  };
}

function generatePEAnalysis(items) {
  const peItems = items.filter(i =>
    hasText(i.title + ' ' + (i.summary || ''), ['基金', '私募', '资管', '证券', 'ETF', '债券', '理财', '信托', '仓位', '净值', '量化', '对冲', 'FOF'])
  );
  if (peItems.length === 0) {
    return { summary: '今日暂无专项私募/基金资讯', talkingPoints: [] };
  }
  const templates = [
    { match: ['监管', '合规', '新规', '备案', '托管', '募集'], point: '监管动态影响产品发行和运营流程，需同步更新合规手册', action: '梳理监管要点对现有产品的影响，准备合规简报' },
    { match: ['市场', '行情', '震荡', '波动', '回撤', '仓位'], point: '市场波动时期，需主动沟通投资策略和风控措施', action: '准备投资者沟通话术，强调风控纪律和长期视角' },
    { match: ['ETF', '指数', '量化', '策略'], point: '投资策略/工具创新，可作为投教内容和客户沟通差异化素材', action: '研究新策略逻辑，评估与现有产品线的互补性' },
    { match: ['业绩', '净值', '收益', '分红', '排名'], point: '基金/产品业绩数据，是投资人沟通和维护的重要参考', action: '整理同类产品对比，准备业绩归因分析' },
    { match: ['债券', '利率债', '信用债', '久期'], point: '债券市场变化影响固收类产品表现，需评估组合风险暴露', action: '更新固收策略展望，调整投资建议中的资产配置比例' },
    { match: ['资金', '发行', '募集', '规模'], point: '基金发行和资金流向反映市场情绪，影响渠道策略', action: '关注资金流向变化，调整渠道推广节奏和重点' },
  ];
  const talkingPoints = peItems.slice(0, 4).map(item => {
    const tpl = pickTemplate(templates, item);
    return {
      topic: (item.title || '').substring(0, 48),
      point: tpl.point,
      action: tpl.action,
      evidenceItemIds: [item.id],
    };
  });
  return {
    summary: `今日 ${peItems.length} 条基金/资管相关资讯，以下为运营参考`,
    talkingPoints,
  };
}

function generateMarketOutlook(items) {
  const macroItems = items.filter(i =>
    hasText(i.title + ' ' + (i.summary || ''), ['央行', '利率', '降准', '降息', 'LPR', 'MLF', 'GDP', 'CPI', 'PMI', '汇率', '人民币', '货币政策', '财政', '经济数据', '通胀', '出口', '消费', '投资', '房地产'])
  );
  if (macroItems.length === 0 && items.length === 0) {
    return { summary: '暂无数据，待明日更新', outlooks: [] };
  }
  if (macroItems.length === 0) {
    return {
      summary: '今日宏观政策类资讯较少，以下基于精选资讯的整体市场判断',
      outlooks: [{
        topic: '资讯概览',
        content: '今日资讯聚焦行业微观动态，宏观层面信号不多，建议结合近期政策主线做趋势判断',
        evidenceItemIds: items.slice(0, 3).map(item => item.id),
      }],
    };
  }
  const outlooks = macroItems.slice(0, 4).map(item => {
    const text = `${item.title || ''} ${item.summary || ''}`;
    let content = '该动态反映当前政策/市场走向，建议结合自身持仓和策略评估影响';
    if (hasText(text, ['降准', '降息', 'LPR'])) {
      content = '货币政策宽松信号，流动性充裕预期利好债市和权益市场估值，关注进一步宽松空间';
    } else if (hasText(text, ['GDP', '经济', '增长', '复苏', 'PMI'])) {
      content = '宏观经济数据反映基本面修复节奏，是判断大类资产配置方向的底层参考';
    } else if (hasText(text, ['汇率', '人民币', '外汇'])) {
      content = '汇率波动影响跨境资本流动和出口导向型企业盈利，关注对相关持仓的影响';
    } else if (hasText(text, ['通胀', 'CPI', 'PPI'])) {
      content = '通胀数据影响货币政策节奏和实际利率水平，关注对债券久期策略的传导';
    } else if (hasText(text, ['房地产', '地产'])) {
      content = '房地产行业政策走向影响信用风险定价和银行资产质量，持续关注边际变化';
    } else if (hasText(text, ['财政', '专项债', '发债'])) {
      content = '财政政策发力影响基建投资和信用扩张节奏，关注配套政策的落地效果';
    }
    return { topic: (item.title || '').substring(0, 48), content, evidenceItemIds: [item.id] };
  });
  return {
    summary: `今日 ${macroItems.length} 条宏观经济/政策相关资讯`,
    outlooks,
  };
}

// === Rule-based fallback: daily highlights ===
function generateDailyHighlights(items) {
  if (items.length === 0) return { highlights: [] };
  const sorted = [...items].sort((a, b) => (b.score || 0) - (a.score || 0));
  const highlights = sorted.slice(0, 4).map(item => ({
    text: `[${item.score}] ${item.title} — ${(item.summary || '').substring(0, 60)}`,
    evidenceItemIds: [item.id],
  }));
  return { highlights };
}

// === Rule-based fallback: evidence-backed event associations ===
function generateEventChains(items) {
  const clusters = require('./analysis').clusterEvents(items);
  if (clusters.length === 0) return { summary: '暂无足够的跨资讯证据进行事件关联分析', chains: [] };
  return {
    summary: `基于标题主题相似度和来源层级识别 ${clusters.length} 组关联事件；仅表示内容相关，不代表已确认因果`,
    chains: clusters.slice(0, 5).map(cluster => {
      const related = cluster.evidenceItemIds
        .map(id => items.find(item => item.id === id))
        .filter(Boolean);
      return {
        title: cluster.title,
        nodes: related.map(item => (item.title || '').substring(0, 60)),
        causalLink: '多条原文围绕同一主题形成交叉印证；具体因果关系需以原始披露和后续事实为准',
        evidenceItemIds: cluster.evidenceItemIds,
      };
    }),
  };
}

// === Rule-based fallback: industry impact quadrants ===
function generateIndustryImpact(items) {
  const quadrants = {
    insurance: { level: 'none', summary: '暂无保险相关资讯', items: [] },
    pe: { level: 'none', summary: '暂无私募/基金相关资讯', items: [] },
    banking: { level: 'none', summary: '暂无银行/利率相关资讯', items: [] },
    trust: { level: 'none', summary: '暂无信托/财富管理相关资讯', items: [] },
  };

  // Insurance
  const insItems = items.filter(i => hasText(i.title + ' ' + (i.summary || ''), ['保险', '险企', '保费', '养老', '年金', '寿险', '健康险', '偿付能力']));
  if (insItems.length > 0) {
    const maxScore = Math.max(...insItems.map(i => i.score || 0));
    quadrants.insurance = {
      level: insItems.length >= 5 ? 'high' : insItems.length >= 2 ? 'medium' : 'low',
      summary: `${insItems.length} 条保险相关资讯`,
      items: insItems.slice(0, 3).map(i => ({
        title: (i.title || '').substring(0, 48),
        impact: hasText(i.title + ' ' + (i.summary || ''), ['监管', '新规', '处罚', '偿付能力']) ? '监管层面影响，需评估合规应对' : '行业动态，适合客户沟通素材',
        suggestion: i.score >= 80 ? '重点关注，纳入今日客户沟通议题' : '持续跟踪，视客户情况选择性沟通',
        evidenceItemIds: [i.id],
      })),
    };
  }

  // PE / Fund
  const peItems = items.filter(i => hasText(i.title + ' ' + (i.summary || ''), ['基金', '私募', '资管', '证券', 'ETF', '债券', '量化', '对冲', 'FOF']));
  if (peItems.length > 0) {
    quadrants.pe = {
      level: peItems.length >= 5 ? 'high' : peItems.length >= 2 ? 'medium' : 'low',
      summary: `${peItems.length} 条基金/资管相关资讯`,
      items: peItems.slice(0, 3).map(i => ({
        title: (i.title || '').substring(0, 48),
        impact: hasText(i.title + ' ' + (i.summary || ''), ['监管', '合规', '备案']) ? '监管合规层面影响，需更新运营流程' : hasText(i.title + ' ' + (i.summary || ''), ['市场', '行情', '波动', '收益', '净值']) ? '市场表现影响，可用于投资人沟通' : '行业生态变化，关注中长期趋势',
        suggestion: i.score >= 80 ? '优先阅读原文，评估影响范围' : '简要了解，视情况纳入周报',
        evidenceItemIds: [i.id],
      })),
    };
  }

  // Banking
  const bankItems = items.filter(i => hasText(i.title + ' ' + (i.summary || ''), ['银行', '央行', '利率', '降准', '降息', 'LPR', 'MLF', '流动性']));
  if (bankItems.length > 0) {
    quadrants.banking = {
      level: bankItems.length >= 4 ? 'high' : bankItems.length >= 2 ? 'medium' : 'low',
      summary: `${bankItems.length} 条银行/货币政策相关资讯`,
      items: bankItems.slice(0, 3).map(i => ({
        title: (i.title || '').substring(0, 48),
        impact: hasText(i.title + ' ' + (i.summary || ''), ['降息', '降准', 'LPR']) ? '货币政策信号，影响资产定价和配置策略' : '银行经营动态，关注对信用风险的传导',
        suggestion: hasText(i.title + ' ' + (i.summary || ''), ['降息', '降准']) ? '评估利率变动对固收类产品的影响，及时调整建议' : '持续跟踪，关注对行业整体信用环境的边际影响',
        evidenceItemIds: [i.id],
      })),
    };
  }

  // Trust / Wealth
  const trustItems = items.filter(i => hasText(i.title + ' ' + (i.summary || ''), ['信托', '家族信托', '财富管理', '资产配置', '资管', 'FOF']));
  if (trustItems.length > 0) {
    quadrants.trust = {
      level: trustItems.length >= 3 ? 'high' : trustItems.length >= 1 ? 'medium' : 'low',
      summary: `${trustItems.length} 条信托/财富管理相关资讯`,
      items: trustItems.slice(0, 3).map(i => ({
        title: (i.title || '').substring(0, 48),
        impact: hasText(i.title + ' ' + (i.summary || ''), ['监管', '新规', '办法']) ? '监管政策调整，需重新评估合规方案' : '行业发展动态，关注业务机会',
        suggestion: '视相关内容与自身业务关联度决定优先级',
        evidenceItemIds: [i.id],
      })),
    };
  }

  return { quadrants };
}

function matchingEvidenceIds(items, keywords, maxItems) {
  return items
    .filter(item => !keywords || hasText(item.title + ' ' + (item.summary || ''), keywords))
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .slice(0, maxItems || 3)
    .map(item => item.id);
}

// === Rule-based fallback: weekly trends ===
function generateWeeklyTrends(items) {
  if (items.length === 0) return { summary: '暂无数据', trends: [] };

  // Category distribution
  const catCount = {};
  for (const i of items) { catCount[i.category] = (catCount[i.category] || 0) + 1; }

  // Keyword frequency across all items
  const keywordHits = {};
  const TREND_KEYWORDS = {
    regulatory: ['监管', '处罚', '新规', '合规', '整顿', '通知'],
    monetary: ['降息', '降准', 'LPR', 'MLF', '利率', '央行', '流动性'],
    insurance: ['保险', '险企', '保费', '养老', '年金', '健康险', '偿付能力'],
    market: ['市场', '股市', 'A股', '行情', '震荡', '波动', '上涨', '下跌'],
    realestate: ['房地产', '地产', '楼市', '住房', '限购'],
  };
  for (const [topic, keywords] of Object.entries(TREND_KEYWORDS)) {
    let count = 0;
    for (const i of items) {
      if (hasText(i.title + ' ' + (i.summary || ''), keywords)) count++;
    }
    if (count > 0) keywordHits[topic] = count;
  }

  // Build trend items
  const trends = [];

  // Category-based trend
  if (catCount.regulatory && catCount.regulatory >= 3) {
    trends.push({
      topic: '监管政策密集度上升',
      direction: '上升',
      evidence: `今日 ${catCount.regulatory} 条监管类资讯，监管层信号集中释放，关注政策落地节奏`,
      evidenceItemIds: items.filter(item => item.category === 'regulatory').slice(0, 3).map(item => item.id),
    });
  }
  if (catCount.industry && catCount.industry >= 6) {
    trends.push({
      topic: '行业动态活跃',
      direction: '平稳',
      evidence: `今日 ${catCount.industry} 条行业动态资讯，行业层面信息充分，涉及多家机构/产品`,
      evidenceItemIds: items.filter(item => item.category === 'industry').slice(0, 3).map(item => item.id),
    });
  }

  // Keyword-based trends
  if (keywordHits.monetary && keywordHits.monetary >= 2) {
    trends.push({
      topic: '货币政策信号',
      direction: keywordHits.monetary >= 4 ? '上升' : '平稳',
      evidence: `出现 ${keywordHits.monetary} 次货币政策相关关键词，关注利率/流动性走向`,
      evidenceItemIds: matchingEvidenceIds(items, TREND_KEYWORDS.monetary, 3),
    });
  }
  if (keywordHits.insurance && keywordHits.insurance >= 3) {
    trends.push({
      topic: '保险行业关注度',
      direction: keywordHits.insurance >= 6 ? '上升' : '平稳',
      evidence: `出现 ${keywordHits.insurance} 条保险相关资讯，覆盖监管/市场/产品多维度`,
      evidenceItemIds: matchingEvidenceIds(items, TREND_KEYWORDS.insurance, 3),
    });
  }
  if (keywordHits.market && keywordHits.market >= 4) {
    trends.push({
      topic: '市场行情波动',
      direction: '上升',
      evidence: `出现 ${keywordHits.market} 条市场行情相关资讯，市场关注度提升`,
      evidenceItemIds: matchingEvidenceIds(items, TREND_KEYWORDS.market, 3),
    });
  }
  if (keywordHits.realestate && keywordHits.realestate >= 2) {
    trends.push({
      topic: '房地产政策动向',
      direction: '平稳',
      evidence: `出现 ${keywordHits.realestate} 条地产相关资讯，政策边际变化值得关注`,
      evidenceItemIds: matchingEvidenceIds(items, TREND_KEYWORDS.realestate, 3),
    });
  }

  // Source diversity trend
  const uniqueSources = new Set(items.map(i => i.sourceName)).size;
  if (uniqueSources >= 5) {
    trends.push({
      topic: '信源覆盖度',
      direction: '平稳',
      evidence: `覆盖 ${uniqueSources} 个信源，信息维度较全面`,
      evidenceItemIds: items.slice(0, 3).map(item => item.id),
    });
  }

  return {
    summary: `今日 ${items.length} 条资讯，覆盖 ${Object.keys(catCount).length} 个分类、${uniqueSources} 个信源`,
    trends: trends.length > 0 ? trends.slice(0, 5) : [{
      topic: '资讯结构稳定',
      direction: '平稳',
      evidence: '今日资讯未形成明显趋势信号，建议结合多日数据做趋势判断',
      evidenceItemIds: items.slice(0, 3).map(item => item.id),
    }],
  };
}

function generateAIAnalysis(items) {
  return {
    dailySummary: generateDailyHighlights(items),
    eventChain: generateEventChains(items),
    industryImpact: generateIndustryImpact(items),
    weeklyTrends: generateWeeklyTrends(items),
    insurancePlanner: generateInsuranceAnalysis(items),
    peOperations: generatePEAnalysis(items),
    marketOutlook: generateMarketOutlook(items),
  };
}

function sanitizeCachedItem(item) {
  if (!item || !isSafeHttpUrl(item.sourceUrl)) return null;
  if (containsCorruptedText(item.title) || containsCorruptedText(item.summary || '')) return null;
  const publishedAt = normalizePublishedAt(item.publishedAt);
  return {
    ...item,
    publishedAt,
    timeConfidence: publishedAt ? (item.timeConfidence || 'source') : 'unknown',
  };
}

function writeHealthReport(report) {
  fs.mkdirSync(REPORT_DIR, { recursive: true });
  fs.writeFileSync(HEALTH_REPORT_FILE, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  console.error(`[health] diagnostic written: ${HEALTH_REPORT_FILE}`);
}

function latestItemPublishedAt(items) {
  const timestamps = (Array.isArray(items) ? items : [])
    .map(item => item && item.publishedAt ? new Date(item.publishedAt).getTime() : NaN)
    .filter(Number.isFinite);
  return timestamps.length > 0 ? new Date(Math.max(...timestamps)).toISOString() : null;
}

// === 分阶段计时 ===
// 没有分阶段耗时，任何优化都无法证明自己有效：整轮耗时只能看到"变快了"，
// 看不出是哪一段变快、也没法发现"某段变快但另一段悄悄变慢"。
// 这里按阶段累加（同一阶段可能被打断多次，例如并发抓取与串行处理交错），
// 并写进 reports/source-health.json 与 data.js 的 sourceHealth.phaseTimings。
function createPhaseTimer() {
  const timings = {};
  let mark = Date.now();
  return {
    timings,
    /** 结束当前阶段并开始下一阶段。 */
    lap(name) {
      const now = Date.now();
      if (name) timings[name] = (timings[name] || 0) + (now - mark);
      mark = now;
    },
    /** 不切阶段，只给当前阶段额外记一笔（用于阶段内可并行的子块）。 */
    add(name, ms) {
      if (Number.isFinite(ms) && ms > 0) timings[name] = (timings[name] || 0) + Math.round(ms);
    },
  };
}

// === 板块专用精简载荷 ===
/** 递归收集 aiAnalysis 里所有 evidenceItemIds。 */
function collectEvidenceIds(node, sink) {
  if (Array.isArray(node)) {
    node.forEach(child => collectEvidenceIds(child, sink));
    return;
  }
  if (!node || typeof node !== 'object') return;
  for (const [key, value] of Object.entries(node)) {
    if (key === 'evidenceItemIds' && Array.isArray(value)) {
      value.forEach(id => { if (id !== null && id !== undefined) sink.add(String(id)); });
    } else {
      collectEvidenceIds(value, sink);
    }
  }
}

/**
 * 日报页的条目列表：只保留被 evidenceItemIds 引用到的那几条，且只带渲染链接要用的四个字段。
 * daily.html 只用 data.items 建 id → 条目索引来渲染「原文依据」，没有别的用途，
 * 所以没被引用的条目带过去纯属浪费带宽（实测 150 条里只有 31 条被引用）。
 */
function slimDailyItems(output) {
  const referenced = new Set();
  collectEvidenceIds(output && output.aiAnalysis, referenced);
  return ((output && output.items) || [])
    .filter(item => item && referenced.has(String(item.id)))
    .map(item => ({
      id: item.id,
      title: item.title,
      sourceName: item.sourceName,
      sourceUrl: item.sourceUrl,
    }));
}

/**
 * 首页条目的字段白名单。
 *
 * 逐字段对照 index.html 的实际读取点得出，一条不多一条不少：
 * - createCard：sourceUrl / category / tags / sourceTierLabel / sourceTier /
 *   why / scoreBreakdown / tierGate / noiseCaps / score / scoreLabel /
 *   scenarioScores / primaryScene / publishedAt / sourceName / title / summary
 * - isFeatured / contentMatches：selectedForFeatured / contentTags /
 *   evidenceType / tier
 *
 * 刻意不带 id：首页不按 id 渲染任何东西，而 evidenceItemIds 只在日报页用。
 */
const HOME_ITEM_FIELDS = [
  'title',
  'sourceUrl',
  'publishedAt',
  'summary',
  'sourceName',
  'category',
  'tags',
  'contentTags',
  'evidenceType',
  'tier',
  'sourceTier',
  'sourceTierLabel',
  'score',
  'scoreLabel',
  'scoreBreakdown',
  'noiseCaps',
  'tierGate',
  'why',
  'scenarioScores',
  'primaryScene',
  'selectedForFeatured',
];

/**
 * 首页条目：只保留 index.html 真正读取的字段。
 *
 * 用白名单而不是「删掉几个已知没用的大字段」：后者会随管线新增字段不断失效，
 * 新加的留档字段会静默混进首页载荷，直到某天有人发现体积又涨回去了。
 */
function slimHomeItems(output) {
  return ((output && output.items) || []).map(item => {
    const slim = {};
    if (!item || typeof item !== 'object') return slim;
    for (const field of HOME_ITEM_FIELDS) {
      if (item[field] !== undefined) slim[field] = item[field];
    }
    return slim;
  });
}

// === Main ===
async function main() {
  const phase = createPhaseTimer();
  const existing = loadExisting();
  phase.lap('load');
  const cutoff = Date.now() - MAX_AGE_DAYS * 86400000;

  let newItems = [];
  let zhihuUsage = null;
  const sourceHealthRecords = [];
  const fetchOneSource = src => {
    console.error(`[fetching] ${src.sourceName}...`);
    return src.transport === 'zhihu'
      ? fetchZhihu(src)
      : (src.directUrl ? fetchDirectRSS(src) : fetchRSS(src));
  };
  // === 源级并行：并发抓取，按 SOURCES 原顺序串行处理 ===
  // 不能"边取边处理"：跨源去重依赖处理顺序 —— existingUrls / titleSet 是边处理
  // 边写的，同一条新闻被两个源同时命中时，先处理的那条进列表、后处理的被跳过。
  // 只要"抓取全部完成"与"按原顺序处理"这两件事不变，输出就与串行版本等价。
  // 慧保天下一并并发，但它的结果仍排在所有 SOURCES 之后处理，顺序不变。
  console.error('[fetching] 慧保天下...');
  const [sourceResults, hbSettled] = await Promise.all([
    Promise.all(SOURCES.map(fetchOneSource)),
    fetchHuibaoxian().then(result => ({ result }), error => ({ error })),
  ]);
  phase.lap('sources');

  for (let index = 0; index < SOURCES.length; index += 1) {
    const src = SOURCES[index];
    const fetchResult = sourceResults[index];
    if (src.transport === 'zhihu' && fetchResult.usage) zhihuUsage = fetchResult.usage;
    const items = fetchResult.items;
    // 每个源可以有自己的时效窗口。监管类与知乎的存量内容天然更新慢，
    // 套用全局 7 天会把它们几乎全部过滤掉，所以按源的 maxAgeDays 分别判断。
    const sourceCutoff = Date.now() - (src.maxAgeDays || MAX_AGE_DAYS) * 86400000;
    let added = 0;
    let refreshed = 0;
    for (const item of items) {
      if (!isSafeHttpUrl(item.sourceUrl)) continue;
      // 重采到同 URL：先用源站的新时间戳修正旧条目，再走"已存在则跳过"。
      // 顺序不能反 —— 跳过在前的话修正机会就没了。
      if (existing.existingUrls.has(item.sourceUrl)) {
        if (refreshTimestampFromFresh(existing.byUrl, item)) {
          refreshed += 1;
        }
        continue;
      }
      if (containsCorruptedText(item.title) || containsCorruptedText(item.summary || '')) continue;
      // Title dedup: check normalized title prefix
      const titleHash = normalizeTitle(item.title);
      if (titleHash.length >= 6 && existing.titleSet.has(titleHash)) continue;
      // Time integrity: undated items are retained as low-confidence leads, but never receive recency points.
      const publishedTimestamp = item.publishedAt ? new Date(item.publishedAt).getTime() : NaN;
      if (!Number.isNaN(publishedTimestamp) && publishedTimestamp < sourceCutoff) continue;
      if (!isFinanceRelated(item)) continue;
      if (isLowQuality(item)) continue;
      // Set source metadata before source-specific filters
      item.sourceName = src.sourceName;
      if (isSourceNoise(item)) continue;
      item.category = src.category;
      item.tags = [CATEGORY_TAGS[src.category]];
      item.evidenceType = src.evidenceType;
      item.discoveredVia = src.discoveredVia || (src.directUrl ? 'Investing.com' : 'RSSHub');
      item.id = '';
      enrichItem(item);
      reclassifyCategory(item);
      newItems.push(item);
      existing.existingUrls.add(item.sourceUrl);
      existing.titleSet.add(titleHash);
      added++;
    }
    fetchResult.health.addedCount = added;
    sourceHealthRecords.push(fetchResult.health);
    console.error(`  +${added} new (${items.length - added} skipped as dup/filtered)`);
    if (refreshed > 0) {
      console.error(`  ↻ ${refreshed} 条旧条目时间戳已用源站新值修正`);
    }
  }

  // === 慧保天下（保险垂直新媒体）===
  try {
    if (hbSettled.error) throw hbSettled.error;
    const hbResult = hbSettled.result;
    const hbItems = hbResult.items;
    const hbCutoff = Date.now() - MAX_AGE_DAYS * 86400000;
    let hbAdded = 0;
    let hbRefreshed = 0;
    for (const item of hbItems) {
      if (!isSafeHttpUrl(item.sourceUrl)) continue;
      // 同上：重采到同 URL 时用源站新时间戳修正旧条目。
      // 慧保天下是这条链路的主要受害者 —— 它的发布时间是北京时间无时区串，
      // 历史上被 CI（TZ=UTC）当成 UTC 存，多了 8 小时，导致条目显示成未来时间并霸榜。
      if (existing.existingUrls.has(item.sourceUrl)) {
        if (refreshTimestampFromFresh(existing.byUrl, item)) {
          hbRefreshed += 1;
        }
        continue;
      }
      if (containsCorruptedText(item.title) || containsCorruptedText(item.summary || '')) continue;
      const titleHash = normalizeTitle(item.title);
      if (titleHash.length >= 6 && existing.titleSet.has(titleHash)) continue;
      const publishedTimestamp = item.publishedAt ? new Date(item.publishedAt).getTime() : NaN;
      if (!Number.isNaN(publishedTimestamp) && publishedTimestamp < hbCutoff) continue;
      if (!isFinanceRelated(item)) continue;
      if (isLowQuality(item)) continue;
      if (isSourceNoise(item)) continue;
      item.discoveredVia = item.discoveredVia || '慧保天下官网';
      item.id = '';
      enrichItem(item);
      reclassifyCategory(item);
      newItems.push(item);
      existing.existingUrls.add(item.sourceUrl);
      existing.titleSet.add(titleHash);
      hbAdded++;
    }
    hbResult.health.addedCount = hbAdded;
    sourceHealthRecords.push(hbResult.health);
    console.error(`  +${hbAdded} new (${hbItems.length - hbAdded} skipped as dup/filtered)`);
    if (hbRefreshed > 0) {
      console.error(`  ↻ ${hbRefreshed} 条旧条目时间戳已用源站新值修正`);
    }
  } catch (hbErr) {
    console.error(`  慧保天下抓取失败: ${hbErr.message}`);
    sourceHealthRecords.push({ sourceName: '慧保天下', ok: false, error: hbErr.message });
  }
  phase.lap('cpu-merge');

  // Merge new + existing, then sort before truncating so newer cached items are never lost.
  // 缓存条目也按各自源的时效窗口判断，否则知乎这类 30 天窗口的源在 7 天后就会被清空。
  const mergedCandidates = [
    ...newItems,
    ...existing.items.map(sanitizeCachedItem).filter(i => {
      if (!i) return false;
      const publishedTimestamp = i.publishedAt ? new Date(i.publishedAt).getTime() : NaN;
      const cachedCutoff = Date.now() - (sourceForItem(i).maxAgeDays || MAX_AGE_DAYS) * 86400000;
      if (!Number.isNaN(publishedTimestamp) && publishedTimestamp <= cachedCutoff) return false;
      if (isSourceNoise(i)) return false;
      return true;
    }),
  ];
  const mergedItems = deduplicateSimilarTitles(mergedCandidates);
  const removedSimilarDuplicates = mergedCandidates.length - mergedItems.length;
  if (removedSimilarDuplicates > 0) {
    console.error(`[dedup] removed ${removedSimilarDuplicates} cross-source items with near-identical titles`);
  }
  mergedItems.forEach(enrichItem);
  mergedItems.forEach(reclassifyCategory);
  mergedItems.forEach(item => {
    item.id = stableItemId(item);
    item.scenarioScores = buildScenarioScores(item);
  });
  // === P1 模型双次独立打分（AIHOT 方法 1）===
  // full 模式 + 配置了 LLM 才送模型（两次独立采样，都过门槛才进精选，展示平均分）；
  // cached / 无 key 时恢复条目上已缓存的模型分；任何失败软降级回启发式，不影响发布门。
  const llmConfig = resolveLLMConfig(process.env);
  const llmActive = (process.env.FINHOT_ANALYSIS_MODE || 'full') === 'full' && llmConfig.configured;
  // 入选门槛只读一次：下面降权重算 passesTierGate 时要用它对齐模型分口径。
  const llmGate = resolveLLMSelectOptions().gate;
  if (llmActive) {
    try {
      const opts = resolveLLMSelectOptions();
      const sel = await selectWithLLM(mergedItems, { ...opts, log: console.error });
      const applied = applyLLMScores(mergedItems, sel.results, opts.gate, sel.promptHash);
      console.error(`[llm-select] 应用模型分 ${applied} 条（复用 ${sel.reused} 条，双次门槛 ${opts.gate}）`);
    } catch (error) {
      console.error(`[llm-select] 失败，回退启发式：${error.message}`);
    }
  } else {
    let restored = 0;
    mergedItems.forEach(item => { if (restoreStoredLLMScore(item)) restored += 1; });
    if (restored > 0) console.error(`[llm-select] cached/无 key：恢复 ${restored} 条缓存模型分`);
  }
  // === 具体产品名降权 ===
  // 必须放在模型分之后：模型分会整条覆盖 item.score 与 passesTierGate，
  // 放在前面等于对拿到模型分的条目（恰恰是进精选的那批）完全无效。
  const penalized = [];
  mergedItems.forEach(item => {
    const hit = applyProductNamePenalty(item, { gate: llmGate });
    if (hit) penalized.push(hit);
  });
  if (penalized.length > 0) {
    const titleLevel = penalized.filter(hit => hit.scope === 'title').length;
    console.error(`[product-penalty] ${penalized.length} 条指向具体产品名（标题级 ${titleLevel} 条），已降权（标题 -${PRODUCT_NAME_PENALTY.title} / 正文 -${PRODUCT_NAME_PENALTY.body}）并重算入选结论`);
  }
  phase.lap('llm-select');
  // 截断到前端上限时给每个来源留底：否则 30 天窗口的知乎会被 7 天窗口的新闻源整体挤出去。
  const allItems = limitWithSourceReserve(mergedItems, MAX_ITEMS, SOURCE_RESERVE_MIN);
  applyBusinessCuration(allItems, 24);
  const curationStats = businessCurationStats(allItems);
  console.error(`[curation] featured=${curationStats.featured}, insurance=${curationStats.scenes.insurance}, privateFund=${curationStats.scenes.privateFundSales}, education=${curationStats.scenes.marketEducation}`);

  assertDataQuality(allItems);
  phase.lap('cpu-curation');

  const now = new Date();
  const existingHistory = loadHistory();
  const existingEvents = loadEvents();
  // === P1 模型 pairwise 事件归组（AIHOT 方法 3）：只判启发式边界对，判定表注入聚类 ===
  // 判定表是"预计算"的（fetch 侧先批量问模型），clusterEvents 保持同步、无需 async。
  let pairJudge = null;
  if (llmActive) {
    try {
      const judged = await judgeEventPairs(mergedItems, {
        apiKey: llmConfig.primary.apiKey,
        baseUrl: llmConfig.primary.baseUrl,
        model: llmConfig.primary.model,
        fallback: llmConfig.fallback,
        log: console.error,
      });
      if (judged.judgeMap.size > 0) pairJudge = judged.judgeMap;
    } catch (error) {
      console.error(`[llm-events] 判定失败，回退纯启发式聚类：${error.message}`);
    }
  }
  phase.lap('llm-events-judge');
  // Use the full valid candidate pool for archival/event matching before the
  // frontend is capped at MAX_ITEMS, otherwise low-ranked valid items vanish.
  const eventState = reconcileEvents(mergedItems, existingHistory, existingEvents, now, { pairJudge });
  phase.lap('cpu-events');
  // === P1 事件综述 + 最新进展挂牌（方法 4 轻量版）：一句话综述 + 以最新报道为准的进展 ===
  if (llmActive) {
    try {
      const activeIds = new Set(mergedItems.map(i => i.id));
      const activeEvents = eventState.events.filter(e => (e.evidenceItemIds || []).some(id => activeIds.has(id)));
      const itemById = new Map(mergedItems.map(i => [i.id, i]));
      const { summaries } = await summarizeEvents(activeEvents, itemById, {
        apiKey: llmConfig.primary.apiKey,
        baseUrl: llmConfig.primary.baseUrl,
        model: llmConfig.primary.model,
        fallback: llmConfig.fallback,
        // 与评分路径共用同一份渠道链：换供应商限流时两边一起换。
        channels: llmConfig.channels,
        log: console.error,
      });
      let attached = 0;
      for (const event of eventState.events) {
        const s = summaries.get(event.eventId);
        if (s) { event.summary = s.summary; event.latestProgress = s.latestProgress; attached += 1; }
      }
      if (attached > 0) console.error(`[llm-events] ${attached} 个事件挂了综述/最新进展`);
    } catch (error) {
      console.error(`[llm-events] 综述失败，仅影响展示：${error.message}`);
    }
  }
  phase.lap('llm-events-summary');
  const historyItems = mergeHistory(existingHistory, mergedItems, eventState.itemEventIds, now);
  const activeEventClusters = projectActiveEventClusters(eventState.events, allItems);
  allItems.forEach(item => { item.eventId = eventState.itemEventIds.get(item.id) || null; });
  phase.lap('cpu-history');
  const sourceHealthSummary = summarizeSourceHealth(sourceHealthRecords, now.toISOString());
  const thresholds = resolveThresholds();
  const gateInput = {
    summary: sourceHealthSummary,
    itemCount: allItems.length,
    previousItemCount: existing.items.length,
    freshestPublishedAt: latestItemPublishedAt(allItems),
    now,
    thresholds,
  };
  const gateErrors = publicationGateErrors(gateInput);
  const baseHealthReport = {
    generatedAt: now.toISOString(),
    published: false,
    trigger: {
      event: process.env.FINHOT_TRIGGER_EVENT || 'local',
      schedule: process.env.FINHOT_SCHEDULE || null,
      runId: process.env.FINHOT_RUN_ID || null,
      runCreatedAt: process.env.FINHOT_RUN_CREATED_AT || now.toISOString(),
    },
    thresholds,
    gateErrors,
    // 分阶段耗时。没有它只能看到"整轮变快了"，无法判断是哪一段变快、
    // 也发现不了"某段变快但另一段悄悄变慢"。
    phaseTimings: phase.timings,
    // 知乎开放平台的调用用量（按北京时间自然日累计）。配额 5000/天，这里留档以便核对。
    zhihu: zhihuUsage,
    summary: sourceHealthSummary,
    sources: sourceHealthRecords,
    itemCounts: {
      previous: existing.items.length,
      new: newItems.length,
      candidate: mergedItems.length,
      frontend: allItems.length,
      history: historyItems.length,
      events: eventState.events.length,
    },
    ai: {
      keyConfigured: resolveAnalysisChannels(process.env).length > 0,
      llmConfigured: llmConfig.configured,
      llmActive,
      llmProvider: llmConfig.configured && llmConfig.primary
        ? (llmConfig.primary.baseUrl || llmConfig.primary.name || 'sensenova')
        : null,
      generatedBy: null,
    },
  };
  writeHealthReport(baseHealthReport);
  assertPublicationGate(gateInput);

  const dateStr = beijingDateString(now);
  const macro = await loadAndRefreshMacro(now);
  phase.lap('macro');
  const macroContext = formatMacroContext(macro);
  const aiAnalysis = await generateAIAnalysisWithFallback(allItems, activeEventClusters, existing.aiAnalysis, macroContext);
  phase.lap('llm-analysis');
  const output = {
    date: dateStr,
    generatedAt: now.toISOString(),
    lead: newItems.length > 0
      ? `\u4eca\u65e5\u65b0\u589e ${newItems.length} \u6761\uff0c\u5171 ${allItems.length} \u6761\u7cbe\u9009\u8d44\u8baf`
      : `\u6682\u65e0\u65b0\u589e\uff0c\u5f53\u524d\u5171 ${allItems.length} \u6761\u7cbe\u9009\u8d44\u8baf`,
    items: allItems,
    curationStats,
    sections: buildSections(allItems),
    flashes: buildFlashes(allItems),
    keywordIndex: buildKeywordIndex(allItems),
    sourceHealth: {
      ...publicSourceHealth(sourceHealthSummary, sourceHealthRecords),
      // 与 reports/source-health.json 同源，供线上直接核对各阶段耗时。
      phaseTimings: phase.timings,
    },
    historyStats: {
      itemCount: historyItems.length,
      eventCount: eventState.events.length,
      retentionDays: 90,
    },
    macro: publicMacro(macro),
    aiAnalysis,
  };

  console.error(`\n[done] +${newItems.length} new, total ${allItems.length}`);

  // Write data.js directly — CRITICAL: do NOT rely on shell stdout redirect
  // (`node fetch.js > data.js` truncates the file BEFORE loadExisting() reads it,
  //  which silently disables all incremental dedup logic)
  const lines = [];
  lines.push(`// finhot auto-generated data - powered by RSSHub + financial sources + Zhihu OpenAPI`);
  lines.push(`// Generated: ${now.toISOString()}`);
  lines.push(`// Practitioner value scoring: relevance(30) + impact(25) + evidence(20) + recency(15) + actionability(10)`);
  lines.push(`// Source tier decides the selection gate only (S0 50 / S1 55 / S2 60 / S3 70), not the score.`);
  lines.push(`// P1 model selection: full mode double-scores via LLM (both passes >= FINHOT_LLM_GATE, default 60; displayed = average); any failure falls back to heuristic.\n`);
  // 三个导航常量同时被 data.js 与 data-home.js 写出：抽成变量避免两处各写一份，
  // 否则以后改标签只改一处，首页就会静默用上旧文案。
  const navCategories = [
    { slug: 'featured', label: '\u4eca\u65e5\u7cbe\u9009' },
    { slug: 'insurance', label: '\u4fdd\u9669' },
    { slug: 'privateFundSales', label: '\u79c1\u52df' },
    { slug: 'marketEducation', label: '\u6295\u6559' },
    { slug: 'all', label: '\u5168\u90e8' },
  ];
  const navContentFilters = [
    { slug: 'all', label: '\u5168\u90e8\u5185\u5bb9' },
    { slug: 'official', label: '\u5b98\u65b9\u76d1\u7ba1' },
    { slug: 'products', label: '\u4ea7\u54c1\u52a8\u6001' },
    { slug: 'industry', label: '\u884c\u4e1a\u52a8\u6001' },
    { slug: 'research', label: '\u6df1\u5ea6\u7814\u7a76' },
    { slug: 'flash', label: '\u5feb\u8baf' },
    { slug: 'insights', label: '\u89c2\u70b9' },
    { slug: 'authoritative', label: '\u4ec5\u770b\u6743\u5a01\u6e90' },
  ];
  const navCategoryConfig = {
    regulatory: { slug: 'regulatory', label: '监管政策', tagClass: 'tag-regulatory', accentClass: 'accent-regulatory' },
    products:   { slug: 'products',   label: '产品发布/更新', tagClass: 'tag-products',   accentClass: 'accent-products' },
    industry:   { slug: 'industry',   label: '行业动态',   tagClass: 'tag-industry',   accentClass: 'accent-industry' },
    research:   { slug: 'research',   label: '研究报告',   tagClass: 'tag-research',   accentClass: 'accent-research' },
    insights:   { slug: 'insights',   label: '观点', tagClass: 'tag-insights',   accentClass: 'accent-insights' },
  };
  lines.push(`window.CATEGORIES = ${JSON.stringify(navCategories, null, 2)};\n`);
  lines.push(`window.CONTENT_FILTERS = ${JSON.stringify(navContentFilters, null, 2)};\n`);
  lines.push(`window.CATEGORY_CONFIG = ${JSON.stringify(navCategoryConfig, null, 2)};\n`);
  lines.push(`window.FINHOT_DATA = ${JSON.stringify(output, null, 2)};`);
  // Extract keywordIndex for convenient global access
  lines.push(`window.KEYWORD_INDEX = ${JSON.stringify(output.keywordIndex, null, 2)};`);

  // Persist supporting history first and publish data.js last. A history/event
  // write failure therefore cannot replace the last known-good frontend payload.
  try {
    writeHistoryFiles(historyItems, eventState.events, now.toISOString());
  } catch (error) {
    writeHealthReport({
      ...baseHealthReport,
      historyWriteError: sanitizeError(error),
      ai: {
        keyConfigured: resolveAnalysisChannels(process.env).length > 0,
        requestedMode: process.env.FINHOT_ANALYSIS_MODE || 'full',
        generatedBy: output.aiAnalysis.generatedBy || 'unknown',
        sourceGeneratedBy: output.aiAnalysis.sourceGeneratedBy || output.aiAnalysis.generatedBy || 'unknown',
      },
    });
    throw error;
  }
  // 板块专用精简载荷：先写小文件、再写全量 data.js，
  // 与「data.js 最后发布」的既有约定一致——任何一步失败都不会让首页拿到半份数据。
  const slimHeader = [
    '// finhot auto-generated slim payload - do not edit by hand',
    `// Generated: ${now.toISOString()}`,
  ].join('\n');
  const dailyPayload = {
    date: output.date,
    generatedAt: output.generatedAt,
    lead: output.lead,
    aiAnalysis: output.aiAnalysis,
    // 日报只用这四个字段渲染「原文依据」链接，其余字段一律不带。
    items: slimDailyItems(output),
  };
  const healthPayload = {
    generatedAt: output.generatedAt,
    sourceHealth: output.sourceHealth,
  };
  // 首页载荷必须自带三个导航常量：index.html 从全局读它们，
  // 而首页已经不再加载全量 data.js。
  const homeLines = [
    slimHeader,
    `window.CATEGORIES = ${JSON.stringify(navCategories, null, 2)};`,
    `window.CONTENT_FILTERS = ${JSON.stringify(navContentFilters, null, 2)};`,
    `window.CATEGORY_CONFIG = ${JSON.stringify(navCategoryConfig, null, 2)};`,
    `window.FINHOT_DATA = ${JSON.stringify({
      date: output.date,
      generatedAt: output.generatedAt,
      macro: output.macro,
      items: slimHomeItems(output),
    }, null, 2)};`,
  ];
  fs.writeFileSync(DAILY_FILE, `${slimHeader}\nwindow.FINHOT_DATA = ${JSON.stringify(dailyPayload, null, 2)};\n`, 'utf8');
  fs.writeFileSync(HEALTH_FILE, `${slimHeader}\nwindow.FINHOT_DATA = ${JSON.stringify(healthPayload, null, 2)};\n`, 'utf8');
  fs.writeFileSync(HOME_FILE, `${homeLines.join('\n')}\n`, 'utf8');
  console.error(`[write] data-daily.js ${(fs.statSync(DAILY_FILE).size / 1024).toFixed(1)}KB，data-health.js ${(fs.statSync(HEALTH_FILE).size / 1024).toFixed(1)}KB，data-home.js ${(fs.statSync(HOME_FILE).size / 1024).toFixed(1)}KB`);
  fs.writeFileSync(DATA_FILE, lines.join('\n') + '\n', 'utf8');
  phase.lap('write');
  writeHealthReport({
    ...baseHealthReport,
    published: true,
    gateErrors: [],
    ai: {
      keyConfigured: resolveAnalysisChannels(process.env).length > 0,
      requestedMode: process.env.FINHOT_ANALYSIS_MODE || 'full',
      generatedBy: output.aiAnalysis.generatedBy || 'unknown',
      sourceGeneratedBy: output.aiAnalysis.sourceGeneratedBy || output.aiAnalysis.generatedBy || 'unknown',
    },
  });
  const totalMs = Object.values(phase.timings).reduce((sum, value) => sum + value, 0);
  console.error(`[timing] total ${(totalMs / 1000).toFixed(1)}s :: `
    + Object.entries(phase.timings)
      .sort((a, b) => b[1] - a[1])
      .map(([name, ms]) => `${name} ${(ms / 1000).toFixed(1)}s`)
      .join(' | '));
  console.error(`[write] ${DATA_FILE} written (${allItems.length} items)`);
}

main().catch(e => { console.error(e); process.exit(1); });
