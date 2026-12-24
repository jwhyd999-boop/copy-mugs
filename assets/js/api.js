/* COPY — طبقة الاتصال (REST مباشر، من غير مكتبات خارجية) */
window.SB = (function () {
  var CFG = window.COPY_SB || {};
  var URLB = CFG.url, ANON = CFG.anon;
  var KEY = 'copy_admin_session';

  function readSession() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function writeSession(s) { if (s) localStorage.setItem(KEY, JSON.stringify(s)); else localStorage.removeItem(KEY); }

  async function raw(path, opts) {
    opts = opts || {};
    var headers = Object.assign({ apikey: ANON, 'Content-Type': 'application/json' }, opts.headers || {});
    var res = await fetch(URLB + path, { method: opts.method || 'GET', headers: headers, body: opts.body });
    var text = await res.text();
    var data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
    if (!res.ok) {
      var msg = (data && (data.message || data.msg || data.error_description || data.error)) || ('HTTP ' + res.status);
      var err = new Error(msg); err.status = res.status; err.data = data; throw err;
    }
    return data;
  }

  async function signIn(email, password) {
    var d = await raw('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email: email, password: password }) });
    var s = { access_token: d.access_token, refresh_token: d.refresh_token, expires_at: Date.now() + ((d.expires_in || 3600) * 1000), email: (d.user && d.user.email) || email };
    writeSession(s); return s;
  }

  async function refreshSession() {
    var s = readSession(); if (!s || !s.refresh_token) return null;
    try {
      var d = await raw('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: s.refresh_token }) });
      var n = { access_token: d.access_token, refresh_token: d.refresh_token, expires_at: Date.now() + ((d.expires_in || 3600) * 1000), email: s.email };
      writeSession(n); return n;
    } catch (e) { writeSession(null); return null; }
  }

  async function token() {
    var s = readSession(); if (!s) return null;
    if (s.expires_at && s.expires_at - 60000 < Date.now()) { var n = await refreshSession(); return n && n.access_token; }
    return s.access_token;
  }

  async function authReq(path, opts) {
    opts = opts || {};
    var t = await token();
    if (!t) { var e0 = new Error('unauthorized'); e0.status = 401; throw e0; }
    var headers = Object.assign({ Authorization: 'Bearer ' + t }, opts.headers || {});
    try {
      return await raw(path, Object.assign({}, opts, { headers: headers }));
    } catch (e) {
      if (e.status === 401) {
        var n = await refreshSession();
        if (n) { headers.Authorization = 'Bearer ' + n.access_token; return await raw(path, Object.assign({}, opts, { headers: headers })); }
        writeSession(null);
      }
      throw e;
    }
  }

  function qs(q) { return q ? '?' + q : ''; }

  /* قراءة عامة (زوار) */
  function get(table, query) { return raw('/rest/v1/' + table + qs(query), { headers: { Authorization: 'Bearer ' + ANON } }); }
  /* عمليات المدير */
  function adminGet(table, query) { return authReq('/rest/v1/' + table + qs(query)); }
  function adminInsert(table, row) { return authReq('/rest/v1/' + table, { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify(row) }); }
  function adminUpdate(table, query, patch) { return authReq('/rest/v1/' + table + qs(query), { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify(patch) }); }
  function adminDelete(table, query) { return authReq('/rest/v1/' + table + qs(query), { method: 'DELETE', headers: { Prefer: 'return=representation' } }); }
  function rpc(fn, args) { return raw('/rest/v1/rpc/' + fn, { method: 'POST', body: JSON.stringify(args || {}), headers: { Authorization: 'Bearer ' + ANON } }); }

  async function upload(file, prefix) {
    var t = await token();
    if (!t) throw new Error('unauthorized');
    var ext = (String(file.name || '').split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    var path = (prefix || 'products') + '/' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
    var res = await fetch(URLB + '/storage/v1/object/copy-images/' + path, {
      method: 'POST',
      headers: { apikey: ANON, Authorization: 'Bearer ' + t, 'Content-Type': file.type || 'image/jpeg', 'x-upsert': 'true' },
      body: file
    });
    if (!res.ok) { var tx = await res.text(); var e = new Error('upload ' + res.status + ' ' + tx.slice(0, 120)); e.status = res.status; throw e; }
    return URLB + '/storage/v1/object/public/copy-images/' + path;
  }

  return {
    signIn: signIn, signOut: function () { writeSession(null); }, session: readSession,
    get: get, adminGet: adminGet, adminInsert: adminInsert, adminUpdate: adminUpdate, adminDelete: adminDelete,
    rpc: rpc, upload: upload, url: URLB, anon: ANON
  };
})();
