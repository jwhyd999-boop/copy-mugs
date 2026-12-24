/* COPY — تحميل بيانات المتجر من قاعدة البيانات (مع كاش سريع) */
window.COPY_STORE = (function () {
  var D = window.COPY;
  var CACHE = 'copy_cache_v1';

  var mapProduct = function (r) {
    return {
      id: r.id, cat: r.cat, badge: r.badge || null,
      ar: r.name_ar, en: r.name_en || r.name_ar,
      price: Number(r.price) || 0,
      old: r.old_price === null || r.old_price === undefined ? null : Number(r.old_price),
      img: (r.images && r.images[0]) || '',
      imgs: r.images || [],
      sizes: r.sizes || [],
      descAr: r.desc_ar || '', descEn: r.desc_en || '',
      specsAr: r.specs_ar || [], specsEn: r.specs_en || []
    };
  };

  var SOCIALS = [
    ['whatsapp', 'WhatsApp'], ['instagram', 'Instagram'], ['facebook', 'Facebook'],
    ['tiktok', 'TikTok'], ['snapchat', 'Snapchat'], ['youtube', 'YouTube'],
    ['x', 'X'], ['telegram', 'Telegram'], ['maps', 'Google Maps']
  ];

  function applySettings(s) {
    if (!s) return;
    if (s.whatsapp) D.brand.whatsapp = String(s.whatsapp).replace(/[^0-9]/g, '');
    if (s.phone) D.brand.phoneDisplay = s.phone;
    if (s.email) D.brand.email = s.email;
    if (typeof s.announcement === 'string') D.brand.announcement = s.announcement;
    var list = [];
    SOCIALS.forEach(function (pair) {
      var id = pair[0], label = pair[1], href = s[id] || '';
      if (id === 'whatsapp' && !href && D.brand.whatsapp) href = 'https://wa.me/' + D.brand.whatsapp;
      list.push({ id: id, label: label, href: href });
    });
    D.brand.socials.length = 0;
    list.forEach(function (x) { D.brand.socials.push(x); });
  }

  function apply(data) {
    var prods = (data.products || []).map(mapProduct);
    D.products.length = 0;
    prods.forEach(function (p) { D.products.push(p); });
    D.reviews = (data.reviews || []).map(function (r) {
      return { id: r.id, name: r.name, textAr: r.text_ar || '', textEn: r.text_en || '', rating: r.rating || 5 };
    });
    applySettings(data.settings);
  }

  function readCache() { try { return JSON.parse(localStorage.getItem(CACHE) || 'null'); } catch (e) { return null; } }
  function writeCache(d) { try { localStorage.setItem(CACHE, JSON.stringify({ ts: Date.now(), data: d })); } catch (e) {} }

  async function load() {
    var out = await Promise.all([
      SB.get('copy_products', 'select=*&active=eq.true&order=sort.asc,created_at.desc'),
      SB.get('copy_settings', 'select=*&id=eq.1'),
      SB.get('copy_reviews', 'select=*&active=eq.true&order=sort.asc,created_at.desc')
    ]);
    var data = { products: out[0] || [], settings: (out[1] || [])[0] || null, reviews: out[2] || [] };
    writeCache(data);
    return data;
  }

  var ready = (async function () {
    var cached = readCache();
    if (cached && cached.data) { try { apply(cached.data); } catch (e) {} }
    try {
      var fresh = await load();
      apply(fresh);
    } catch (e) {
      if (window.console) console.warn('COPY store:', e.message);
    }
    return true;
  })();

  return {
    ready: ready,
    reload: async function () { var d = await load(); apply(d); return d; },
    apply: apply
  };
})();
