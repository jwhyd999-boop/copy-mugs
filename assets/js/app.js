/* ============================================================
   COPY / كوبي — app.js
   ============================================================ */
(function () {
  'use strict';

  const D = window.COPY;
  const P = D.products;
  const C = D.categories;
  const WA = () => D.brand.whatsapp;

  /* ---------------- helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const money = n => new Intl.NumberFormat('en-US').format(n) + (lang() === 'ar' ? ' ج.م' : ' EGP');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = f => !f ? 'assets/img/ph-product.svg' : (/^(https?:)?\/\/|^assets\//.test(f) ? f : 'assets/img/' + f);
  const lang = () => localStorage.getItem('copy_lang') || 'ar';
  const L = () => D.i18n[lang()];
  const t = k => (L()[k] !== undefined ? L()[k] : (D.i18n.ar[k] || k));
  const catById = id => C.find(c => c.id === id);
  const prodById = id => P.find(p => p.id === id);
  const catName = c => lang() === 'ar' ? c.ar : c.en;
  const prodName = p => lang() === 'ar' ? p.ar : p.en;
  const prodDesc = p => lang() === 'ar' ? p.descAr : p.descEn;
  const prodSpecs = p => lang() === 'ar' ? p.specsAr : p.specsEn;
  const sizeLabel = s => lang() === 'ar' ? s.ar : s.en;
  const priceOf = (p, sizeIdx) => p.price + ((p.sizes && p.sizes[sizeIdx] && p.sizes[sizeIdx].add) || 0);

  /* ---------------- icons ---------------- */
  const I = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1.2 11.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.86.5 3.6 1.44 5.1L2 22l5.2-1.6a9.9 9.9 0 0 0 4.84 1.24c5.44 0 9.84-4.4 9.84-9.84C21.88 6.4 17.48 2 12.04 2Zm0 17.94c-1.5 0-2.96-.4-4.24-1.16l-.3-.18-3.08.94.94-3-.2-.32a8.1 8.1 0 0 1-1.24-4.32c0-4.5 3.66-8.16 8.16-8.16s8.16 3.66 8.16 8.16-3.66 8.04-8.2 8.04Zm4.5-6.08c-.24-.12-1.46-.72-1.68-.8-.22-.08-.38-.12-.54.12s-.62.8-.76.96c-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.44-1.34-1.68-.14-.24-.02-.38.1-.5.12-.12.26-.3.38-.46.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.24 1.02.38 1.38.5.58.18 1.1.16 1.52.1.46-.06 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4.5 4.5L19 7"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="4" width="18" height="4.4" rx="1.6"/><rect x="3" y="10.3" width="18" height="4.4" rx="1.6"/><rect x="3" y="16.6" width="18" height="4.4" rx="1.6"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3Z"/><path d="m9 12 2.2 2.2L15.5 10"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.4L19.5 10l-5.6 1.6L12 17l-1.9-5.4L4.5 10l5.6-1.6L12 3Z"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.8 0-1.6-1.6-1.9-1.6-3.2 0-.9.7-1.6 1.7-1.6H16a5 5 0 0 0 5-5C21 6 17 3 12 3Z"/><circle cx="8" cy="9" r="1.2" fill="currentColor"/><circle cx="12" cy="7" r="1.2" fill="currentColor"/><circle cx="7.5" cy="13" r="1.2" fill="currentColor"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16v9H4zM3 7.5h18V11H3zM12 7.5V20"/><path d="M12 7.5S10.5 3.5 8.4 4.4C6.6 5.2 8 7.5 12 7.5Zm0 0s1.5-4 3.6-3.1C17.4 5.2 16 7.5 12 7.5Z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".9" fill="currentColor"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.4h2.5l.4-2.9h-2.9V8.9c0-.8.2-1.4 1.4-1.4h1.5V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8v2.9h2.5V21h3Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3h-2.6v11.3a2.4 2.4 0 1 1-1.9-2.3V9.3A5.1 5.1 0 1 0 16.6 14V8.5a5.4 5.4 0 0 0 3.2 1V6.9a3.2 3.2 0 0 1-3.3-3.2V3Z"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m4 11 8-7 8 7v9H4z"/><path d="M9.5 20v-6h5v6"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.6"/></svg>'
  };

  /* ---------------- cart ---------------- */
  const cartKey = 'copy_cart';
  function getCart() { try { return JSON.parse(localStorage.getItem(cartKey)) || []; } catch (e) { return []; } }
  function setCart(c) { localStorage.setItem(cartKey, JSON.stringify(c)); paintCount(); }
  const couponKey = 'copy_coupon';
  function getCoupon() { try { return JSON.parse(localStorage.getItem(couponKey) || 'null'); } catch (e) { return null; } }
  function setCoupon(c) { if (c) localStorage.setItem(couponKey, JSON.stringify(c)); else localStorage.removeItem(couponKey); }
  function discountValue() { const c = getCoupon(); return c && c.discount ? Math.min(Number(c.discount), cartTotal()) : 0; }
  function netTotal() { return Math.max(0, cartTotal() - discountValue()); }

  function cartCount() { return getCart().reduce((s, i) => s + i.qty, 0); }
  function cartTotal() { return getCart().reduce((s, i) => { const p = prodById(i.id); return p ? s + priceOf(p, i.size || 0) * i.qty : s; }, 0); }
  function addToCart(id, size, qty) {
    const c = getCart();
    const key = c.find(i => i.id === id && (i.size || 0) === (size || 0));
    if (key) key.qty += qty; else c.push({ id, size: size || 0, qty: qty || 1 });
    setCart(c);
  }
  function paintCount() {
    const n = cartCount();
    $$('.icon-btn__count').forEach(el => { el.textContent = n; el.classList.toggle('on', n > 0); });
    const mc = $('#mbarCart');
    if (mc) mc.textContent = n ? '(' + n + ')' : '';
  }

  /* ---------------- toast ---------------- */
  let toastTimer;
  function toast(msg) {
    let el = $('#toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
    el.innerHTML = '<span>' + I.check + esc(msg) + '</span>';
    requestAnimationFrame(() => el.classList.add('on'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('on'), 2200);
  }

  /* ---------------- chrome: header / footer ---------------- */
  function navLinks() {
    return [
      { href: 'index.html', k: 'navHome' },
      { href: 'shop.html', k: 'navShop' },
      { href: 'about.html', k: 'navAbout' },
      { href: 'contact.html', k: 'navContact' }
    ];
  }

  const mugIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h11v7a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V7Z"/><path d="M16 8.5h1.6a2.9 2.9 0 0 1 0 5.8H16"/><path d="M4 21h13"/></svg>';

  const socialIcon = id => ({ whatsapp: I.wa, instagram: I.instagram, facebook: I.facebook, tiktok: I.tiktok }[id] || I.globe);

  function renderHeader() {
    const host = $('#site-header'); if (!host) return;
    const page = document.body.dataset.page || '';
    const socials = D.brand.socials.filter(s => s.href).map(s =>
      `<a href="${esc(s.href)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">${socialIcon(s.id)}</a>`).join('');

    host.innerHTML = `
    <div class="topbar">
      <div class="wrap">
        <div class="topbar__marquee">
          <div class="topbar__track">
            <span>${esc(t('topbar1'))}</span><span>${esc(t('topbar2'))}</span><span>${esc(t('topbar3'))}</span>
            <span>${esc(t('topbar1'))}</span><span>${esc(t('topbar2'))}</span><span>${esc(t('topbar3'))}</span>
          </div>
        </div>
        <div class="topbar__side">
          ${socials}
          <a href="https://wa.me/${WA()}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a>
        </div>
      </div>
    </div>
    <header class="site-head" id="siteHead">
      <div class="wrap head-bar">
        <div class="head-start">
          <button class="icon-btn burger" id="burger" aria-label="${esc(t('menu'))}">${I.menu}</button>
          <form class="head-search" id="headSearch" role="search">
            ${I.search}
            <input type="search" name="q" placeholder="${esc(t('search'))}" aria-label="${esc(t('search'))}">
          </form>
        </div>
        <a class="brand" href="index.html" aria-label="COPY">
          <img src="assets/img/lockup.png" alt="COPY — كوبي" width="110" height="44">
        </a>
        <div class="head-end">
          <button class="lang-toggle" id="langBtn">${I.globe}<span>${esc(t('langLabel'))}</span></button>
          <a class="icon-btn" href="https://wa.me/${WA()}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a>
          <button class="icon-btn" id="cartBtn" aria-label="${esc(t('cart'))}">${I.cart}<span class="icon-btn__count">0</span></button>
        </div>
      </div>
      <nav class="nav-band">
        <div class="wrap">
          <a class="nav-link ${page === 'home' ? 'is-active' : ''}" href="index.html">${esc(t('navHome'))}</a>
          <div class="nav-item">
            <a class="nav-link ${page === 'shop' ? 'is-active' : ''}" href="shop.html">${esc(t('navShop'))} ${I.chev}</a>
            <div class="mega">
              ${C.map(c => `<a href="shop.html?cat=${c.id}"><img src="${img(c.img || 'ph-cat.svg')}" alt="${esc(catName(c))}" loading="lazy"><span><b>${esc(catName(c))}</b><small>${esc(lang() === 'ar' ? c.noteAr : c.noteEn)}</small></span></a>`).join('')}
            </div>
          </div>
          <a class="nav-link" href="shop.html?cat=custom">${esc(t('navCustom'))}</a>
          <a class="nav-link ${page === 'about' ? 'is-active' : ''}" href="about.html">${esc(t('navAbout'))}</a>
          <a class="nav-link ${page === 'contact' ? 'is-active' : ''}" href="contact.html">${esc(t('navContact'))}</a>
        </div>
      </nav>
    </header>
    <div class="drawer" id="drawer">
      <div class="drawer__bg" data-close-drawer></div>
      <div class="drawer__panel">
        <div class="drawer__head">
          <img src="assets/img/lockup.png" alt="COPY">
          <button class="icon-btn" data-close-drawer aria-label="close">${I.close}</button>
        </div>
        ${navLinks().map(l => `<a class="d-link" href="${l.href}">${esc(t(l.k))}<span>${I.arrow}</span></a>`).join('')}
        <div class="d-sub">${C.map(c => `<a class="chip" href="shop.html?cat=${c.id}">${esc(catName(c))}</a>`).join('')}</div>
        <a class="btn btn--wa btn--block" href="https://wa.me/${WA()}" target="_blank" rel="noopener">${I.wa} ${esc(t('orderNow'))}</a>
      </div>
    </div>`;

    paintCount();

    $('#burger').addEventListener('click', () => $('#drawer').classList.add('open'));
    $$('[data-close-drawer]').forEach(el => el.addEventListener('click', () => $('#drawer').classList.remove('open')));
    $('#cartBtn').addEventListener('click', openCart);
    $('#langBtn').addEventListener('click', () => {
      localStorage.setItem('copy_lang', lang() === 'ar' ? 'en' : 'ar');
      applyLang();
    });
    const sf = $('#headSearch');
    if (sf) sf.addEventListener('submit', e => {
      e.preventDefault();
      const q = sf.querySelector('input').value.trim();
      location.href = 'shop.html' + (q ? '?q=' + encodeURIComponent(q) : '');
    });
  }

  function renderFooter() {
    const host = $('#site-footer'); if (!host) return;
    const socials = D.brand.socials.filter(s => s.href).map(s =>
      `<a href="${esc(s.href)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">${socialIcon(s.id)}</a>`).join('');
    host.innerHTML = `
    <footer class="foot">
      <div class="wrap">
        <div class="foot__grid">
          <div class="foot__brand">
            <img src="assets/img/lockup-light.png" alt="COPY — كوبي" width="138" height="56">
            <p>${esc(t('footerAbout'))}</p>
          </div>
          <div>
            <h4>${esc(t('footerLinks'))}</h4>
            <ul>
              <li><a href="shop.html">${esc(t('navShop'))}</a></li>
              <li><a href="about.html">${esc(t('navAbout'))}</a></li>
              <li><a href="contact.html">${esc(t('navContact'))}</a></li>
              <li><a href="shop.html?cat=custom">${esc(t('navCustom'))}</a></li>
            </ul>
          </div>
          <div>
            <h4>${esc(t('footerCats'))}</h4>
            <ul>${C.slice(0, 5).map(c => `<li><a href="shop.html?cat=${c.id}">${esc(catName(c))}</a></li>`).join('')}</ul>
          </div>
          <div>
            <h4>${esc(t('footerContact'))}</h4>
            <div class="foot__contact">
              <a href="https://wa.me/${WA()}" target="_blank" rel="noopener">${I.wa}<span dir="ltr">${esc(D.brand.phoneDisplay)}</span></a>
              <a href="tel:${D.brand.phoneDisplay.replace(/\s/g, '')}">${I.phone}<span dir="ltr">${esc(D.brand.phoneDisplay)}</span></a>
              <a href="mailto:${D.brand.email}">${I.mail}<span>${esc(D.brand.email)}</span></a>
            </div>
            <div class="foot__social">${socials}</div>
          </div>
        </div>
        <div class="foot__bar">
          <span>© <span id="year"></span> ${esc(lang() === 'ar' ? 'كوبي' : 'COPY')} — ${esc(t('footerRights'))}</span>
          <span><a href="https://wa.me/${WA()}" target="_blank" rel="noopener">${esc(t('designedBy'))}</a></span>
        </div>
      </div>
    </footer>
    <a class="fab" href="https://wa.me/${WA()}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a>
    <div class="mbar">
      <div class="mbar__in">
        <a href="index.html" class="${document.body.dataset.page === 'home' ? 'is-active' : ''}">${I.home}<span>${esc(t('navHome'))}</span></a>
        <a href="shop.html" class="${document.body.dataset.page === 'shop' ? 'is-active' : ''}">${I.grid}<span>${esc(t('navShop'))}</span></a>
        <a href="https://wa.me/${WA()}" target="_blank" rel="noopener">${I.wa}<span>${esc(t('contactWhatsapp'))}</span></a>
        <a href="javascript:void(0)" id="mbarCartBtn">${I.cart}<span>${esc(t('cart'))} <b id="mbarCart"></b></span></a>
      </div>
    </div>
    <div class="scrim" id="scrim"></div>
    <aside class="panel" id="cartPanel" aria-label="cart">
      <div class="panel__head">
        <h3>${esc(t('cartTitle'))}</h3>
        <button class="icon-btn" id="cartClose" aria-label="close">${I.close}</button>
      </div>
      <div class="panel__body" id="cartBody"></div>
      <div class="panel__foot" id="cartFoot"></div>
    </aside>
    <div class="modal" id="orderModal" role="dialog" aria-modal="true">
      <div class="modal__box">
        <button class="modal__close" id="orderClose" aria-label="close">${I.close}</button>
        <h3>${esc(t('orderTitle'))}</h3>
        <p class="hint">${esc(t('orderNote'))}</p>
        <form id="orderForm">
          <div class="field"><label for="oName">${esc(t('orderName'))} *</label><input id="oName" name="name" required autocomplete="name"></div>
          <div class="form-row">
            <div class="field"><label for="oPhone">${esc(t('orderPhone'))}</label><input id="oPhone" name="phone" inputmode="tel" autocomplete="tel"></div>
            <div class="field"><label for="oAddr">${esc(t('orderAddress'))}</label><input id="oAddr" name="address" autocomplete="street-address"></div>
          </div>
          <div class="field"><label for="oNotes">${esc(t('orderNotes'))}</label><textarea id="oNotes" name="notes"></textarea></div>
          <button class="btn btn--wa btn--block" type="submit">${I.wa} ${esc(t('orderSend'))}</button>
        </form>
      </div>
    </div>`;
    const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
    const sc = $('#scrim');
    sc.addEventListener('click', closeAll);
    $('#cartClose').addEventListener('click', closeAll);
    const mb = $('#mbarCartBtn'); if (mb) mb.addEventListener('click', openCart);
    $('#orderClose').addEventListener('click', closeAll);
    $('#orderModal').addEventListener('click', e => { if (e.target.id === 'orderModal') closeAll(); });
    $('#orderForm').addEventListener('submit', submitOrder);
    renderCart();
  }

  /* ---------------- cart UI ---------------- */
  function openCart() { $('#cartPanel').classList.add('open'); $('#scrim').classList.add('open'); renderCart(); }
  function closeAll() {
    $('#cartPanel').classList.remove('open');
    $('#orderModal').classList.remove('open');
    $('#scrim').classList.remove('open');
    const dr = $('#drawer'); if (dr) dr.classList.remove('open');
  }
  function renderCart() {
    const body = $('#cartBody'), foot = $('#cartFoot'); if (!body) return;
    const cart = getCart();
    if (!cart.length) {
      body.innerHTML = `<div class="cart-empty">${I.cart}<b>${esc(t('cartEmpty'))}</b><span>${esc(t('cartEmptyText'))}</span></div>`;
      foot.innerHTML = `<a class="btn btn--ghost btn--block" href="shop.html">${esc(t('cartContinue'))}</a>`;
      return;
    }
    body.innerHTML = cart.map((it, idx) => {
      const p = prodById(it.id); if (!p) return '';
      const sz = p.sizes && p.sizes[it.size || 0] ? sizeLabel(p.sizes[it.size || 0]) : '';
      return `<div class="cart-row">
        <img src="${img(p.img)}" alt="${esc(prodName(p))}" loading="lazy">
        <div>
          <b>${esc(prodName(p))}</b>
          <small>${esc(sz)}${sz ? ' · ' : ''}${money(priceOf(p, it.size || 0))}</small>
          <div class="qty" data-idx="${idx}">
            <button data-q="-1" aria-label="minus">−</button><span>${it.qty}</span><button data-q="1" aria-label="plus">+</button>
          </div>
          <button class="rm" data-rm="${idx}">${esc(t('cartRemove'))}</button>
        </div>
        <b style="font-family:var(--font-d);font-size:14px">${money(priceOf(p, it.size || 0) * it.qty)}</b>
      </div>`;
    }).join('');
    const cp = getCoupon(), disc = discountValue(), tot = netTotal();
    foot.innerHTML = `
      <div class="coupon">
        <div class="coupon__row">
          <input id="cpInput" type="text" autocomplete="off" placeholder="${esc(t('couponPh'))}" value="${cp ? esc(cp.code) : ''}" ${cp ? 'disabled' : ''}>
          ${cp ? `<button class="btn btn--ghost btn--sm" id="cpClear">${esc(t('couponClear'))}</button>`
               : `<button class="btn btn--sm" id="cpApply">${esc(t('couponApply'))}</button>`}
        </div>
        <div class="coupon__msg" id="cpMsg">${cp ? esc(t('couponApplied')) : ''}</div>
      </div>
      <div class="cart-total"><span>${esc(t('cartSubtotal'))}</span><b>${money(cartTotal())}</b></div>
      ${disc ? `<div class="cart-total cart-total--off"><span>${esc(t('couponDiscount'))}${cp ? ' · ' + esc(cp.code) : ''}</span><b>-${money(disc)}</b></div>
      <div class="cart-total cart-total--net"><span>${esc(t('couponNet'))}</span><b>${money(tot)}</b></div>` : ''}
      <button class="btn btn--wa btn--block" id="checkoutBtn">${I.wa} ${esc(t('cartCheckout'))}</button>`;

    const applyBtn = $('#cpApply');
    if (applyBtn) applyBtn.addEventListener('click', async () => {
      const inp = $('#cpInput'); const msg = $('#cpMsg');
      const code = (inp.value || '').trim();
      if (!code) { inp.focus(); return; }
      applyBtn.disabled = true; msg.textContent = t('loading');
      try {
        const r = await SB.rpc('copy_check_coupon', { p_code: code, p_total: cartTotal() });
        if (r && r.ok) { setCoupon({ code: r.code, discount: Number(r.discount), kind: r.kind, value: Number(r.value) }); renderCart(); }
        else {
          const reasons = { not_found: t('cpNotFound'), inactive: t('cpInactive'), expired: t('cpExpired'), used_up: t('cpUsedUp'), min_total: t('cpMin') + ' ' + money(r && r.min_total) };
          msg.textContent = (r && reasons[r.reason]) || t('cpNotFound');
          msg.classList.add('is-bad'); applyBtn.disabled = false;
        }
      } catch (e) { msg.textContent = t('cpNotFound'); msg.classList.add('is-bad'); applyBtn.disabled = false; }
    });
    const clr = $('#cpClear');
    if (clr) clr.addEventListener('click', () => { setCoupon(null); renderCart(); });

    $$('.qty', body).forEach(q => q.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const idx = +q.dataset.idx, delta = +b.dataset.q, c = getCart();
      c[idx].qty += delta;
      if (c[idx].qty < 1) c.splice(idx, 1);
      setCart(c); renderCart();
    }));
    $$('[data-rm]', body).forEach(b => b.addEventListener('click', () => {
      const c = getCart(); c.splice(+b.dataset.rm, 1); setCart(c); renderCart();
    }));
    const co = $('#checkoutBtn'); if (co) co.addEventListener('click', () => {
      pendingOrder = { type: 'cart' };
      $('#orderModal').classList.add('open'); $('#scrim').classList.add('open');
    });
  }

  /* ---------------- order → whatsapp ---------------- */
  let pendingOrder = { type: 'cart' };

  function buildMessage(d) {
    const ar = lang() === 'ar';
    const lines = [];
    lines.push(ar ? 'مرحبًا كوبي 👋' : 'Hello COPY 👋');
    lines.push(ar ? 'عايز أطلب:' : 'I would like to order:');
    if (pendingOrder.type === 'cart') {
      getCart().forEach((it, i) => {
        const p = prodById(it.id); if (!p) return;
        const sz = p.sizes && p.sizes[it.size || 0] ? sizeLabel(p.sizes[it.size || 0]) : '';
        lines.push(`${i + 1}) ${prodName(p)}${sz ? ' — ' + sz : ''} × ${it.qty} = ${money(priceOf(p, it.size || 0) * it.qty)}`);
      });
      const cp = getCoupon(), disc = discountValue();
      if (cp && disc > 0) {
        lines.push(`${ar ? 'الإجمالي قبل الخصم' : 'Subtotal'}: ${money(cartTotal())}`);
        lines.push(`${ar ? 'كود خصم' : 'Coupon'} ${cp.code}: -${money(disc)}`);
        lines.push(`${ar ? 'الإجمالي بعد الخصم' : 'Total after discount'}: ${money(netTotal())}`);
      } else {
        lines.push(`${ar ? 'الإجمالي' : 'Total'}: ${money(cartTotal())}`);
      }
    } else {
      const { p, size, qty } = pendingOrder;
      const sz = p.sizes && p.sizes[size] ? sizeLabel(p.sizes[size]) : '';
      lines.push(`• ${prodName(p)}${sz ? ' — ' + sz : ''}`);
      lines.push(`${ar ? 'الكمية' : 'Qty'}: ${qty}`);
      lines.push(`${ar ? 'السعر' : 'Price'}: ${money(priceOf(p, size) * qty)}`);
    }
    if (d.name) lines.push(`${ar ? 'الاسم' : 'Name'}: ${d.name}`);
    if (d.phone) lines.push(`${ar ? 'الموبايل' : 'Phone'}: ${d.phone}`);
    if (d.address) lines.push(`${ar ? 'العنوان' : 'Address'}: ${d.address}`);
    if (d.notes) lines.push(`${ar ? 'ملاحظات' : 'Notes'}: ${d.notes}`);
    if (pendingOrder.type === 'cart') lines.push(ar ? 'هبعت التصميم/الصور على نفس المحادثة.' : 'I will send the design/photos in this chat.');
    return lines.join('\n');
  }

  function submitOrder(e) {
    e.preventDefault();
    const f = e.target;
    const name = f.name.value.trim();
    if (!name) { f.name.focus(); toast(t('required')); return; }
    const msg = buildMessage({
      name,
      phone: f.phone.value.trim(),
      address: f.address.value.trim(),
      notes: f.notes.value.trim()
    });
    const url = 'https://wa.me/' + WA() + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank', 'noopener');
    const cp = getCoupon();
    if (cp && cp.code && pendingOrder.type === 'cart') { try { SB.rpc('copy_use_coupon', { p_code: cp.code }); } catch (e) {} }
    closeAll();
    f.reset();
  }

  /* ---------------- product card ---------------- */
  function badgeHtml(p, opts) {
    if (!p.badge) return '';
    if (opts && opts.hideBest && p.badge === 'best') return '';
    const map = { new: 'badge--new', best: 'badge--best', sale: 'badge--sale' };
    const label = { new: { ar: 'جديد', en: 'New' }, best: { ar: 'الأكثر طلبًا', en: 'Best seller' }, sale: { ar: 'خصم', en: 'Sale' } }[p.badge];
    const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    const txt = p.badge === 'sale' && off ? `-${off}%` : label[lang()];
    return `<span class="badge ${map[p.badge]}">${esc(txt)}</span>`;
  }

  function cardHtml(p, extraClass, opts) {
    const cat = catById(p.cat);
    const alt = p.imgs && p.imgs[1] ? p.imgs[1] : p.img;
    return `<article class="card ${extraClass || ''}" data-reveal>
      <div class="card__media">
        <a href="product.html?id=${encodeURIComponent(p.id)}" aria-label="${esc(prodName(p))}">
          <img class="main" src="${img(p.img)}" alt="${esc(prodName(p))}" loading="lazy" width="600" height="600">
          <img class="alt" src="${img(alt)}" alt="" loading="lazy" aria-hidden="true">
        </a>
        <div class="card__badges">${badgeHtml(p, opts)}</div>
        <div class="card__act">
          <button class="btn btn--sm" data-add="${esc(p.id)}">${I.cart} ${esc(t('addToCart'))}</button>
          <a class="card__quick" href="product.html?id=${encodeURIComponent(p.id)}" aria-label="${esc(t('quickView'))}">${I.arrow}</a>
        </div>
      </div>
      <div class="card__body">
        <span class="card__cat">${esc(cat ? catName(cat) : '')}</span>
        <h3 class="card__title"><a href="product.html?id=${encodeURIComponent(p.id)}">${esc(prodName(p))}</a></h3>
        <div class="card__price">
          <b>${money(p.price)}</b>
          ${p.old ? `<s>${money(p.old)}</s><em>-${Math.round((1 - p.price / p.old) * 100)}%</em>` : ''}
        </div>
        <div class="card__rowact">
          <button class="btn btn--sm" data-add="${esc(p.id)}">${I.cart} ${esc(t('addToCart'))}</button>
          <a class="btn btn--ghost btn--sm" href="product.html?id=${encodeURIComponent(p.id)}">${esc(t('quickView'))}</a>
        </div>
      </div>
    </article>`;
  }

  function emptyBlock(title, text, cta, sub) {
    const wa = 'https://wa.me/' + WA() + '?text=' + encodeURIComponent(lang() === 'ar' ? 'مرحبًا كوبي 👋 عايز أعرف المتاح' : 'Hi COPY 👋 what do you have available?');
    return `<div class="empty" data-reveal>
      <span class="empty__ic">${mugIcon}</span>
      <b>${esc(title)}</b>
      <p>${esc(text)}</p>
      ${sub ? `<small>${esc(sub)}</small>` : ''}
      ${cta ? `<a class="btn btn--wa" href="${wa}" target="_blank" rel="noopener">${I.wa} ${esc(cta)}</a>` : ''}
    </div>`;
  }

  function paintGrid(host, list, extra, opts) {
    if (!host) return;
    host.innerHTML = list.length ? list.map(p => cardHtml(p, extra, opts)).join('')
      : emptyBlock(t('emptyTitle'), t('emptyText'), t('emptyCta'));
    host.classList.toggle('is-empty', !list.length);
    observeReveals(host);
  }

  /* ---------------- language ---------------- */
  function applyLang() {
    const l = lang();
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (L()[k] !== undefined) el.textContent = L()[k]; });
    $$('[data-i18n-html]').forEach(el => { const k = el.dataset.i18nHtml; if (L()[k] !== undefined) el.innerHTML = L()[k]; });
    $$('[data-i18n-ph]').forEach(el => { const k = el.dataset.i18nPh; if (L()[k] !== undefined) el.placeholder = L()[k]; });
    renderHeader();
    renderFooter();
    if (window.pageInit) window.pageInit();
    paintCount();
  }

  /* ---------------- reveal ---------------- */
  let io;
  function observeReveals(root) {
    if (!('IntersectionObserver' in window)) { $$('[data-reveal]', root || document).forEach(e => e.classList.add('in')); return; }
    if (!io) {
      io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -4% 0px', threshold: 0 });
      // safety net: anything already in or above the viewport gets shown
      const sweep = () => $$('[data-reveal]:not(.in)').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.15 && r.bottom > -200) el.classList.add('in');
      });
      window.addEventListener('load', () => setTimeout(sweep, 400));
      window.addEventListener('scroll', () => { clearTimeout(observeReveals._t); observeReveals._t = setTimeout(sweep, 180); }, { passive: true });
      setTimeout(sweep, 1500);
    }
    $$('[data-reveal]', root || document).forEach(el => { if (!el.classList.contains('in')) io.observe(el); });
  }

  /* ---------------- sliders ---------------- */
  function initSliders() {
    $$('.slider').forEach(sl => {
      const track = $('.slider__track', sl);
      const prev = $('[data-slide="prev"]', sl), next = $('[data-slide="next"]', sl);
      const step = () => Math.max(track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 16 : 300, 200);
      const dir = document.documentElement.dir === 'rtl' ? -1 : 1;
      if (next) next.addEventListener('click', () => track.scrollBy({ left: step() * dir, behavior: 'smooth' }));
      if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step() * dir, behavior: 'smooth' }));
    });
  }

  /* ---------------- header stick ---------------- */
  function initStick() {
    const h = $('#siteHead'); if (!h) return;
    const onScroll = () => h.classList.toggle('is-stuck', window.scrollY > 12);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------- hero ---------------- */
  function initHero() {
    const hero = $('#hero'); if (!hero) return;
    const slides = $$('.slide', hero), dots = $$('.dot', hero);
    let i = 0, timer;
    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
      dots.forEach((d, k) => {
        d.classList.remove('is-active');
        const bar = d.querySelector('i'); if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
        if (k === i) d.classList.add('is-active');
      });
      clearInterval(timer);
      timer = setInterval(() => go(i + 1), 7000);
    }
    dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
    const nb = $('[data-hero="next"]', hero), pb = $('[data-hero="prev"]', hero);
    if (nb) nb.addEventListener('click', () => go(i + 1));
    if (pb) pb.addEventListener('click', () => go(i - 1));
    go(0);
  }

  /* ---------------- pages ---------------- */
  function initHome() {
    const catHost = $('#catGrid');
    if (catHost) {
      catHost.innerHTML = C.map((c, idx) => `
        <a class="cat" href="shop.html?cat=${c.id}" data-reveal="zoom" style="transition-delay:${idx * 40}ms">
          <img src="${img(c.img || 'ph-cat.svg')}" alt="${esc(catName(c))}" loading="lazy">
          <span class="cat__go">${I.arrow}</span>
          <span class="cat__body"><b>${esc(catName(c))}</b><small>${esc(lang() === 'ar' ? c.noteAr : c.noteEn)}</small></span>
        </a>`).join('');
      observeReveals(catHost);
    }
    const revHost = $('#revGrid');
    if (revHost) {
      const revs = (D.reviews || []).slice(0, 6);
      const sec = revHost.closest('.section');
      if (!revs.length) { if (sec) sec.style.display = 'none'; }
      else {
        revHost.innerHTML = revs.map((r, i) => `<figure class="rev d${i % 3}" data-reveal>
          <div class="rev__stars">${'★'.repeat(Math.max(1, Math.min(5, r.rating || 5)))}</div>
          <blockquote>${esc(lang() === 'ar' ? r.textAr : (r.textEn || r.textAr))}</blockquote>
          <figcaption>${esc(r.name)}</figcaption>
        </figure>`).join('');
        observeReveals(revHost);
      }
    }
    const bestNav = document.querySelector('[data-nav-for="best"]');
    if (bestNav && !P.length) bestNav.style.display = 'none';
    const best = P.filter(p => p.badge === 'best' || p.badge === 'sale');
    paintGrid($('#bestGrid'), (best.length ? best : P).slice(0, 8), null, { hideBest: true });
    paintGrid($('#newGrid'), P.filter(p => p.badge === 'new').concat(P.slice(0, 4)).slice(0, 8));
  }

  function initShop() {
    const grid = $('#shopGrid'); if (!grid) return;
    const params = new URLSearchParams(location.search);
    let activeCat = params.get('cat') || 'all';
    let q = (params.get('q') || '').trim().toLowerCase();
    let sort = 'featured';
    let view = localStorage.getItem('copy_view') || 'grid';

    const filtersHost = $('#filters');
    if (filtersHost) {
      filtersHost.innerHTML = `<button class="chip" data-cat="all">${esc(t('filterAll'))}</button>` +
        C.map(c => `<button class="chip" data-cat="${c.id}">${esc(catName(c))}</button>`).join('');
      $$('.chip', filtersHost).forEach(b => b.addEventListener('click', () => {
        activeCat = b.dataset.cat; paint();
        const u = new URL(location.href); if (activeCat === 'all') u.searchParams.delete('cat'); else u.searchParams.set('cat', activeCat);
        history.replaceState(null, '', u);
      }));
    }
    const sortSel = $('#sortSel');
    if (sortSel) {
      sortSel.innerHTML = `<option value="featured">${esc(t('sortFeatured'))}</option>
        <option value="new">${esc(t('sortNew'))}</option>
        <option value="low">${esc(t('sortLow'))}</option>
        <option value="high">${esc(t('sortHigh'))}</option>`;
      sortSel.addEventListener('change', () => { sort = sortSel.value; paint(); });
    }
    const vt = $$('.view-toggle button');
    vt.forEach(b => b.addEventListener('click', () => {
      view = b.dataset.view; localStorage.setItem('copy_view', view);
      vt.forEach(x => x.classList.toggle('is-active', x.dataset.view === view));
      grid.classList.toggle('is-list', view === 'list');
    }));
    vt.forEach(x => x.classList.toggle('is-active', x.dataset.view === view));
    grid.classList.toggle('is-list', view === 'list');

    function paint() {
      let list = P.slice();
      if (activeCat !== 'all') list = list.filter(p => p.cat === activeCat);
      if (q) list = list.filter(p => (p.ar + ' ' + p.en + ' ' + p.descAr + ' ' + p.descEn).toLowerCase().includes(q));
      if (sort === 'low') list.sort((a, b) => a.price - b.price);
      if (sort === 'high') list.sort((a, b) => b.price - a.price);
      if (sort === 'new') list.sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));
      paintGrid(grid, list);
      grid.classList.toggle('is-list', view === 'list');
      const cnt = $('#shopCount'); if (cnt) cnt.textContent = list.length + ' ' + (list.length === 1 && lang() === 'en' ? 'product' : t('results'));
      $$('.chip', filtersHost || document).forEach(b => b.classList.toggle('is-active', b.dataset.cat === activeCat));
      const title = $('#shopTitle');
      if (title) title.textContent = activeCat === 'all' ? t('shopTitle') : catName(catById(activeCat) || { ar: '', en: '' });
      const crumb = $('#shopCrumb');
      if (crumb) crumb.textContent = activeCat === 'all' ? t('shopTitle') : catName(catById(activeCat) || { ar: '', en: '' });
    }
    window.pageInit = paint;
    paint();
  }

  function initProduct() {
    const host = $('#pdp'); if (!host) return;
    const id = new URLSearchParams(location.search).get('id');
    const p = prodById(id) || P[0];
    let size = 0, qty = 1, gi = 0;
    if (!p) {
      host.innerHTML = emptyBlock(t('emptyProductTitle'), t('emptyProductText'), null) +
        `<div style="text-align:center;margin-top:-10px"><a class="btn btn--ghost" href="shop.html">${esc(t('backToShop'))}</a></div>`;
      observeReveals(host);
      const rel = $('#relatedGrid'); if (rel) { rel.innerHTML = emptyBlock(t('emptyTitle'), t('emptyText'), t('emptyCta')); }
      const rt = $('#relatedTitle'); const rsec = rt && rt.closest('.section'); if (rsec) rsec.style.display = 'none';
      return;
    }

    function paint() {
      const cat = catById(p.cat);
      const total = priceOf(p, size) * qty;
      host.innerHTML = `
      <div class="gallery">
        <div class="gallery__main"><img id="gMain" src="${img(p.imgs[gi] || p.img)}" alt="${esc(prodName(p))}" width="900" height="900"></div>
        <div class="gallery__thumbs">
          ${p.imgs.map((f, k) => `<button class="${k === gi ? 'is-active' : ''}" data-g="${k}" aria-label="photo ${k + 1}"><img src="${img(f)}" alt="" loading="lazy"></button>`).join('')}
        </div>
      </div>
      <div class="pdp__info">
        <div class="crumb" style="color:var(--txt-3)">
          <a href="index.html" style="color:inherit">${esc(t('breadHome'))}</a>${I.chev}
          <a href="shop.html?cat=${p.cat}" style="color:inherit">${esc(cat ? catName(cat) : '')}</a>
        </div>
        <h1>${esc(prodName(p))}</h1>
        <div class="pdp__price">
          <b>${money(priceOf(p, size))}</b>
          ${p.old ? `<s>${money(p.old)}</s><em>-${Math.round((1 - p.price / p.old) * 100)}%</em>` : ''}
        </div>
        <p class="pdp__desc">${esc(prodDesc(p))}</p>
        ${p.sizes && p.sizes.length > 1 ? `<div class="opt"><div class="opt__label">${esc(t('productSize'))}</div>
          <div class="opts">${p.sizes.map((s, k) => `<button class="opt-btn ${k === size ? 'is-active' : ''}" data-size="${k}">${esc(sizeLabel(s))}</button>`).join('')}</div></div>` : ''}
        <div class="opt"><div class="opt__label">${esc(t('productQty'))}</div>
          <div class="qty" style="padding:4px">
            <button data-pq="-1" aria-label="minus">−</button><span>${qty}</span><button data-pq="1" aria-label="plus">+</button>
          </div>
        </div>
        <div class="pdp__buy">
          <button class="btn" id="pdpAdd">${I.cart} ${esc(t('productAdd'))} — ${money(total)}</button>
          <button class="btn btn--wa" id="pdpBuy">${I.wa} ${esc(t('productBuy'))}</button>
        </div>
        <div class="pdp__meta">
          <div>${I.truck}<span>${esc(t('free'))}</span></div>
          <div>${I.shield}<span>${esc(lang() === 'ar' ? 'مراجعة التصميم قبل الطباعة' : 'Design checked before printing')}</span></div>
          <div>${I.spark}<span>${esc(lang() === 'ar' ? 'طباعة حرارية ثابتة' : 'Permanent heat print')}</span></div>
        </div>
        <div class="acc">
          <details open><summary>${esc(t('productSpecs'))} ${I.plus}</summary>
            <div class="acc__body"><ul>${prodSpecs(p).map(s => `<li>${esc(s)}</li>`).join('')}</ul></div></details>
          <details><summary>${esc(t('productPrint'))} ${I.plus}</summary><div class="acc__body">${esc(t('productPrintText'))}</div></details>
          <details><summary>${esc(t('productShip'))} ${I.plus}</summary><div class="acc__body">${esc(t('productShipText'))}</div></details>
        </div>
      </div>`;

      $$('[data-g]', host).forEach(b => b.addEventListener('click', () => { gi = +b.dataset.g; paint(); }));
      $$('[data-size]', host).forEach(b => b.addEventListener('click', () => { size = +b.dataset.size; paint(); }));
      $$('[data-pq]', host).forEach(b => b.addEventListener('click', () => { qty = Math.max(1, qty + (+b.dataset.pq)); paint(); }));
      $('#pdpAdd').addEventListener('click', () => { addToCart(p.id, size, qty); toast(t('added')); openCart(); });
      $('#pdpBuy').addEventListener('click', () => {
        pendingOrder = { type: 'single', p, size, qty };
        $('#orderModal').classList.add('open'); $('#scrim').classList.add('open');
      });
    }
    window.pageInit = () => { paint(); paintGrid($('#relatedGrid'), rel.length ? rel : P.filter(x => x.id !== p.id).slice(0, 4)); };
    paint();

    const rel = P.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    paintGrid($('#relatedGrid'), rel.length ? rel : P.filter(x => x.id !== p.id).slice(0, 4));
    const rt = $('#relatedTitle'); if (rt) rt.textContent = t('relatedTitle');
  }

  function initContact() {
    const f = $('#contactForm'); if (!f) return;
    f.addEventListener('submit', e => {
      e.preventDefault();
      const name = f.cname.value.trim(), phone = f.cphone.value.trim(), msg = f.cmsg.value.trim();
      if (!name) { f.cname.focus(); toast(t('required')); return; }
      const ar = lang() === 'ar';
      const lines = [ar ? 'مرحبًا كوبي 👋' : 'Hello COPY 👋'];
      if (msg) lines.push((ar ? 'رسالتي: ' : 'Message: ') + msg);
      lines.push((ar ? 'الاسم: ' : 'Name: ') + name);
      if (phone) lines.push((ar ? 'الموبايل: ' : 'Phone: ') + phone);
      window.open('https://wa.me/' + WA() + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
      f.reset();
    });
  }

  /* ---------------- add-to-cart delegation ---------------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    e.preventDefault();
    addToCart(b.dataset.add, 0, 1);
    toast(t('added'));
    paintCount();
  });

  /* ---------------- boot ---------------- */
  async function boot() {
    if (window.COPY_STORE && window.COPY_STORE.ready) { try { await window.COPY_STORE.ready; } catch (e) {} }
    const l = lang();
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    renderHeader();
    renderFooter();
    initStick();
    initHero();
    initSliders();
    $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (L()[k] !== undefined) el.textContent = L()[k]; });
    $$('[data-i18n-html]').forEach(el => { const k = el.dataset.i18nHtml; if (L()[k] !== undefined) el.innerHTML = L()[k]; });
    const page = document.body.dataset.page;
    if (page === 'home') initHome();
    if (page === 'shop') initShop();
    if (page === 'product') initProduct();
    if (page === 'contact') initContact();
    observeReveals();
    initSliders();
    const loader = $('#loader'); if (loader) setTimeout(() => loader.classList.add('done'), 260);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { boot(); });
  else boot();
})();
