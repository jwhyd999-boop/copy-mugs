/* COPY — لوحة التحكم */
(function () {
  'use strict';
  var root = document.getElementById('admRoot');
  var toastEl = document.getElementById('admToast');
  var CATS = [
    { id: 'ceramic', ar: 'مجات سيراميك' }, { id: 'magic', ar: 'مجات ماجيك' },
    { id: 'thermal', ar: 'مجات حرارية' }, { id: 'espresso', ar: 'فناجين إسبريسو' },
    { id: 'kids', ar: 'مجات أطفال' }, { id: 'custom', ar: 'طباعة حسب الطلب' },
    { id: 'plates', ar: 'صحون وبلاطات' }, { id: 'gifts', ar: 'بكجات هدايا' }
  ];
  var ICON = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1.2 11.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 17l-5.2 2.7 1-5.8L3.5 9.8l5.9-.9L12 3.6Z"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6Z"/><path d="M12 8v8"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 14H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 3V3a2 2 0 1 1 4 0v.1A1.6 1.6 0 0 0 17 4.6l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.6 1.6 0 0 0 21 10h.1a2 2 0 1 1 0 4H21a1.6 1.6 0 0 0-1.6 1Z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L20 8l-4-4L4 16v4Z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.6"/></svg>',
    out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 8l-4 4 4 4M6 12h9"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.4"/><path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6a2 2 0 0 0-2 2v9"/></svg>'
  };

  var state = { tab: 'products', products: [], reviews: [], coupons: [], settings: null, email: '' };

  function toast(msg, bad) {
    toastEl.innerHTML = '<span>' + esc(msg) + '</span>';
    toastEl.className = 'adm-toast show' + (bad ? ' bad' : '');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toastEl.className = 'adm-toast'; }, 2600);
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function money(n) { return new Intl.NumberFormat('en-US').format(Number(n) || 0) + ' ج.م'; }
  function catName(id) { var c = CATS.filter(function (x) { return x.id === id; })[0]; return c ? c.ar : id; }

  /* ---------------- login ---------------- */
  function loginView(err) {
    root.innerHTML = '<div class="login"><form class="login__card" id="loginForm">' +
      '<img class="login__logo" src="assets/img/lockup.png" alt="COPY">' +
      '<h1>لوحة تحكم كوبي</h1>' +
      '<p class="sub">دخول المديرين فقط</p>' +
      '<div class="field"><label for="em">الإيميل</label><input class="inp" id="em" type="email" autocomplete="username" dir="ltr" required></div>' +
      '<div class="field"><label for="pw">الباسورد</label><input class="inp" id="pw" type="password" autocomplete="current-password" dir="ltr" required></div>' +
      '<button class="btnx btnx--cyan btnx--block" type="submit">دخول</button>' +
      '<div class="err" id="loginErr">' + (err ? esc(err) : '') + '</div>' +
      '<div style="text-align:center;margin-top:6px"><a href="index.html" style="font-size:13px;color:#6B7280">رجوع للموقع</a></div>' +
      '</form></div>';

    document.getElementById('loginForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      var btn = e.target.querySelector('button'); btn.disabled = true; btn.textContent = 'بيدخل…';
      try {
        var s = await SB.signIn(document.getElementById('em').value.trim(), document.getElementById('pw').value.trim());
        state.email = s.email;
        await bootShell();
      } catch (ex) {
        document.getElementById('loginErr').textContent = 'الإيميل أو الباسورد مش صح';
        btn.disabled = false; btn.textContent = 'دخول';
      }
    });
  }

  /* ---------------- shell ---------------- */
  function shell() {
    root.innerHTML =
      '<div class="shell">' +
        '<aside class="side">' +
          '<img class="side__logo" src="assets/img/lockup-light.png" alt="COPY">' +
          '<button class="navb" data-tab="products">' + ICON.bag + ' المنتجات</button>' +
          '<button class="navb" data-tab="reviews">' + ICON.star + ' آراء العملاء</button>' +
          '<button class="navb" data-tab="coupons">' + ICON.ticket + ' كوبونات الخصم</button>' +
          '<button class="navb" data-tab="settings">' + ICON.gear + ' السوشيال والإعدادات</button>' +
          '<div class="side__foot">' +
            '<span class="side__mail">' + esc(state.email) + '</span>' +
            '<a class="navb" href="index.html" target="_blank" rel="noopener">' + ICON.eye + ' عرض الموقع</a>' +
            '<button class="navb" id="logoutBtn">' + ICON.out + ' خروج</button>' +
          '</div>' +
        '</aside>' +
        '<main class="main" id="pane"></main>' +
      '</div>';

    Array.prototype.forEach.call(root.querySelectorAll('.navb[data-tab]'), function (b) {
      b.addEventListener('click', function () { state.tab = b.dataset.tab; paint(); });
    });
    document.getElementById('logoutBtn').addEventListener('click', function () {
      SB.signOut(); loginView(); toast('خرجت');
    });
  }

  function paint() {
    Array.prototype.forEach.call(root.querySelectorAll('.navb[data-tab]'), function (b) {
      b.classList.toggle('is-on', b.dataset.tab === state.tab);
    });
    if (state.tab === 'products') viewProducts();
    if (state.tab === 'reviews') viewReviews();
    if (state.tab === 'coupons') viewCoupons();
    if (state.tab === 'settings') viewSettings();
  }

  async function bootShell() {
    shell();
    await Promise.all([loadProducts(), loadReviews(), loadCoupons(), loadSettings()]);
    paint();
  }

  async function loadProducts() { state.products = await SB.adminGet('copy_products', 'select=*&order=sort.asc,created_at.desc'); }
  async function loadReviews() { state.reviews = await SB.adminGet('copy_reviews', 'select=*&order=sort.asc,created_at.desc'); }
  async function loadCoupons() { state.coupons = await SB.adminGet('copy_coupons', 'select=*&order=created_at.desc'); }
  async function loadSettings() { var r = await SB.adminGet('copy_settings', 'select=*&id=eq.1'); state.settings = (r && r[0]) || {}; }

  /* ---------------- products ---------------- */
  function viewProducts() {
    var rows = state.products.map(function (p) {
      var img = (p.images && p.images[0]) || 'assets/img/ph-product.svg';
      return '<div class="prow">' +
        '<img src="' + esc(img) + '" alt="">' +
        '<div class="prow__t"><b>' + esc(p.name_ar) + '</b>' +
          '<small>' + esc(catName(p.cat)) + ' · ' + money(p.price) + (p.old_price ? ' <s style="opacity:.6">' + money(p.old_price) + '</s>' : '') + '</small>' +
          '<div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">' +
            '<span class="pill ' + (p.active ? '' : 'pill--off') + '">' + (p.active ? 'ظاهر' : 'مخفي') + '</span>' +
            (p.badge ? '<span class="pill pill--badge">' + esc(p.badge === 'new' ? 'جديد' : p.badge === 'best' ? 'الأكثر طلبًا' : 'خصم') + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="prow__act">' +
          '<button class="iconb" data-edit="' + p.id + '" title="تعديل">' + ICON.edit + '</button>' +
          '<button class="iconb iconb--danger" data-del="' + p.id + '" title="حذف">' + ICON.trash + '</button>' +
        '</div>' +
      '</div>';
    }).join('');

    var visible = state.products.filter(function (p) { return p.active !== false; }).length;
    var catsUsed = {};
    state.products.forEach(function (p) { catsUsed[p.cat] = 1; });
    var stats = '<div class="grid3" style="margin-bottom:16px">' +
      '<div class="statc"><small>إجمالي المنتجات</small><b>' + state.products.length + '</b></div>' +
      '<div class="statc"><small>ظاهر للزوار</small><b>' + visible + '</b></div>' +
      '<div class="statc"><small>أقسام فيها منتجات</small><b dir="ltr">' + Object.keys(catsUsed).length + ' / 8</b></div>' +
    '</div>';

    document.getElementById('pane').innerHTML =
      '<div class="top"><div><h2>المنتجات</h2><div class="sub">كل اللي تضيفه هنا يظهر للزوار فورًا</div></div>' +
      '<button class="btnx btnx--cyan" id="addProduct">' + ICON.plus + ' إضافة منتج</button></div>' + stats +
      '<div class="card"><div class="plist">' + (rows || '<div class="empty2">لسه مفيش منتجات — ابدأ بإضافة أول منتج.</div>') + '</div></div>';

    document.getElementById('addProduct').addEventListener('click', function () { productModal(null); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-edit]'), function (b) {
      b.addEventListener('click', function () { productModal(state.products.filter(function (x) { return x.id === b.dataset.edit; })[0]); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-del]'), function (b) {
      b.addEventListener('click', async function () {
        if (!confirm('تحذف المنتج نهائيًا؟')) return;
        try { await SB.adminDelete('copy_products', 'id=eq.' + b.dataset.del); await loadProducts(); viewProducts(); toast('المنتج اتحذف'); }
        catch (e) { toast('مش قدرنا نحذف: ' + e.message, true); }
      });
    });
  }

  function productModal(p) {
    var isNew = !p;
    p = p || { name_ar: '', name_en: '', cat: 'ceramic', price: '', old_price: '', badge: '', desc_ar: '', desc_en: '', specs_ar: [], sizes: [], images: [], active: true };
    var images = (p.images || []).slice();

    var box = document.createElement('div');
    box.className = 'modal open';
    box.innerHTML =
      '<div class="modal__box"><div class="modal__head"><h3>' + (isNew ? 'منتج جديد' : 'تعديل منتج') + '</h3>' +
      '<button class="iconb" id="mClose">✕</button></div>' +
      '<form id="pForm">' +
        '<div class="grid2">' +
          '<div class="field"><label>الاسم بالعربي *</label><input class="inp" name="name_ar" required value="' + esc(p.name_ar) + '"></div>' +
          '<div class="field"><label>الاسم بالإنجليزي</label><input class="inp" name="name_en" dir="ltr" value="' + esc(p.name_en || '') + '"></div>' +
        '</div>' +
        '<div class="grid3">' +
          '<div class="field"><label>القسم</label><select class="inp" name="cat">' +
            CATS.map(function (c) { return '<option value="' + c.id + '"' + (p.cat === c.id ? ' selected' : '') + '>' + c.ar + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="field"><label>السعر (ج.م) *</label><input class="inp" name="price" type="number" min="0" step="1" required value="' + esc(p.price) + '"></div>' +
          '<div class="field"><label>السعر قبل الخصم</label><input class="inp" name="old_price" type="number" min="0" step="1" value="' + esc(p.old_price == null ? '' : p.old_price) + '"></div>' +
        '</div>' +
        '<div class="field"><label>شارة المنتج</label><select class="inp" name="badge">' +
          [['', 'بدون'], ['new', 'جديد'], ['best', 'الأكثر طلبًا'], ['sale', 'خصم']].map(function (o) {
            return '<option value="' + o[0] + '"' + ((p.badge || '') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
          }).join('') +
        '</select></div>' +
        '<div class="field"><label>الوصف بالعربي</label><textarea class="inp" name="desc_ar" rows="3">' + esc(p.desc_ar || '') + '</textarea></div>' +
        '<div class="field"><label>الوصف بالإنجليزي</label><textarea class="inp" name="desc_en" rows="2" dir="ltr">' + esc(p.desc_en || '') + '</textarea></div>' +
        '<div class="field"><label>المواصفات (سطر لكل مواصفة)</label><textarea class="inp" name="specs" rows="3" placeholder="سيراميك\nطباعة حرارية\nآمن في الميكروويف">' + esc((p.specs_ar || []).join('\n')) + '</textarea></div>' +
        '<div class="field"><label>المقاسات (سطر لكل مقاس: الاسم | English | زيادة سعر)</label><textarea class="inp" name="sizes" rows="2" placeholder="٣٣٠ مل | 330 ml | 0">' +
          esc((p.sizes || []).map(function (s) { return s.ar + ' | ' + (s.en || s.ar) + ' | ' + (s.add || 0); }).join('\n')) + '</textarea></div>' +
        '<div class="field"><label>صور المنتج</label>' +
          '<div class="drop" id="drop">اضغط لاختيار صور من الموبايل أو الكمبيوتر (أول صورة هي الأساسية)</div>' +
          '<input type="file" id="fileInput" accept="image/*" multiple hidden>' +
          '<div class="thumbs" id="thumbs"></div>' +
        '</div>' +
        '<div class="field"><label><input type="checkbox" name="active" ' + (p.active !== false ? 'checked' : '') + '> ظاهر في الموقع</label></div>' +
        '<div style="display:flex;gap:10px;margin-top:6px">' +
          '<button class="btnx btnx--cyan" type="submit">' + (isNew ? 'إضافة المنتج' : 'حفظ التعديلات') + '</button>' +
          '<button class="btnx btnx--ghost" type="button" id="mCancel">إلغاء</button>' +
        '</div>' +
      '</form></div>';
    document.body.appendChild(box);

    var thumbs = box.querySelector('#thumbs');
    function paintThumbs() {
      thumbs.innerHTML = images.map(function (u, i) {
        return '<div class="thumb"><img src="' + esc(u) + '"><button type="button" data-rm-img="' + i + '">✕</button></div>';
      }).join('');
      Array.prototype.forEach.call(thumbs.querySelectorAll('[data-rm-img]'), function (b) {
        b.addEventListener('click', function () { images.splice(+b.dataset.rmImg, 1); paintThumbs(); });
      });
    }
    paintThumbs();

    box.querySelector('#drop').addEventListener('click', function () { box.querySelector('#fileInput').click(); });
    box.querySelector('#fileInput').addEventListener('change', async function (e) {
      var files = Array.prototype.slice.call(e.target.files || []);
      if (!files.length) return;
      var drop = box.querySelector('#drop');
      for (var i = 0; i < files.length; i++) {
        drop.textContent = 'بنرفع الصورة ' + (i + 1) + ' من ' + files.length + '…';
        try {
          var blob = await shrink(files[i], 1500);
          var url = await SB.upload(blob, 'products');
          images.push(url); paintThumbs();
        } catch (ex) { toast('فشل رفع صورة: ' + ex.message, true); }
      }
      drop.textContent = 'اضغط لاختيار صور تانية';
      e.target.value = '';
    });

    box.querySelector('#mClose').addEventListener('click', function () { box.remove(); });
    box.querySelector('#mCancel').addEventListener('click', function () { box.remove(); });
    box.addEventListener('click', function (e) { if (e.target === box) box.remove(); });

    box.querySelector('#pForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      var f = e.target;
      var specs = f.specs.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      var sizes = f.sizes.value.split('\n').map(function (line) {
        var parts = line.split('|').map(function (s) { return s.trim(); });
        if (!parts[0]) return null;
        return { ar: parts[0], en: parts[1] || parts[0], add: Number(parts[2] || 0) };
      }).filter(Boolean);
      var row = {
        name_ar: f.name_ar.value.trim(),
        name_en: f.name_en.value.trim(),
        cat: f.cat.value,
        price: Number(f.price.value || 0),
        old_price: f.old_price.value ? Number(f.old_price.value) : null,
        badge: f.badge.value || null,
        desc_ar: f.desc_ar.value.trim(),
        desc_en: f.desc_en.value.trim(),
        specs_ar: specs, specs_en: specs,
        sizes: sizes,
        images: images,
        active: f.active.checked
      };
      var btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'بيحفظ…';
      try {
        if (isNew) await SB.adminInsert('copy_products', row);
        else await SB.adminUpdate('copy_products', 'id=eq.' + p.id, row);
        box.remove(); await loadProducts(); viewProducts(); toast(isNew ? 'المنتج اتضاف ✓' : 'التعديلات اتحفظت ✓');
      } catch (ex) {
        toast('مش قدرنا نحفظ: ' + ex.message, true);
        btn.disabled = false; btn.textContent = isNew ? 'إضافة المنتج' : 'حفظ التعديلات';
      }
    });
  }

  function shrink(file, max) {
    return new Promise(function (resolve, reject) {
      if (!/^image\//.test(file.type)) return resolve(file);
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () {
        var w = img.width, h = img.height, scale = Math.min(1, max / Math.max(w, h));
        var c = document.createElement('canvas');
        c.width = Math.round(w * scale); c.height = Math.round(h * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { b ? resolve(new File([b], 'p.jpg', { type: 'image/jpeg' })) : resolve(file); }, 'image/jpeg', 0.86);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('صورة غير مقروءة')); };
      img.src = url;
    });
  }

  /* ---------------- reviews ---------------- */
  function viewReviews() {
    var rows = state.reviews.map(function (r) {
      return '<div class="prow" style="grid-template-columns:1fr auto">' +
        '<div class="prow__t"><b>' + esc(r.name) + ' <span style="color:#F5B301">' + '★'.repeat(r.rating || 5) + '</span></b>' +
        '<small style="display:block;margin-top:4px;line-height:1.8">' + esc(r.text_ar || '') + '</small>' +
        '<div style="margin-top:6px"><span class="pill ' + (r.active ? '' : 'pill--off') + '">' + (r.active ? 'ظاهر' : 'مخفي') + '</span></div></div>' +
        '<div class="prow__act"><button class="iconb iconb--danger" data-delrev="' + r.id + '">' + ICON.trash + '</button></div>' +
      '</div>';
    }).join('');

    document.getElementById('pane').innerHTML =
      '<div class="top"><div><h2>آراء العملاء</h2><div class="sub">' + state.reviews.length + ' رأي — بتظهر في الصفحة الرئيسية</div></div>' +
      '<button class="btnx btnx--cyan" id="addRev">' + ICON.plus + ' إضافة رأي</button></div>' +
      '<div class="card"><div class="plist">' + (rows || '<div class="empty2">لسه مفيش آراء.</div>') + '</div></div>';

    document.getElementById('addRev').addEventListener('click', revModal);
    Array.prototype.forEach.call(document.querySelectorAll('[data-delrev]'), function (b) {
      b.addEventListener('click', async function () {
        if (!confirm('تحذف الرأي ده؟')) return;
        try { await SB.adminDelete('copy_reviews', 'id=eq.' + b.dataset.delrev); await loadReviews(); viewReviews(); toast('الرأي اتحذف'); }
        catch (e) { toast('مش قدرنا نحذف: ' + e.message, true); }
      });
    });
  }

  function revModal() {
    var box = document.createElement('div');
    box.className = 'modal open';
    box.innerHTML = '<div class="modal__box"><div class="modal__head"><h3>رأي جديد</h3><button class="iconb" id="rClose">✕</button></div>' +
      '<form id="rForm">' +
        '<div class="field"><label>اسم العميل *</label><input class="inp" name="name" required></div>' +
        '<div class="field"><label>الرأي *</label><textarea class="inp" name="text_ar" rows="4" required></textarea></div>' +
        '<div class="field"><label>التقييم</label><select class="inp" name="rating">' +
          [5, 4, 3, 2, 1].map(function (n) { return '<option value="' + n + '">' + '★'.repeat(n) + '</option>'; }).join('') +
        '</select></div>' +
        '<div style="display:flex;gap:10px"><button class="btnx btnx--cyan" type="submit">إضافة</button>' +
        '<button class="btnx btnx--ghost" type="button" id="rCancel">إلغاء</button></div>' +
      '</form></div>';
    document.body.appendChild(box);
    box.querySelector('#rClose').addEventListener('click', function () { box.remove(); });
    box.querySelector('#rCancel').addEventListener('click', function () { box.remove(); });
    box.querySelector('#rForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      var f = e.target;
      try {
        await SB.adminInsert('copy_reviews', { name: f.name.value.trim(), text_ar: f.text_ar.value.trim(), rating: Number(f.rating.value), active: true });
        box.remove(); await loadReviews(); viewReviews(); toast('الرأي اتضاف ✓');
      } catch (ex) { toast('مش قدرنا نحفظ: ' + ex.message, true); }
    });
  }

  /* ---------------- coupons ---------------- */
  function randCode() {
    var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = 'COPY';
    for (var i = 0; i < 5; i++) s += a[Math.floor(Math.random() * a.length)];
    return s;
  }

  function viewCoupons() {
    var rows = state.coupons.map(function (c) {
      var expired = c.expires_at && new Date(c.expires_at) < new Date(new Date().toDateString());
      var usedUp = c.max_uses && c.uses >= c.max_uses;
      var st = !c.active ? 'موقوف' : expired ? 'انتهى' : usedUp ? 'خلص' : 'شغال';
      return '<div class="prow" style="grid-template-columns:1fr auto">' +
        '<div class="prow__t"><b class="coupon-code">' + esc(c.code) + '</b>' +
          '<small>' + (c.kind === 'percent' ? c.value + '%' : money(c.value)) + (Number(c.min_total) ? ' · بعد ' + money(c.min_total) : '') +
          ' · استُخدم ' + c.uses + (c.max_uses ? ' من ' + c.max_uses : ' مرة') + (c.expires_at ? ' · ينتهي ' + esc(c.expires_at) : '') + '</small>' +
          '<div style="margin-top:6px"><span class="pill ' + (st === 'شغال' ? '' : 'pill--off') + '">' + st + '</span></div></div>' +
        '<div class="prow__act">' +
          '<button class="iconb" data-copy="' + esc(c.code) + '" title="نسخ">' + ICON.copy + '</button>' +
          '<button class="iconb iconb--danger" data-delc="' + c.id + '" title="حذف">' + ICON.trash + '</button>' +
        '</div></div>';
    }).join('');

    document.getElementById('pane').innerHTML =
      '<div class="top"><div><h2>كوبونات الخصم</h2><div class="sub">' + state.coupons.length + ' كود — بيتطبق في السلة قبل رسالة الواتساب</div></div></div>' +
      '<div class="card"><form id="cForm"><div class="grid3">' +
        '<div class="field"><label>الكود</label><input class="inp coupon-code" name="code" dir="ltr" placeholder="COPY10"></div>' +
        '<div class="field"><label>النوع</label><select class="inp" name="kind"><option value="percent">نسبة %</option><option value="fixed">مبلغ ثابت</option></select></div>' +
        '<div class="field"><label>القيمة</label><input class="inp" name="value" type="number" min="1" step="1" required placeholder="10"></div>' +
      '</div><div class="grid3">' +
        '<div class="field"><label>حد أدنى للطلب (اختياري)</label><input class="inp" name="min_total" type="number" min="0" step="1" placeholder="0"></div>' +
        '<div class="field"><label>تاريخ الانتهاء (اختياري)</label><input class="inp" name="expires_at" type="date" dir="ltr"></div>' +
        '<div class="field"><label>حد الاستخدام (اختياري)</label><input class="inp" name="max_uses" type="number" min="1" step="1" placeholder="بدون حد"></div>' +
      '</div><div style="display:flex;gap:10px"><button class="btnx btnx--cyan" type="submit">' + ICON.plus + ' إنشاء الكود</button>' +
      '<button class="btnx btnx--ghost" type="button" id="genCode">كود عشوائي</button></div></form></div>' +
      '<div class="card"><div class="plist">' + (rows || '<div class="empty2">لسه مفيش كوبونات.</div>') + '</div></div>';

    document.getElementById('genCode').addEventListener('click', function () {
      document.querySelector('#cForm [name=code]').value = randCode();
    });
    document.getElementById('cForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      var f = e.target;
      var code = (f.code.value || randCode()).trim().toUpperCase();
      try {
        await SB.adminInsert('copy_coupons', {
          code: code, kind: f.kind.value, value: Number(f.value.value),
          min_total: Number(f.min_total.value || 0),
          expires_at: f.expires_at.value || null,
          max_uses: f.max_uses.value ? Number(f.max_uses.value) : null,
          active: true
        });
        await loadCoupons(); viewCoupons(); toast('الكود ' + code + ' ات عمل ✓');
      } catch (ex) { toast('مش قدرنا نعمل الكود: ' + (ex.message.indexOf('duplicate') > -1 ? 'الكود مستخدم قبل كده' : ex.message), true); }
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-delc]'), function (b) {
      b.addEventListener('click', async function () {
        if (!confirm('تحذف الكود؟')) return;
        try { await SB.adminDelete('copy_coupons', 'id=eq.' + b.dataset.delc); await loadCoupons(); viewCoupons(); toast('اتحذف'); }
        catch (e) { toast('مش قدرنا نحذف: ' + e.message, true); }
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (b) {
      b.addEventListener('click', function () {
        navigator.clipboard && navigator.clipboard.writeText(b.dataset.copy);
        toast('الكود اتنسخ: ' + b.dataset.copy);
      });
    });
  }

  /* ---------------- settings ---------------- */
  function viewSettings() {
    var s = state.settings || {};
    var F = function (name, label, val, ph, dir) {
      return '<div class="field"><label>' + label + '</label><input class="inp" name="' + name + '" value="' + esc(val || '') + '" placeholder="' + esc(ph || '') + '"' + (dir ? ' dir="' + dir + '"' : '') + '></div>';
    };
    document.getElementById('pane').innerHTML =
      '<div class="top"><div><h2>السوشيال والإعدادات</h2><div class="sub">أرقام التواصل ولينكات السوشيال اللي بتظهر في الهيدر والفوتر</div></div></div>' +
      '<div class="card"><form id="sForm">' +
        '<h3 style="margin:0 0 14px;font-size:16px">التواصل</h3>' +
        '<div class="grid3">' +
          F('whatsapp', 'رقم واتساب (بصيغة دولية بدون +)', s.whatsapp, '201282676848', 'ltr') +
          F('phone', 'رقم التليفون للعرض', s.phone, '+20 128 267 6848', 'ltr') +
          F('email', 'الإيميل', s.email, 'zoozhal76@gmail.com', 'ltr') +
        '</div>' +
        '<div class="field"><label>شريط الإعلان أعلى الموقع</label><input class="inp" name="announcement" value="' + esc(s.announcement || '') + '" placeholder="طباعة حرارية ثابتة · توصيل لكل مصر · طلب بقطعة واحدة"></div>' +
        '<h3 style="margin:22px 0 14px;font-size:16px">السوشيال ميديا</h3>' +
        '<div class="grid2">' +
          F('instagram', 'إنستجرام', s.instagram, 'https://instagram.com/…', 'ltr') +
          F('facebook', 'فيسبوك', s.facebook, 'https://facebook.com/…', 'ltr') +
          F('tiktok', 'تيك توك', s.tiktok, 'https://tiktok.com/@…', 'ltr') +
          F('snapchat', 'سناب شات', s.snapchat, 'https://snapchat.com/add/…', 'ltr') +
          F('youtube', 'يوتيوب', s.youtube, 'https://youtube.com/@…', 'ltr') +
          F('x', 'X (تويتر)', s.x, 'https://x.com/…', 'ltr') +
          F('telegram', 'تليجرام', s.telegram, 'https://t.me/…', 'ltr') +
          F('maps', 'لينك اللوكيشن', s.maps, 'https://maps.app.goo.gl/…', 'ltr') +
        '</div>' +
        '<div class="hint">لو رقم الواتساب متغير، بيتحدّث في كل أزرار الطلب في الموقع تلقائيًا.</div>' +
        '<div style="margin-top:16px"><button class="btnx btnx--cyan" type="submit">حفظ الإعدادات</button></div>' +
      '</form></div>';

    document.getElementById('sForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      var f = e.target;
      var patch = {
        whatsapp: f.whatsapp.value.replace(/[^0-9]/g, ''),
        phone: f.phone.value.trim(), email: f.email.value.trim(),
        announcement: f.announcement.value.trim(),
        instagram: f.instagram.value.trim(), facebook: f.facebook.value.trim(),
        tiktok: f.tiktok.value.trim(), snapchat: f.snapchat.value.trim(),
        youtube: f.youtube.value.trim(), x: f.x.value.trim(),
        telegram: f.telegram.value.trim(), maps: f.maps.value.trim(),
        updated_at: new Date().toISOString()
      };
      try { await SB.adminUpdate('copy_settings', 'id=eq.1', patch); await loadSettings(); toast('الإعدادات اتحفظت ✓'); }
      catch (ex) { toast('مش قدرنا نحفظ: ' + ex.message, true); }
    });
  }

  /* ---------------- boot ---------------- */
  (async function () {
    var s = SB.session();
    if (s && s.email) {
      state.email = s.email;
      try { await bootShell(); return; }
      catch (e) { SB.signOut(); }
    }
    loginView();
  })();
})();
