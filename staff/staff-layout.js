/**
 * スタッフページ共通のヘッダー・メニュー・フッター
 * 見た目は公開ページ（assets/layout.js）と同じクラスを使い、../styles.css で表示する。
 *
 * 使い方:
 *   <div id="site-header"></div>   ← ヘッダー＋メニュー
 *   <div id="site-footer"></div>   ← フッター
 *   <script src="staff-layout.js"></script>
 *
 * - メニュー項目は STAFF_PAGES / MTG_DAYS を編集すれば全スタッフページに反映される。
 * - 開閉などの動きは ../script.js の initMenu() が担当する。
 * - MTG ページ（body[data-mtg-page]）では、メニューの先頭にページ内の各ミーティングへのリンクを出す。
 */
(function () {
  const COPYRIGHT_YEAR = 2026;

  const STAFF_PAGES = [
    { file: 'schedule.html', label: '詳細スケジュール' },
    { file: 'items.html', label: 'スタッフ持ち物' },
  ];

  const MTG_DAYS = [
    { n: 1, date: '12/26(土)' },
    { n: 2, date: '12/27(日)' },
    { n: 3, date: '12/28(月)' },
  ];

  const scriptEl = document.currentScript
    || document.querySelector('script[src$="staff-layout.js"]');
  const staffBase = scriptEl ? new URL('.', scriptEl.src).href : '';
  const rootBase = scriptEl ? new URL('..', scriptEl.src).href : '../';
  const assetsBase = `${rootBase}assets/`;

  const currentFile = location.pathname.split('/').pop() || '';
  const isMtgPage = document.body.hasAttribute('data-mtg-page');

  const current = (file) => (file === currentFile ? ' is-active" aria-current="page' : '');

  const logos = (cls) => `
    <img src="${assetsBase}img/logo-beengineer-white.svg" alt="BeEngineer" class="${cls}__logo-been" width="198" height="79">
    <span class="${cls}__cross" aria-hidden="true">×</span>
    <img src="${assetsBase}img/logo-logosland-white.svg" alt="LOGOS LAND" class="${cls}__logo-logos" width="105" height="168">`;

  // MTG ページ：ページ内の各スタッフミーティングへのリンク（[data-mtg-section] の id と data-mtg-label から作る）
  const mtgSections = isMtgPage ? Array.from(document.querySelectorAll('[data-mtg-section][id]')) : [];
  const mtgAnchors = mtgSections.length ? `
        <div class="staff-menu__anchors">
          <p class="site-menu__sub">このページ</p>
          <ul>
            ${mtgSections.map((s) => `<li><a href="#${s.id}" class="staff-menu__anchor" data-mtg-link="${s.id}">${s.dataset.mtgLabel || s.id}</a></li>`).join('')}
          </ul>
        </div>` : '';

  const pageItems = STAFF_PAGES.map((page, i) => `
            <li style="--i:${i}"><a href="${staffBase}${page.file}" class="site-menu__link${current(page.file)}"><span class="site-menu__num">${String(i + 1).padStart(2, '0')}</span><span>${page.label}</span></a></li>`).join('');

  const headerHTML = `
    <header class="site-header" data-site-header>
      <div class="site-header__inner">
        <a href="${staffBase}schedule.html" class="site-header__logos" aria-label="スタッフページ トップへ">${logos('site-header')}</a>
        <span class="staff-tag"><span class="pixel-font">STAFF</span><span class="staff-tag__text">スタッフ専用</span></span>
        <button type="button" class="menu-toggle" id="menu-toggle" aria-controls="site-menu" aria-expanded="false" aria-label="メニューを開く">
          <span class="menu-toggle__bars" aria-hidden="true"><span></span><span></span><span></span></span>
          <span class="menu-toggle__label">MENU</span>
        </button>
      </div>
    </header>

    <div class="site-menu" id="site-menu" hidden>
      <div class="site-menu__backdrop" data-menu-close></div>
      <nav class="site-menu__panel pixel-card" aria-label="スタッフメニュー">
        <p class="site-menu__title"><span class="pixel-font">STAFF MENU</span></p>${mtgAnchors}
        <ol class="site-menu__list staff-menu__list">${pageItems}
            <li style="--i:${STAFF_PAGES.length}"><a href="${rootBase}index.html" class="site-menu__link"><span class="site-menu__num">${String(STAFF_PAGES.length + 1).padStart(2, '0')}</span><span>案内ページ（公開）</span></a></li>
        </ol>
        <div class="site-menu__blog">
          <p class="site-menu__sub">スタッフMTG</p>
          <ul>
            ${MTG_DAYS.map((d) => `<li><a href="${staffBase}mtg-day${d.n}.html" class="site-menu__day${current(`mtg-day${d.n}.html`)}"><b>${d.n}日目</b><small>${d.date}</small></a></li>`).join('')}
          </ul>
        </div>
        <button type="button" class="staff-logout" data-staff-logout>ログアウト</button>
      </nav>
    </div>`;

  const footerHTML = `
    <footer class="site-footer">
      <div class="site-footer__inner">
        <div class="site-footer__brand">
          <div class="site-footer__logos">
            <a href="https://be-engineer.tech/" target="_blank" rel="noopener noreferrer"><img src="${assetsBase}img/logo-beengineer-white.svg" alt="BeEngineer" class="site-footer__logo-been" width="198" height="79" loading="lazy"></a>
            <span class="site-footer__cross" aria-hidden="true">×</span>
            <a href="https://logosland.jp/" target="_blank" rel="noopener noreferrer"><img src="${assetsBase}img/logo-logosland-white.svg" alt="LOGOS LAND" class="site-footer__logo-logos" width="105" height="168" loading="lazy"></a>
          </div>
          <p class="site-footer__tagline">プログラミングキャンプ 2026 冬<br>スタッフ専用ページ（関係者以外への共有はご遠慮ください）</p>
        </div>
        <nav class="site-footer__nav" aria-label="フッターメニュー">
          <ul>
            ${STAFF_PAGES.map((page) => `<li><a href="${staffBase}${page.file}">${page.label}</a></li>`).join('')}
            ${MTG_DAYS.map((d) => `<li><a href="${staffBase}mtg-day${d.n}.html">${d.n}日目 MTG</a></li>`).join('')}
          </ul>
        </nav>
        <p class="site-footer__copy"><small>© ${COPYRIGHT_YEAR} BeEngineer. All Rights Reserved.</small></p>
      </div>
    </footer>`;

  function render() {
    const header = document.getElementById('site-header');
    if (header) header.outerHTML = headerHTML;
    const footer = document.getElementById('site-footer');
    if (footer) footer.outerHTML = footerHTML;
  }

  if (document.readyState === 'loading' && !document.getElementById('site-footer')) {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
