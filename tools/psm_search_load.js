// Load generated search PDFs (tools/psm_search_gen.js) into a Mailbox account on beta, through the same APIs the apps use.
//   node tools/psm_search_load.js prep <dataDir> <fromIdx> <toIdx>   upload envelopes (Operator) → assign → Open & Scan (customer)
//   node tools/psm_search_load.js scan <dataDir> <fromIdx> <toIdx>   Operator complete-scan with the item's PDF
// env: CUST_EMAIL (default qa.psm12661.main@softxpertdev.com), ALIAS_NAME (default "QA Main12661"), SITE (101), OP_EMAIL (anaheim-admin@),
//      BATCH (25), GAP_MS (3000 = min gap between API calls in this process), ENVELOPE (cover image path)
// State: <dataDir>/state.json (one writer per index range; prep and scan ranges must not overlap between running processes).
// Rate limit (x-ratelimit-limit 250, one scan lane uses ~16/min; 6 lanes = ~100/min): waits when < 100 calls remain; ≥GAP_MS between calls; on 429 pause 5 min; a second 429 within 10 min stops the process.
const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process');
const B = process.env.PSM_API || 'https://ml-api-beta.maillabs.com/api/v2';
const [cmd, dataDir, fromArg, toArg] = process.argv.slice(2); const FROM = +fromArg, TO = +toArg;
const CUST = process.env.CUST_EMAIL || 'qa.psm12661.main@softxpertdev.com', ALIAS = process.env.ALIAS_NAME || 'QA Main12661';
const SITE = process.env.SITE || '101', OPE = process.env.OP_EMAIL || 'anaheim-admin@softxpertdev.com';
const BATCH = +(process.env.BATCH || 25), GAP = +(process.env.GAP_MS || 3000);
const ENVELOPE = process.env.ENVELOPE || path.join(__dirname, '..', 'releases', 'R95', 'R95 S1', 'PSM-12661 - Mailbox - Open Mail Content on the Matching Page', '02_Test-Cases', 'test-files', 'envelope.png');
const ROOT = path.join(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(dataDir, 'manifest.json'), 'utf8')).filter((m) => m.idx >= FROM && m.idx <= TO);
const stFile = path.join(dataDir, `state-${cmd === 'scan' ? 'scan' : 'prep'}-${FROM}-${TO}.json`);
const prepStates = () => Object.assign({}, ...fs.readdirSync(dataDir).filter((f) => /^state-prep-.*json$/.test(f)).map((f) => JSON.parse(fs.readFileSync(path.join(dataDir, f), 'utf8'))));
const st = fs.existsSync(stFile) ? JSON.parse(fs.readFileSync(stFile, 'utf8')) : {};
const save = () => { const t = stFile + '.tmp'; fs.writeFileSync(t, JSON.stringify(st, null, 1)); for (let i = 0; ; i++) try { fs.renameSync(t, stFile); return; } catch (e) { if (i > 50) throw e; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50); } };
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let last = 0, last429 = 0;
async function api(method, url, { token, json, form, query } = {}) {
  for (;;) {
    const wait = last + GAP - Date.now(); if (wait > 0) await sleep(wait); last = Date.now();
    const u = B + '/' + url + (query ? '?' + new URLSearchParams(query) : '');
    const headers = { Accept: 'application/json' }; if (token) headers.Authorization = 'Bearer ' + token;
    let body; if (json) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(json); } else if (form) body = form;
    let r; try { r = await fetch(u, { method, headers, body, signal: AbortSignal.timeout(180000) }); } catch (e) { log('NET', method, url, e.message); if (form) return { status: 0, j: { net: e.message } }; await sleep(20000); continue; }
    if (r.status === 429) {
      if (Date.now() - last429 < 600000) { log('SECOND 429 — stopping'); save(); process.exit(3); }
      last429 = Date.now(); log('429 — pausing 5 min'); await sleep(300000); continue;
    }
    const left = r.headers.get('x-ratelimit-remaining'); if (left !== null && +left < 100) { log('allowance low', left, '— waiting 20 s'); last = Date.now() + 20000 - GAP; }
    const text = await r.text(); let j; try { j = JSON.parse(text); } catch { j = { raw: text.slice(0, 300) }; }
    return { status: r.status, j };
  }
}
// first output line is the header (blank for unsorted columns), so never trim before dropping it
const sql = (q) => { for (let t = 0; ; t++) { const o = execFileSync('node', [path.join(ROOT, 'tools', 'pma.js'), q], { cwd: ROOT, encoding: 'utf8' }); if (!/^ERROR/.test(o)) return o.split(/\r?\n/).slice(1).filter((l) => l.trim()).map((l) => l.split('\t')); if (t >= 3) throw new Error('DB ' + o.slice(0, 150)); } };
const opLogin = async () => { const { j } = await api('POST', 'operators/actions/auth', { json: { email: OPE, password: '12345678', rememberMe: true } }); const t = typeof j.data === 'string' ? j.data : j.data?.token; if (!t) throw new Error('operator login failed'); return t; };
const custLogin = async () => { const { j } = await api('POST', 'users/actions/auth', { json: { username: CUST, password: '12345678', rememberMe: false, brand_id: 6, recaptcha_token: null } }); if (!j.data?.token) throw new Error('customer login failed ' + JSON.stringify(j).slice(0, 200)); return j.data.token; };
const err = (j) => JSON.stringify(j).slice(0, 300);

async function prep() {
  const op = await opLogin(); const cust = await custLogin();
  const { j: aj } = await api('GET', `service-sites/${SITE}/users-aliases`, { token: op, query: { per_page: 20, search: ALIAS } });
  const al = (aj.data?.data || []).filter((a) => a.full_name === ALIAS); if (al.length !== 1) throw new Error('alias lookup: ' + err(aj));
  const { id: aliasId, user_id: userId } = al[0]; log('alias', aliasId, 'user', userId);
  const env = fs.readFileSync(ENVELOPE);
  const todo = manifest.filter((m) => !st[m.idx]?.opened);
  for (let i = 0; i < todo.length; i += BATCH) {
    const batch = todo.slice(i, i + BATCH);
    // 1. upload (only those without an item yet)
    const need = batch.filter((m) => !st[m.idx]?.itemId);
    if (need.length) {
      const maxOp = +sql(`SELECT id, mail_id FROM mail_operation WHERE service_site_id=${SITE} AND operation_id=27 ORDER BY id DESC LIMIT 1`)[0][0]; if (!(maxOp > 0)) throw new Error('no max op id');
      const fd = new FormData(); fd.append('has_oxi_file', '0'); fd.append('item_type', '1'); fd.append('envelope_type', '1');
      need.forEach((m, k) => { fd.append('cover_images[]', new Blob([env], { type: 'image/png' }), `env-${m.idx}.png`); fd.append(`carrier_ids[${k}]`, '1'); });
      need.forEach(() => fd.append('envelope_weight_array[]', ''));
      const u = await api('POST', `service-sites/${SITE}/items/actions/upload`, { token: op, form: fd });
      if (u.status !== 200 && u.status !== 0 && u.status !== 504) { log('UPLOAD FAIL', u.status, err(u.j)); save(); process.exit(2); }
      let rows = []; for (let t = 0; t < 10 && rows.length < need.length; t++) { await sleep(t ? 15000 : 3000); rows = sql(`SELECT mo.mail_id, i.barcode FROM mail_operation mo JOIN item i ON i.id=mo.mail_id WHERE mo.service_site_id=${SITE} AND mo.operation_id=27 AND mo.id>${maxOp} ORDER BY mo.mail_id`); }
      if (rows.length !== need.length) { log('UPLOAD COUNT MISMATCH', rows.length, need.length, JSON.stringify(rows).slice(0, 300)); save(); process.exit(2); }
      need.forEach((m, k) => { st[m.idx] = { itemId: +rows[k][0], barcode: rows[k][1], file: m.file }; }); save();
      log('uploaded', need.length, 'items', rows[0][0], '…', rows[rows.length - 1][0]);
    }
    // 2. assign
    const toAssign = batch.filter((m) => !st[m.idx].assigned);
    if (toAssign.length) {
      const ids = toAssign.map((m) => st[m.idx].itemId).join(',');
      const ops = sql(`SELECT id, mail_id FROM mail_operation WHERE operation_id=14 AND mail_id IN (${ids}) ORDER BY mail_id`);
      const opIds = ops.map((r) => +r[0]);
      const l = await api('POST', 'operations/actions/lock', { token: op, json: { ids: opIds, paginate: false } });
      const c = await api('POST', 'operations/actions/complete-assign', { token: op, json: { ids: opIds, user_id: userId, user_alias_id: aliasId, carrier_ids: opIds.map(() => 1) } });
      if (c.status !== 200) { log('ASSIGN FAIL', l.status, c.status, err(c.j)); save(); process.exit(2); }
      toAssign.forEach((m) => { st[m.idx].assigned = true; }); save(); log('assigned', opIds.length, 'lock', l.status);
    }
    // 3. Open & Scan (customer)
    const toOpen = batch.filter((m) => !st[m.idx].opened);
    if (toOpen.length) {
      const o = await api('POST', 'items/actions/open', { token: cust, json: { ids: toOpen.map((m) => st[m.idx].itemId) } });
      if (o.status !== 200 || o.j.status === 0) { log('OPEN FAIL', o.status, err(o.j)); save(); process.exit(2); }
      toOpen.forEach((m) => { st[m.idx].opened = true; }); save(); log('open requested', toOpen.length);
    }
  }
  log('prep done', Object.keys(st).length);
}

async function scan() {
  const prepSt = prepStates(); let op = await opLogin(); let n = 0;
  const todo = manifest.filter((m) => prepSt[m.idx]?.opened && !st[m.idx]?.scanned);
  for (let i = 0; i < todo.length; i += BATCH) {
    const batch = todo.slice(i, i + BATCH);
    const rows = sql(`SELECT mail_id, id, last_status_id FROM mail_operation WHERE operation_id IN (7,8) AND mail_id IN (${batch.map((m) => prepSt[m.idx].itemId).join(',')}) ORDER BY id`);
    const ops = Object.fromEntries(rows.map((r) => [r[0], +r[1]])), done = new Set(rows.filter((r) => r[2] === '4').map((r) => r[0]));
    const lockIds = Object.entries(ops).filter(([k]) => !done.has(k)).map(([, v]) => v);
    if (lockIds.length) { const l = await api('POST', 'operations/actions/lock', { token: op, json: { ids: lockIds, paginate: false } }); if (l.status !== 200) log('LOCK', l.status, err(l.j)); }
    for (const m of batch) {
      const p = prepSt[m.idx]; const opId = ops[String(p.itemId)]; if (!opId) { log('no scan op for', m.idx, p.itemId); continue; }
      if (done.has(String(p.itemId))) { st[m.idx] = { scanned: true, opId }; save(); continue; }
      const fd = new FormData(); fd.append('id', String(opId));
      fd.append('images[]', new Blob([fs.readFileSync(path.join(dataDir, 'pdf', m.file))], { type: 'application/pdf' }), m.file);
      fd.append('pdf_pages_counts[]', String(m.pages.length));
      let r = await api('POST', 'operations/actions/complete-scan', { token: op, form: fd });
      if (r.status === 401) { op = await opLogin(); r = await api('POST', 'operations/actions/complete-scan', { token: op, form: fd }); }
      if (r.status !== 200 || r.j.status === 0) { log('SCAN FAIL', m.idx, p.itemId, opId, r.status, err(r.j)); st[m.idx] = { failed: r.status }; save(); continue; }
      st[m.idx] = { scanned: true, opId, at: new Date().toISOString() }; save(); n++;
      if (n % 25 === 0) log('scanned', n, 'last idx', m.idx);
    }
  }
  log('scan done', n);
}
(cmd === 'prep' ? prep() : scan()).catch((e) => { log('ERROR', e.message); save(); process.exit(1); });
