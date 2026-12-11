'use strict';

// === 慧保天下数据源 ===
// 保险垂直新媒体，覆盖政策解读、公司动态、行业动态、人物、互联网+
// 直接抓取官网 HTML，无反爬，结构规律
//
// 列表页：http://www.huibaoxian.com.cn//htm/{cat}/list_6_{page}.html
// 详情页：http://www.huibaoxian.com.cn//htm/{cat}/YYYYMMDD/{id}.html
// 栏目：kb(行业动态) yc(政策解读) pc(公司动态) cj(人物) qc(互联网+)

const https = require('https');
const http = require('http');
const { canonicalizeUrl } = require('./analysis');
const { normalizePublishedAt, normalizeTitle } = require('./core');
const { buildSourceHealth, sanitizeError } = require('./health');

const BASE_URL = 'http://www.huibaoxian.com.cn';
const REQUEST_TIMEOUT_MS = 15000;
const MAX_RETRIES = 2;
const MAX_ITEMS_PER_CATEGORY = 12; // 每栏目最多收录条数
const MAX_PAGES_PER_CATEGORY = 2;  // 每栏目最多抓几页

const CATEGORIES = [
  { code: 'kb', name: '行业动态', mapped: 'industry' },
  { code: 'yc', name: '政策解读', mapped: 'regulatory' },
  { code: 'pc', name: '公司动态', mapped: 'industry' },
  { code: 'cj', name: '人物',     mapped: 'insights' },
  { code: 'qc', name: '互联网+',  mapped: 'insights' },
];

/** 标题级营销/广告过滤关键词 */
const AD_TITLE_PATTERNS = [
  /扫码[领取关注]/,
  /限时.*抢购/,
  /免费领取/,
  /福利.*送/,
  /点击.*领取/,
  /文末.*入口/,
  /预约.*咨询/,
  /立即.*购买/,
  /爆款.*推荐/,
  /抄作业/,
  /闭眼入/,
  /薅羊毛/,
  /必买.*\d+款/,
  /这本.*工具书.*告诉你答案/,  // 图书推广
  /这本.*不可多得.*书/,         // 图书推广
  /必读.*推荐.*书/,             // 课程/图书推广
  /扫描.*二维码/,               // 引流
];

function isAdByTitle(title) {
  if (!title) return false;
  const t = title.toLowerCase();
  return AD_TITLE_PATTERNS.some(p => p.test(t));
}

function fetchText(url, retries = MAX_RETRIES) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https:') ? https : http;
    const req = client.get(url, { timeout: REQUEST_TIMEOUT_MS }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return fetchText(res.headers.location, retries).then(resolve, reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode}`));
      }
      let data = '';
      res.setEncoding('utf8');
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => resolve(data));
    });
    req.on('error', (err) => {
      if (retries > 0) {
        setTimeout(() => fetchText(url, retries - 1).then(resolve, reject), 1000);
      } else {
        reject(err);
      }
    });
    req.on('timeout', () => {
      req.destroy();
      if (retries > 0) {
        setTimeout(() => fetchText(url, retries - 1).then(resolve, reject), 1000);
      } else {
        reject(new Error('timeout'));
      }
    });
  });
}

/** 从列表页 HTML 提取文章条目 */
function parseListPage(html, categoryCode) {
  const items = [];
  // 匹配 <dl> ... </dl> 块
  const dlRegex = /<dl[\s\S]*?<\/dl>/gi;
  let dlMatch;
  while ((dlMatch = dlRegex.exec(html)) !== null) {
    const block = dlMatch[0];
    // 提取标题链接（先去掉 <b> 标签简化匹配）
    const simplifiedBlock = block.replace(/<b>/gi, '').replace(/<\/b>/gi, '');
    const linkMatch = simplifiedBlock.match(/<h3>.*?<a\s+href="([^"]+)"[^>]*>(.*?)<\/a>/i);
    if (!linkMatch) continue;
    let link = linkMatch[1];
    const title = linkMatch[2].trim();
    if (!title || isAdByTitle(title)) continue;

    // 补全链接
    if (link.startsWith('//')) link = 'http:' + link;
    else if (link.startsWith('/')) link = BASE_URL + link;
    else if (!link.startsWith('http')) link = BASE_URL + '/' + link;

    // 提取日期（从链接路径解析）
    const dateMatch = link.match(/\/htm\/[a-z]+\/(\d{4})(\d{2})(\d{2})\//);
    const dateStr = dateMatch ? `${dateMatch[1]}-${dateMatch[2]}-${dateMatch[3]}` : '';

    // 提取摘要
    const summaryMatch = block.match(/<dd[\s\S]*?<p>([\s\S]*?)<\/p>/i);
    const summary = summaryMatch ? stripHtml(summaryMatch[1]).trim() : '';

    items.push({ link, title, dateStr, summary, categoryCode });
  }
  return items;
}

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

/** 从详情页 HTML 提取正文 */
function parseArticlePage(html) {
  // 标题（备用）
  const titleMatch = html.match(/<div\s+class="hl_c_title"[\s\S]*?<h2>([\s\S]*?)<\/h2>/i);
  const title = titleMatch ? stripHtml(titleMatch[1].replace(/<i[^>]*>[\s\S]*?<\/i>/gi, '')).trim() : '';

  // 发布时间
  const timeMatch = html.match(/<div\s+class="hl_c_twid"[\s\S]*?(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2})/);
  const publishedAt = timeMatch ? timeMatch[1] : '';

  // 导语/摘要
  const summaryMatch = html.match(/<div\s+class="hl_c_wcid"[\s\S]*?>([\s\S]*?)<\/div>/i);
  const summary = summaryMatch ? stripHtml(summaryMatch[1]).trim() : '';

  // 正文
  const bodyMatch = html.match(/<div\s+class="hl_body"[\s\S]*?>([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<div\s+class="content_right"/i);
  let content = '';
  if (bodyMatch) {
    content = stripHtml(bodyMatch[1]);
  } else {
    // 降级：直接找 hl_body
    const fallback = html.match(/<div\s+class="hl_body"[\s\S]*?>([\s\S]*?)<\/div>/i);
    if (fallback) content = stripHtml(fallback[1]);
  }

  return { title, publishedAt, summary, content };
}

/**
 * 由列表页条目 + 详情页解析结果组装站点内部条目结构。
 *
 * 字段名必须与 RSSHub / 知乎等其它来源对齐，否则会静默损坏下游：
 * - 链接字段叫 `sourceUrl`（不是 link）——`stableItemId()`、跨源去重集合
 *   `existingUrls`、以及 `assertDataQuality()` 的 ID 校验都只读 `sourceUrl`。
 *   用错名字会让 `stableItemId()` 返回空串，进而让整个 fetch 进程在数据质检处
 *   抛错退出（CI 表现为 "Fetch and validate data" 步骤失败）。
 * - 摘要字段叫 `summary`（不是 excerpt）——`isFinanceRelated()`、相关性评分与
 *   前端展示都读 `summary`。
 *
 * @returns {object|null} 链接无法规范化时返回 null，由调用方丢弃。
 */
function buildItem(entry, parsed, cat, extraOriginal) {
  const sourceUrl = canonicalizeUrl(entry.link);
  if (!sourceUrl) return null;
  const linkId = entry.link.match(/(\d+)\.html$/)?.[1] || Math.random().toString(36).slice(2);
  const rawDate = parsed.publishedAt || entry.dateStr;
  // 必须传**原始字符串**给 normalizePublishedAt，不能先 new Date()：
  // 慧保天下的原文是北京时间无时区串（详情页形如 `2026-10-21 11:56`），
  // 先 new Date() 会按运行时 TZ 解析（CI=UTC、本机=+08:00），
  // 导致同一条新闻两次采集相差 8 小时。normalizePublishedAt 内部会显式按 +08:00 处理。
  //
  // 注意：源站返回的 `2026-10-21 11:56` 是**发布当天的北京墙上时钟**，
  // 换算成绝对时刻是 `2026-10-21T03:56:00.000Z` —— 不是 11:56Z。
  // 早期版本在 CI(UTC) 下存成 `11:56Z`，渲染回北京成了 19:56（未来时间），
  // 导致这类条目霸占列表首位。
  const publishedAt = normalizePublishedAt(rawDate) || new Date().toISOString();
  return {
    id: `huibaoxian_${linkId}`,
    title: normalizeTitle(parsed.title || entry.title),
    sourceUrl,
    publishedAt,
    sourceName: '慧保天下',
    category: cat.mapped,
    tier: 'S2',
    evidenceType: 'financial_media',
    summary: (parsed.summary || entry.summary || parsed.content || '').slice(0, 280),
    contentTags: [],
    scoreDetails: {},
    score: 0,
    original: Object.assign({ huibaoxianCategory: cat.name }, extraOriginal || {}),
  };
}

/**
 * 极简并发闸门：限制同时在途的请求数。
 *
 * 慧保天下是 5 栏目 × (1 列表页 + 最多 12 详情页) ≈ 65 次串行 HTTP。
 * 全量并发会一次性打出 60 个请求，对一个小型站点太粗暴；限制成 8 并发
 * 既把 65 次往返压成几轮，又不会把对方打挂。
 */
function createLimiter(limit) {
  const max = Number.isInteger(limit) && limit > 0 ? limit : 8;
  let active = 0;
  const queue = [];
  const next = () => {
    if (active >= max || queue.length === 0) return;
    active += 1;
    const { task, resolve, reject } = queue.shift();
    Promise.resolve()
      .then(task)
      .then(resolve, reject)
      .finally(() => { active -= 1; next(); });
  };
  return task => new Promise((resolve, reject) => {
    queue.push({ task, resolve, reject });
    next();
  });
}

const DETAIL_CONCURRENCY = 8;

/**
 * 抓一个栏目的条目。
 *
 * 并发化要点：**条目集合必须与串行版本完全一致**。
 * 串行版本是"逐条取详情、够数就 break"，而 buildItem 是否返回 null 只取决于
 * `canonicalizeUrl(entry.link)`，与详情页内容无关。因此可以先按 link 过滤掉
 * 必然产不出条目的 entry，再一次性取够 `maxItems - results.length` 条并发抓详情，
 * 最后按列表页原顺序组装 —— 抓到的详情页集合与串行版本逐个相同，顺序也不变。
 */
async function fetchCategory(cat, maxItems, maxPages, limit, getText) {
  const results = [];
  let page = 1;
  let consecutiveEmpty = 0;

  while (results.length < maxItems && page <= maxPages && consecutiveEmpty < 2) {
    const listUrl = page === 1
      ? `${BASE_URL}/htm/${cat.code}/`
      : `${BASE_URL}/htm/${cat.code}/list_6_${page}.html`;

    try {
      // 列表页也走同一个闸门：否则会出现「5 个栏目列表页 + 8 个详情页」= 13 个并发请求，
      // 闸门名义上限 8 实际并不成立，对一个小型站点太粗暴。
      const html = await limit(() => getText(listUrl));
      const entries = parseListPage(html, cat.code);
      if (entries.length === 0) {
        consecutiveEmpty++;
      } else {
        consecutiveEmpty = 0;
        // 先剔除必然产不出条目的 entry（canonicalizeUrl 失败），再按剩余名额截断。
        const usable = entries.filter(entry => Boolean(canonicalizeUrl(entry.link)));
        const needed = usable.slice(0, Math.max(0, maxItems - results.length));
        const settled = await Promise.all(needed.map(entry => limit(async () => {
          try {
            const detail = await getText(entry.link);
            return { entry, parsed: parseArticlePage(detail) };
          } catch (detailErr) {
            // 详情页失败不阻塞，用列表页信息兜底
            return {
              entry,
              parsed: { title: entry.title, publishedAt: entry.dateStr, summary: entry.summary, content: '' },
              detailError: sanitizeError(detailErr),
            };
          }
        })));
        for (const { entry, parsed, detailError } of settled) {
          const item = buildItem(entry, parsed, cat, detailError ? { detailError } : undefined);
          if (item) results.push(item);
        }
      }
    } catch (err) {
      consecutiveEmpty++;
    }
    page++;
  }

  return results;
}

/**
 * 按 `sourceUrl` 去重：同一篇文章会在多个栏目重复出现。
 * 必须读 sourceUrl（构建后的条目已不带 link），字段写错会把所有条目判为同一条，
 * 表现为"抓了 50 条只留 1 条"。
 */
function dedupeBySourceUrl(items) {
  const seen = new Set();
  const unique = [];
  for (const item of Array.isArray(items) ? items : []) {
    if (item && item.sourceUrl && !seen.has(item.sourceUrl)) {
      seen.add(item.sourceUrl);
      unique.push(item);
    }
  }
  return unique;
}

async function fetchHuibaoxian(options = {}) {
  const startedAt = Date.now();
  const maxItems = options.maxItemsPerCategory || MAX_ITEMS_PER_CATEGORY;
  const maxPages = options.maxPagesPerCategory || MAX_PAGES_PER_CATEGORY;
  const limit = createLimiter(options.concurrency || DETAIL_CONCURRENCY);
  // 注入点：测试用它把网络换成确定性桩，从而真正比对「串行 vs 并发」的产出。
  const getText = options.fetchText || fetchText;
  const allItems = [];
  const errors = [];

  // 5 个栏目互相独立，并发抓；结果仍按 CATEGORIES 原顺序拼接，
  // 因此 dedupeBySourceUrl 的"先出现者胜"与串行版本完全一致。
  const settled = await Promise.all(CATEGORIES.map(async cat => {
    try {
      return { items: await fetchCategory(cat, maxItems, maxPages, limit, getText) };
    } catch (err) {
      return { items: [], error: sanitizeError(err) };
    }
  }));
  settled.forEach(({ items, error }) => {
    allItems.push(...items);
    if (error) errors.push(error);
  });

  const unique = dedupeBySourceUrl(allItems);

  const health = buildSourceHealth(
    { sourceName: '慧保天下', tier: 'S2', category: 'industry', transport: 'scraper' },
    {
      items: unique,
      rawItemCount: allItems.length,
      acceptedItemCount: unique.length,
      success: errors.length === 0,
      errorSummary: errors.join('; '),
      // 之前漏传 durationMs，这个源在 sourceHealth 里一直是 0 —— 最大的观测盲区。
      durationMs: Date.now() - startedAt,
    }
  );
  return { items: unique, health };
}

module.exports = {
  fetchHuibaoxian,
  AD_TITLE_PATTERNS,
  buildItem,
  dedupeBySourceUrl,
  isAdByTitle,
  parseListPage,
  parseArticlePage,
};
