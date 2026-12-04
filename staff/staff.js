// ============================================
// スタッフページ専用スクリプト
// 共通の動き（メニュー・雪・スケジュールのタブ・持ち物チェック・TOPへ戻る）は ../script.js を使う。
// ここではスタッフページにしかない動きだけを扱う。
// ※ ../script.js より後に読み込むこと（setupTablist を使うため）
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initStaffTabs();
  initMtgAccordion();
  initStaffLogout();
});

/* 汎用タブ（東京・横浜チームの 行き / 帰り など）：[data-staff-tabs] を付けた tablist */
function initStaffTabs() {
  if (typeof setupTablist !== 'function') return;
  document.querySelectorAll('[data-staff-tabs]').forEach((tablist) => setupTablist(tablist));
}

/* ============================================
   MTG ページ：始礼・終礼の開閉
   .mtg-header（button）を押すと .mtg-content を開閉する。
   メニューの「始礼 / 終礼」リンクや URL の #shirei / #shurei で開いた状態にする。
   ============================================ */
function initMtgAccordion() {
  const sections = Array.from(document.querySelectorAll('[data-mtg-section]'));
  if (sections.length === 0) return;

  const setOpen = (section, open) => {
    const header = section.querySelector('.mtg-header');
    const content = section.querySelector('.mtg-content');
    if (!header || !content) return;
    section.classList.toggle('is-open', open);
    header.setAttribute('aria-expanded', String(open));
    content.style.maxHeight = open ? `${content.scrollHeight}px` : '0px';
  };

  sections.forEach((section, i) => {
    const header = section.querySelector('.mtg-header');
    const content = section.querySelector('.mtg-content');
    if (!header || !content) return;

    if (!content.id) content.id = `${section.id || `mtg-${i}`}-content`;
    header.setAttribute('aria-controls', content.id);
    setOpen(section, false);

    header.addEventListener('click', () => {
      const open = !section.classList.contains('is-open');
      if (!open) {
        // max-height: none からはアニメーションしないので、いまの高さに戻してから閉じる
        content.style.maxHeight = `${content.scrollHeight}px`;
        void content.offsetHeight;
      }
      setOpen(section, open);
    });

    // 開いた後の高さは中身に任せる（画面幅が変わっても切れないように）
    content.addEventListener('transitionend', () => {
      if (section.classList.contains('is-open')) content.style.maxHeight = 'none';
    });
  });

  const openFromHash = () => {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target && target.hasAttribute('data-mtg-section')) setOpen(target, true);
  };
  openFromHash();
  window.addEventListener('hashchange', openFromHash);

  // 同じハッシュのリンクをもう一度押したとき（hashchange が起きない）も開く
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-mtg-link]');
    if (!link) return;
    const target = document.getElementById(link.dataset.mtgLink);
    if (target) setOpen(target, true);
  });
}

/* ログアウト：セッションのログイン状態を消してパスワード画面に戻す */
function initStaffLogout() {
  document.querySelectorAll('[data-staff-logout]').forEach((button) => {
    button.addEventListener('click', () => {
      try { sessionStorage.removeItem('staffLoggedIn'); } catch (e) { /* 何もしない */ }
      location.reload();
    });
  });
}
