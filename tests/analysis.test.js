'use strict';

const assert = require('assert');
const {
  applyBusinessCuration,
  buildContentTags,
  buildScenarioScores,
  businessCurationStats,
  canonicalizeUrl,
  clusterEvents,
  clipProse,
  normalizeAIAnalysis,
  stableItemId,
} = require('../scripts/analysis');

assert.strictEqual(
  canonicalizeUrl('HTTPS://Example.com/a?utm_source=x&b=2&a=1#top'),
  'https://example.com/a?a=1&b=2',
);
assert.strictEqual(canonicalizeUrl('javascript:alert(1)'), '');
assert.strictEqual(
  stableItemId({ sourceUrl: 'https://example.com/a?utm_source=x' }),
  stableItemId({ sourceUrl: 'https://example.com/a' }),
);
assert.match(stableItemId({ sourceUrl: 'https://example.com/a' }), /^news_[a-f0-9]{12}$/);

const insuranceScores = buildScenarioScores({
  title: '保险公司分红险产品与偿付能力新规',
  summary: '寿险和年金产品调整',
  sourceTier: 'S0',
  scoreBreakdown: { impact: 20, recency: 15 },
});
assert.ok(insuranceScores.insurance.score >= 80);
assert.ok(insuranceScores.marketEducation.score < insuranceScores.insurance.score);
assert.ok(buildScenarioScores({ title: '某科技公司发布手机', summary: '' }).insurance.score <= 20);
assert.deepStrictEqual(
  buildContentTags({ category: 'regulatory', sourceTier: 'S0', evidenceType: 'official_notice' }),
  ['官方监管', '权威源'],
);

const curatedItems = [];
for (let index = 0; index < 30; index += 1) {
  curatedItems.push({
    id: `news_c${String(index).padStart(11, '0')}`,
    title: `测试资讯 ${index}`,
    category: index % 5 === 0 ? 'research' : 'industry',
    sourceTier: index % 7 === 0 ? 'S0' : 'S2',
    evidenceType: index % 6 === 0 ? 'news_flash' : 'financial_media',
    score: 90 - index,
    // 这组夹具测的是栏目归属与下限分配，不是门槛，所以全部标记为过门槛。
    // 生产链路 enrichItem 必然写入该字段（boolean），夹具必须与之一致。
    passesTierGate: true,
    scenarioScores: {
      insurance: { score: index < 8 ? 80 - index : 20, reasons: [] },
      privateFundSales: { score: index >= 8 && index < 18 ? 75 - index : 25, reasons: [] },
      marketEducation: { score: 60, reasons: [] },
    },
  });
}
applyBusinessCuration(curatedItems, 12);
const curatedStats = businessCurationStats(curatedItems);
assert.strictEqual(Object.values(curatedStats.scenes).reduce((sum, count) => sum + count, 0), curatedItems.length);
assert.strictEqual(curatedStats.featured, 12);
assert.ok(curatedStats.scenes.insurance >= 4);
assert.ok(curatedStats.scenes.privateFundSales >= 6);
assert.ok(curatedItems.every(item => ['insurance', 'privateFundSales', 'marketEducation'].includes(item.primaryScene)));
assert.ok(curatedItems.every(item => Array.isArray(item.contentTags) && typeof item.selectedForFeatured === 'boolean'));

const items = [
  { id: 'news_a00000000001', title: '央行发布降息政策通知', summary: '利率政策调整', category: 'regulatory', sourceTier: 'S0', confidence: 'high', score: 92, publishedAt: '2026-07-30T08:00:00Z' },
  { id: 'news_a00000000002', title: '央行降息政策影响债券市场', summary: '利率政策影响', category: 'regulatory', sourceTier: 'S2', confidence: 'medium', score: 83, publishedAt: '2026-07-30T09:00:00Z' },
  { id: 'news_a00000000003', title: '手机厂商推出新品', summary: '消费电子', category: 'industry', sourceTier: 'S2', confidence: 'medium', score: 30, publishedAt: '2026-07-30T10:00:00Z' },
];
const clusters = clusterEvents(items);
assert.ok(clusters.length >= 1);
assert.strictEqual(clusters[0].mainItemId, 'news_a00000000001');
assert.ok(clusters[0].evidenceItemIds.includes('news_a00000000002'));

const fallback = {
  dailySummary: { highlights: [{ text: '规则摘要', evidenceItemIds: ['news_a00000000001'] }] },
  eventChain: { summary: '规则', chains: [] },
  industryImpact: { quadrants: {} },
  weeklyTrends: { summary: '规则', trends: [] },
  insurancePlanner: { summary: '规则', talkingPoints: [] },
  peOperations: { summary: '规则', talkingPoints: [] },
  marketOutlook: { summary: '规则', outlooks: [] },
};
const normalized = normalizeAIAnalysis({
  dailySummary: { highlights: [{ text: '模型摘要', evidenceItemIds: ['bad', 'news_a00000000001'] }] },
  eventChain: { summary: '模型', chains: [{ title: '政策传导', nodes: ['政策', '市场'], causalLink: '待验证', evidenceItemIds: ['news_a00000000001', 'bad'] }] },
  industryImpact: { quadrants: { insurance: { level: 'invalid', items: [{ title: '影响', impact: '说明', suggestion: '建议', evidenceItemIds: ['news_a00000000002'] }] } } },
  weeklyTrends: { trends: [{ topic: '利率', direction: '错误', evidence: '两条资讯', evidenceItemIds: ['news_a00000000001'] }] },
}, items, fallback, 'llm');
assert.strictEqual(normalized.schemaVersion, '2.0');
assert.strictEqual(normalized.generatedBy, 'llm');
assert.deepStrictEqual(normalized.dailySummary.highlights[0].evidenceItemIds, ['news_a00000000001']);
assert.strictEqual(normalized.industryImpact.quadrants.insurance.level, 'none');
assert.strictEqual(normalized.weeklyTrends.trends[0].direction, '平稳');
assert.ok(normalized.eventClusters.length >= 1);

const customClusters = [{ eventId: 'event_stable', mainItemId: 'news_a00000000001', relatedItemIds: ['news_a00000000002'], evidenceItemIds: ['news_a00000000001', 'news_a00000000002'] }];
const customClusterAnalysis = normalizeAIAnalysis({}, items, fallback, 'rules', customClusters);
assert.strictEqual(customClusterAnalysis.eventClusters[0].eventId, 'event_stable');

const noEvidence = normalizeAIAnalysis({
  dailySummary: { highlights: [{ text: '无来源结论', evidenceItemIds: ['invalid'] }] },
  eventChain: { summary: '无来源', chains: [{ title: '无来源', causalLink: '无来源', evidenceItemIds: [] }] },
}, items, fallback, 'llm');
assert.deepStrictEqual(noEvidence.dailySummary.highlights, []);
assert.deepStrictEqual(noEvidence.eventChain.chains, []);

// === cached 复用：证据 id 失效 ≠ 结论无源 ===
// update 每 4 小时跑一次，条目池实测换掉 26%~74%，上一轮已验证的证据 id 大量失效。
// 旧实现按「新生成」的标准把这类条目整条丢掉，四轮后 dailyTakeaway 直接变 null，
// 而 generatedBy 仍标 llm —— 页面看不出失败。复用路径必须保留正文、只清空依据。
const reusedSource = {
  dailyTakeaway: { text: '上一轮已验证的今日主线。', evidenceItemIds: ['rotated_out_1'] },
  dailySummary: { highlights: [
    { text: '证据已轮换的要点', evidenceItemIds: ['rotated_out_2'] },
    { text: '证据仍在的要点', evidenceItemIds: ['news_a00000000001'] },
  ] },
  eventChain: { summary: '串联', chains: [{ title: '链', causalLink: '因', evidenceItemIds: ['rotated_out_3'] }] },
};
const reused = normalizeAIAnalysis(reusedSource, items, fallback, 'llm', undefined, { keepUnsourced: true });
assert.strictEqual(reused.dailyTakeaway.text, '上一轮已验证的今日主线。', '复用时总评正文必须保留');
assert.deepStrictEqual(reused.dailyTakeaway.evidenceItemIds, [], '失效依据必须清空，不能留死 id');
assert.strictEqual(reused.dailySummary.highlights.length, 2, '复用时要点不得因证据失效被丢弃');
assert.deepStrictEqual(reused.dailySummary.highlights[0].evidenceItemIds, []);
assert.deepStrictEqual(reused.dailySummary.highlights[1].evidenceItemIds, ['news_a00000000001'], '仍有效的依据必须保留');
assert.strictEqual(reused.eventChain.chains.length, 1);
assert.strictEqual(reused.unsourcedKept, 3, '诊断计数应为 1 条总评 + 1 条失效要点 + 1 条失效链');

// 不传 keepUnsourced 时行为必须与改动前完全一致：新生成的无源结论照旧丢弃。
const strictAgain = normalizeAIAnalysis(reusedSource, items, fallback, 'llm');
assert.strictEqual(strictAgain.dailyTakeaway, null, '新生成路径不得放宽');
assert.strictEqual(strictAgain.dailySummary.highlights.length, 1, '新生成路径只保留有依据的要点');
assert.strictEqual(strictAgain.eventChain.chains.length, 0);
assert.strictEqual(strictAgain.unsourcedKept, 0);

// 诊断计数不能被 JSON.stringify 带进 data.js，否则前端 schema 会被污染。
assert.ok(!JSON.stringify(reused).includes('unsourcedKept'), '诊断字段必须不可枚举');

const partialParseFailure = normalizeAIAnalysis({
  dailySummary: { highlights: [] },
  eventChain: { summary: '生成失败', chains: [] },
  industryImpact: { quadrants: {} },
  weeklyTrends: { summary: '生成失败', trends: [] },
  insurancePlanner: { summary: '模型保险摘要', talkingPoints: [] },
}, items, fallback, 'llm');
assert.strictEqual(partialParseFailure.eventChain.summary, '规则');
assert.strictEqual(partialParseFailure.weeklyTrends.summary, '规则');
assert.strictEqual(partialParseFailure.insurancePlanner.summary, '模型保险摘要');
assert.strictEqual(partialParseFailure.generatedBy, 'llm');

const cachedFailure = normalizeAIAnalysis({
  generatedBy: 'cached',
  sourceGeneratedBy: 'llm',
  weeklyTrends: { summary: '生成失败', trends: [] },
}, items, fallback, 'llm');
assert.strictEqual(cachedFailure.weeklyTrends.summary, '规则');

// === 补充类内容（UGC）在精选里的占比上限 ===
// UGC 在"从业价值"评分里天然占优（相关性拉满 + 时效靠前，而证据轴只有 0~8 分），
// 实测 6 条知乎内容全进精选、4 条挤进前十。这里锁死它不得盖过 1/6。
const scoreBuilders = (evidenceType, score, base) => Array.from({ length: 40 }, (_, index) => ({
  id: `news_${base}${index}`,
  title: `${base}${index}`,
  evidenceType,
  score: score - index * 0.1,
  category: base === 'u' ? 'insights' : 'regulatory',
  sourceTier: base === 'u' ? 'S3' : 'S0',
  // 这组夹具测的是补充类占比上限，不是门槛，全部标记为过门槛。
  passesTierGate: true,
  scenarioScores: { insurance: { score: base === 'u' ? 80 : 70 }, privateFundSales: { score: 5 }, marketEducation: { score: 5 } },
}));
const mixedPool = [...scoreBuilders('ugc_opinion', 95, 'u'), ...scoreBuilders('official_notice', 60, 'r')];
applyBusinessCuration(mixedPool, 24);
const mixedFeatured = mixedPool.filter(item => item.selectedForFeatured);
assert.strictEqual(mixedFeatured.length, 24);
assert.strictEqual(
  mixedFeatured.filter(item => item.evidenceType === 'ugc_opinion').length,
  4,
  '高分的补充类内容再多，精选占比也不得超过 1/6（24 条里 4 条）',
);
// 被上限挡下的条目不该白占栏目下限名额：其余 20 条仍应被填满。
assert.strictEqual(mixedFeatured.filter(item => item.evidenceType !== 'ugc_opinion').length, 20);

// 兜底：池子里几乎全是补充类内容时必须按分数补齐，不能让精选开天窗。
const ugcOnlyPool = scoreBuilders('ugc_opinion', 80, 'o');
applyBusinessCuration(ugcOnlyPool, 24);
assert.strictEqual(ugcOnlyPool.filter(item => item.selectedForFeatured).length, 24);

// === 宁缺毋滥：过门槛条目不足 limit 时，精选就少几条，绝不退回全量池凑数 ===
// 线上实测 150 条里只有 13 条过门槛，旧实现 `gated.length >= total ? gated : source`
// 会退回全量，把 13 条未过门槛的捞进精选（含 21 分的导流广告）。
{
  const pool = Array.from({ length: 30 }, (_, index) => ({
    id: `news_g${String(index).padStart(11, '0')}`,
    title: `条目 ${index}`,
    evidenceType: 'financial_media',
    category: 'industry',
    sourceTier: 'S2',
    // 只有前 5 条过门槛，其余 25 条明确不过。
    score: index < 5 ? 90 - index : 40,
    passesTierGate: index < 5,
    scenarioScores: { insurance: { score: 70 }, privateFundSales: { score: 5 }, marketEducation: { score: 5 } },
  }));
  applyBusinessCuration(pool, 24);
  const featured = pool.filter(item => item.selectedForFeatured);
  assert.strictEqual(featured.length, 5, '过门槛只有 5 条时，精选必须是 5 条而不是硬凑 24 条');
  assert.ok(featured.every(item => item.passesTierGate === true), '精选里不得出现任何未过门槛的条目');
  assert.ok(pool.filter(item => !item.selectedForFeatured).length === 25, '未过门槛的 25 条必须全部留在精选之外');
}

// 门槛字段缺失（没被评过）同样不得进精选：分数口径不可信。
{
  const unscored = [
    { id: 'news_u00000000001', title: '未评分条目', evidenceType: 'financial_media', category: 'industry', sourceTier: 'S2', score: 95,
      scenarioScores: { insurance: { score: 70 }, privateFundSales: { score: 5 }, marketEducation: { score: 5 } } },
    { id: 'news_u00000000002', title: '已评分条目', evidenceType: 'financial_media', category: 'industry', sourceTier: 'S2', score: 60, passesTierGate: true,
      scenarioScores: { insurance: { score: 70 }, privateFundSales: { score: 5 }, marketEducation: { score: 5 } } },
  ];
  applyBusinessCuration(unscored, 24);
  assert.strictEqual(unscored[0].selectedForFeatured, false, '门槛字段缺失的条目不得进精选');
  assert.strictEqual(unscored[1].selectedForFeatured, true, '过门槛的条目正常入选');
}

// 一条都不过门槛时精选为空，而不是把全量池搬上来。
{
  const nonePassed = Array.from({ length: 10 }, (_, index) => ({
    id: `news_n${String(index).padStart(11, '0')}`,
    title: `低分条目 ${index}`,
    evidenceType: 'financial_media',
    category: 'industry',
    sourceTier: 'S3',
    score: 30,
    passesTierGate: false,
    scenarioScores: { insurance: { score: 70 }, privateFundSales: { score: 5 }, marketEducation: { score: 5 } },
  }));
  applyBusinessCuration(nonePassed, 24);
  assert.strictEqual(nonePassed.filter(item => item.selectedForFeatured).length, 0, '零条过门槛时精选必须为空');
}

// 过门槛条目充足时，行为与旧实现一致：仍按 limit 选满。
{
  const plenty = Array.from({ length: 40 }, (_, index) => ({
    id: `news_p${String(index).padStart(11, '0')}`,
    title: `达标条目 ${index}`,
    evidenceType: 'financial_media',
    category: 'industry',
    sourceTier: 'S0',
    score: 90 - index,
    passesTierGate: true,
    scenarioScores: { insurance: { score: 70 }, privateFundSales: { score: 5 }, marketEducation: { score: 5 } },
  }));
  applyBusinessCuration(plenty, 24);
  assert.strictEqual(plenty.filter(item => item.selectedForFeatured).length, 24, '够格条目充足时仍选满 limit');
}

// === 今日主线（dailyTakeaway）===

// LLM 给出正文且有原文支撑时保留，无效 ID 剔除。
const withTakeaway = normalizeAIAnalysis({
  dailyTakeaway: {
    text: '央行降息落地后债市先反应，银行理财与保险负债端成本预期同步下修。',
    evidenceItemIds: ['news_a00000000001', 'news_a00000000002', 'bad'],
  },
}, items, fallback, 'llm');
assert.ok(withTakeaway.dailyTakeaway.text.length > 0);
assert.deepStrictEqual(withTakeaway.dailyTakeaway.evidenceItemIds, ['news_a00000000001', 'news_a00000000002']);

// 没有原文支撑的总评等于无源结论，LLM 模式下必须整条丢弃。
const unsourcedTakeaway = normalizeAIAnalysis({
  dailyTakeaway: { text: '今日主线分散，各板块方向不一。', evidenceItemIds: ['invalid'] },
}, items, fallback, 'llm');
assert.strictEqual(unsourcedTakeaway.dailyTakeaway, null, 'LLM 总评缺原文支撑时必须丢弃');

// 超长正文要在句末收尾：说到一半被切断，读起来像页面出错。
const longTakeaway = normalizeAIAnalysis({
  dailyTakeaway: { text: '甲。'.repeat(130), evidenceItemIds: ['news_a00000000001'] },
}, items, fallback, 'llm');
assert.ok(longTakeaway.dailyTakeaway.text.length <= 180);
assert.ok(longTakeaway.dailyTakeaway.text.endsWith('。'), '截断必须落在句末标点');

// 空正文与非对象容器不产生空壳区块。
assert.strictEqual(normalizeAIAnalysis({ dailyTakeaway: { text: '   ' } }, items, fallback, 'llm').dailyTakeaway, null);
assert.strictEqual(normalizeAIAnalysis({ dailyTakeaway: [] }, items, fallback, 'llm').dailyTakeaway, null);

// 规则兜底拼不出真正的串联，所以这条不许有 fallback 版本。
assert.strictEqual(normalizeAIAnalysis({}, items, fallback, 'rules').dailyTakeaway, null, '规则模式不生成总评');

// clipProse：断点太靠前时宁可硬截，也不返回只剩半句主语的片段。
assert.strictEqual(clipProse('甲'.repeat(200), 180).length, 180, '无标点长文按长度硬截');
assert.strictEqual(clipProse('短句。', 180), '短句。', '未超长时原样返回');
assert.strictEqual(clipProse('甲'.repeat(120) + '。' + '乙'.repeat(120), 180).endsWith('。'), true);

console.log('analysis tests passed');
