// ============================================================
// 東京・横浜チーム 行き帰りスケジュール（描画）
// ============================================================
// データの編集 → staff/tokyo-travel-data.js
// 行き / 帰り のタブ切り替えは staff.js の initStaffTabs() が担当する。
// ============================================================

(function () {
  'use strict';

  function buildTable(section) {
    if (!section || !Array.isArray(section.items)) return '';

    var rows = section.items.map(function (item) {
      return (
        '<tr>' +
        '<td class="travel-table__time">' + item.time + '</td>' +
        '<td class="travel-table__detail">' + item.detail + '</td>' +
        '<td class="travel-table__note">' + (item.note || '') + '</td>' +
        '</tr>'
      );
    }).join('');

    return (
      '<table class="travel-table">' +
      '<thead><tr>' +
      '<th scope="col">時間</th><th scope="col">移動詳細</th><th scope="col">備考</th>' +
      '</tr></thead>' +
      '<tbody>' + rows + '</tbody>' +
      '</table>'
    );
  }

  function renderSection(key) {
    var container = document.querySelector('[data-travel-schedule="' + key + '"]');
    var section = window.TOKYO_TRAVEL_SCHEDULE && window.TOKYO_TRAVEL_SCHEDULE[key];
    if (!container || !section) return;

    var header =
      '<p class="travel-head">' +
      '<span class="travel-head__date">' + section.dateLabel + '</span>' +
      '<span class="travel-head__direction">' + section.directionLabel + '</span>' +
      '<span class="travel-head__train">' + section.trainLabel + '</span>' +
      '</p>';

    container.innerHTML = header + buildTable(section);
  }

  function renderAll() {
    renderSection('outbound');
    renderSection('return');
  }

  window.renderTokyoTravelSchedule = renderAll;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderAll);
  } else {
    renderAll();
  }
})();
