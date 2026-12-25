'use strict';

/**
 * 来源健康卡片渲染器。
 *
 * 必须可重入：Service Worker 后台校验发现 data-health.js 变了会通知本页，
 * 页面重新执行数据脚本后要拿新数据再渲染一遍，而不是停在旧内容上。
 *
 * 用法：HealthBoard.render(window.FINHOT_DATA)
 */
(function () {
  function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  }

  function formatBeijing(value) {
    const date = value ? new Date(value) : null;
    if (!date || Number.isNaN(date.getTime())) return '更新时间未知';
    return `更新时间：${new Intl.DateTimeFormat('zh-CN', {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date)}`;
  }

  function render(data) {
    const health = data && data.sourceHealth;
    if (!health || typeof health !== 'object') return;

    const statusMap = {
      healthy: { label: '健康', className: 'health-status-healthy' },
      degraded: { label: '降级', className: 'health-status-degraded' },
      unavailable: { label: '不可用', className: 'health-status-unavailable' },
    };
    const status = statusMap[health.status] || { label: '未知', className: 'health-status-unknown' };
    const statusElement = document.getElementById('health-status');
    if (statusElement) {
      statusElement.textContent = status.label;
      statusElement.className = `health-status ${status.className}`;
    }

    const total = Number.isFinite(health.totalSources) ? health.totalSources : 0;
    const usable = Number.isFinite(health.usableSources) ? health.usableSources : 0;
    const failed = Number.isFinite(health.failedSources) ? health.failedSources : 0;
    const stale = Number.isFinite(health.staleSources) ? health.staleSources : 0;
    const fetchLimitReached = Number.isFinite(health.fetchLimitReachedSources) ? health.fetchLimitReachedSources : 0;
    const coverage = Number.isFinite(health.coverageRate) ? Math.round(health.coverageRate * 100) : 0;
    const problemNames = Array.isArray(health.sources)
      ? health.sources.filter(source => !source.usable).map(source => String(source.sourceName || '')).filter(Boolean).slice(0, 5)
      : [];

    setText('health-updated', formatBeijing(health.generatedAt || data.generatedAt));
    setText('health-coverage', `${coverage}%`);
    setText('health-usable', `${usable}/${total}`);
    setText('health-failed', String(failed));
    setText('health-stale', String(stale));
    setText('health-limit-reached', String(fetchLimitReached));
    const limitNames = Array.isArray(health.sources)
      ? health.sources.filter(source => source.fetchLimitReached).map(source => String(source.sourceName || '')).filter(Boolean).slice(0, 5)
      : [];
    const notes = [];
    if (problemNames.length > 0) notes.push(`当前需关注来源：${problemNames.join('、')}`);
    if (limitNames.length > 0) notes.push(`可能仍有更多条目的来源：${limitNames.join('、')}`);
    setText('health-detail', notes.length > 0
      ? `${notes.join('；')}。页面不展示内部错误详情。`
      : '全部已记录来源均可用且未触及单源抓取上限；重要事实仍应以原始披露为准。');
  }

  window.HealthBoard = { render };

  // 首次加载直接渲染一次：about.html 用 defer 引入本脚本，DOM 已就绪。
  render(window.FINHOT_DATA || {});
})();
