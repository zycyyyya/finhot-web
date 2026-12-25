'use strict';

/**
 * 数据热更新：Service Worker 后台校验发现数据文件变了，通知页面重新加载并重渲染。
 *
 * 为什么需要它：stale-while-revalidate 会先把缓存里的旧内容返回给页面，
 * 新内容只在后台写回缓存 —— 页面已经渲染完了，没人告诉它数据变了。
 * 结果就是关机第二天打开看到的还是昨天的东西，只能强制刷新，
 * 而强制刷新会绕过全部缓存，在 GitHub Pages 这条链路上要等很久。
 *
 * 用法（每个页面各自声明自己的数据文件与重渲染回调）：
 *   FinhotDataRefresh.listen({
 *     file: 'data-home.js',
 *     onData: function () { applyData(window.FINHOT_DATA); }
 *   });
 */
(function () {
  var inFlight = false;

  function basename(url) {
    try {
      return new URL(url, window.location.href).pathname.split('/').pop();
    } catch (error) {
      return '';
    }
  }

  /**
   * 重新执行数据脚本。
   *
   * 查询串只是为了让浏览器把这次请求当成新请求；SW 的 normalize() 会去掉查询串，
   * 所以不会把缓存打散，命中的仍是那个刚被后台更新过的缓存键。
   */
  function reloadScript(file, onData) {
    var script = document.createElement('script');
    script.src = file + '?finhotRefresh=' + Date.now();
    script.onload = function () {
      script.remove();
      inFlight = false;
      onData();
    };
    script.onerror = function () {
      // 加载失败就保持当前内容：宁可停在旧数据，也不要把页面清空。
      script.remove();
      inFlight = false;
    };
    document.head.appendChild(script);
  }

  function listen(options) {
    if (!options || !options.file || typeof options.onData !== 'function') return;
    if (!('serviceWorker' in navigator)) return;

    navigator.serviceWorker.addEventListener('message', function (event) {
      var payload = event && event.data;
      if (!payload || payload.type !== 'finhot-data-updated') return;
      // SW 通知的是绝对 URL，页面声明的是文件名：按 basename 对齐。
      if (basename(payload.url) !== options.file) return;
      // 连续通知只跑一次，避免重复重渲染把列表来回重置。
      if (inFlight) return;
      inFlight = true;
      reloadScript(options.file, options.onData);
    });
  }

  window.FinhotDataRefresh = { listen: listen };
})();
