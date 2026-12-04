// ============================================================
// スタッフ詳細スケジュール描画
// ============================================================
// データの編集 → staff/schedule-data.js
//
// 公開ページ（assets/schedule.js）と同じ .schedule-table で描画するので、
// PC は表、SP は1行ずつのカードになる（見た目は ../styles.css）。
// タブの切り替え・当日タブの自動選択は ../script.js の initScheduleTabs() が担当する。
// ============================================================

(function () {
  'use strict';

  function buildRow(item) {
    var cls = /授業|朝活/.test(item.activity) ? ' class="is-class"' : '';
    return (
      '<tr' + cls + '>' +
      '<td class="schedule-table__time">' + item.time + '</td>' +
      '<td class="schedule-table__place">' + item.location + '</td>' +
      '<td class="schedule-table__activity">' + item.activity + '</td>' +
      '<td class="schedule-table__note">' + (item.note || '') + '</td>' +
      '</tr>'
    );
  }

  function buildPanel(day, index) {
    return (
      '<div class="schedule-panel" id="staff-' + day.id + '" role="tabpanel" aria-labelledby="tab-staff-' + day.id + '"' +
      (index === 0 ? '' : ' hidden') + '>' +
      '<table class="schedule-table">' +
      '<thead><tr><th scope="col">時刻</th><th scope="col">場所（教室）</th><th scope="col">内容</th><th scope="col">担当・備考</th></tr></thead>' +
      '<tbody>' + day.items.map(buildRow).join('') + '</tbody>' +
      '</table>' +
      '</div>'
    );
  }

  function renderStaffSchedule() {
    var container = document.querySelector('[data-staff-schedule-panels]');
    var days = window.STAFF_SCHEDULE_DAYS;
    if (!container || !Array.isArray(days) || days.length === 0) return;

    container.innerHTML = days.map(buildPanel).join('');
  }

  renderStaffSchedule();
})();
