// R94 S2+S3 Beta regression — test-data prep (orchestrator only; executors never create accounts).
// node tools/r94reg_prep.js <plan.json> <out.json> [phase]   phases: accounts | upload | assign | requests | all (default)
// Never prints tokens or passwords. Accounts are created through the Manager API (signup is failing on beta 2026-12-02),
// activated, password = beta default; items: Bulk Upload at the store → lock + complete-assign; requests via the customer API.
const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process');
const { call: mgr } = require('./psm_mgr_api');
const B = process.env.PSM_API || 'https://ml-api-beta.maillabs.com/api/v2';
const [planFile, outFile, phase = 'all'] = process.argv.slice(2);
const plan = JSON.parse(fs.readFileSync(planFile, 'utf8'));
const out = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : { accounts: {} };
const save = () => fs.writeFileSync(outFile, JSON.stringify(out, null, 1));
const STORES = { // instore → address, plan, site, operator
  6: { address: 1004, plan: 9371, site: 101, op: 'anaheim-admin@softxpertdev.com', city: 'Anaheim' },
  920: { address: 2009, plan: 16361, site: 1022, op: 'albuquerque-admin@softxpertdev.com', city: 'Albuquerque' },
  1146: { address: 2235, plan: 17714, site: 1248, op: 'atlanta-admin@softxpertdev.com', city: 'Atlanta' },
  8: { address: 1068, plan: 7667, site: 111, op: 'abdelrahman.gaber@softxpertdev.com', city: 'DEMO' },
};
const j = async (r) => { const t = await r.text(); try { return { status: r.status, body: JSON.parse(t) }; } catch { return { status: r.status, body: t.slice(0, 300) }; } };
const toks = {};
async function token(who) {
  if (toks[who]) return toks[who];
  const isUser = who.startsWith('user:'); const id = who.replace(/^user:/, '');
  const r = await j(await fetch(B + (isUser ? '/users/actions/auth' : '/operators/actions/auth'), { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(isUser ? { username: id, password: '12345678', rememberMe: false, brand_id: Number(process.env['BRAND_' + id.replace(/[^a-z0-9]/gi, '_')] || (/\.d\d@/.test(id) ? 8 : 6)), recaptcha_token: null } : { email: id, password: '12345678', rememberMe: false }) }));
  const t = typeof r.body.data === 'string' ? r.body.data : r.body.data?.token; if (!t) throw new Error(`login failed for ${id}: ${r.status} ${JSON.stringify(r.body).slice(0, 200)}`);
  return (toks[who] = t);
}
const api = async (who, method, p, body) => j(await fetch(B + p, { method, headers: { Authorization: 'Bearer ' + await token(who), Accept: 'application/json', 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }));

async function accounts() {
  for (const a of plan.accounts) {
    const rec = out.accounts[a.key] || (out.accounts[a.key] = { key: a.key, executor: a.executor, email: a.email, name: `${a.first} ${a.last}` });
    if (!rec.account_id) {
      let found = (await mgr('GET', `/accounts?search=${encodeURIComponent(a.email)}&page=1`)).body?.data?.data?.find((x) => x.main_user?.email === a.email);
      if (!found) {
        const main = a.stores[0]; const S = (s) => STORES[s];
        const body = { first_name: a.first, last_name: a.last, email: a.email, phone: a.phone, username: a.email, store_id: main, plan_id: S(main).plan, address_id: S(main).address, account_type: 0, activate_account: 1, terms_and_conditions: 1, non_company_managed_acknowledgement: null, plan_type: 2, phone_country_code: 'US', is_demo_account: true, main_store_id: main, plan_ids: a.stores.map((s) => S(s).plan), address_ids: a.stores.map((s) => S(s).address) };
        const c = await mgr('POST', `/stores/${main}/accounts`, body); console.log(a.key, 'create', c.status, JSON.stringify(c.body).slice(0, 160));
        found = (await mgr('GET', `/accounts?search=${encodeURIComponent(a.email)}&page=1`)).body?.data?.data?.find((x) => x.main_user?.email === a.email);
        if (!found) { console.log(a.key, 'NOT FOUND after create'); continue; }
      }
      rec.account_id = found.id; rec.account_number = found.account_number; rec.user_id = found.main_user.user_code_num;
      const pw = await mgr('PUT', `/users/${rec.user_id}`, { new_password: '12345678', confirm_password: '12345678' }); console.log(a.key, 'password', pw.status);
      save();
    }
    if (!rec.subs) {
      const s = await api('user:' + a.email, 'GET', `/accounts/${rec.account_id}/account-store-subscriptions?with_address=1&with_store=1&per_page=20&page=1`);
      rec.subs = {};
      for (const x of s.body.data?.data || []) {
        const site = x.store?.main_service_site_id; const st = Object.entries(STORES).find(([, v]) => v.site === site);
        const al = await api(st ? st[1].op : STORES[6].op, 'GET', `/service-sites/${site}/users-aliases?per_page=20&search=${encodeURIComponent(a.last)}`);
        const alias = (al.body.data?.data || []).find((y) => y.user_id === rec.user_id);
        rec.subs[st ? st[0] : x.instore_id] = { sub_id: x.id, instore: x.instore_id, site, mailbox: x.mailbox_number, status: x.subscription_status, alias_id: alias?.id ?? null };
      }
      console.log(a.key, rec.account_number, JSON.stringify(rec.subs)); save();
    }
  }
}

async function upload() {
  const need = {}; for (const a of plan.accounts) for (const [s, n] of Object.entries(a.items || {})) { const got = (out.accounts[a.key]?.items?.[s] || []).length; need[s] = (need[s] || 0) + Math.max(0, n - got); }
  out.pending = out.pending || {};
  for (const [s, n] of Object.entries(need)) {
    const S = STORES[s]; const have = (await pendingOps(s)).filter((o) => !(out.used || []).includes(o.id));
    const missing = n - have.length; console.log('store', s, 'need', n, 'fresh pending available', have.length);
    if (missing > 0 && !(out.reuseExistingPending)) {
      for (let left = missing; left > 0; left -= 20) {
        const cnt = Math.min(20, left);
        try { const o = execFileSync('node', [path.join(__dirname, 'psm_bulk_upload.js'), S.op, String(cnt), path.join(__dirname, '..', 'test', 'psm-12419', 'envelope-sample.png'), process.env.SHOTS || process.env.TEMP], { encoding: 'utf8', env: { ...process.env, PW_CHANNEL: process.env.PW_CHANNEL || 'chrome' }, timeout: 600000 }); console.log('upload', s, cnt, (o.match(/POSTS.*/) || [''])[0].slice(0, 300)); } catch (e) { console.log('upload ERR', s, e.message.slice(0, 300)); }
      }
    }
  }
}
async function pendingOps(s) {
  const S = STORES[s]; let all = [];
  const first = await api(S.op, 'GET', `/service-sites/${S.site}/operations?status_ids[]=57&per_page=50&page=1`); const last = first.body.data?.last_page || 1; all = first.body.data?.data || [];
  for (let page = Math.max(2, last - 8); page <= last; page++) { const p = await api(S.op, 'GET', `/service-sites/${S.site}/operations?status_ids[]=57&per_page=50&page=${page}`); all = all.concat(p.body.data?.data || []); }
  // only items with no earlier history (fresh uploads): created today, envelope type
  const since = process.env.SINCE || new Date().toISOString().slice(0, 10);
  return all.filter((o) => String(o.created_at || '').slice(0, 10) >= since);
}

async function assign() {
  out.used = out.used || [];
  for (const s of Object.keys(STORES)) {
    const accs = plan.accounts.filter((a) => a.items?.[s]); if (!accs.length) continue;
    let pool = (await pendingOps(s)).filter((o) => !out.used.includes(o.id)).sort((x, y) => x.id - y.id);
    for (const a of accs) {
      const rec = out.accounts[a.key]; const sub = rec.subs?.[s]; rec.items = rec.items || {}; rec.items[s] = rec.items[s] || [];
      if (!sub?.alias_id) { console.log(a.key, 'no alias at', s); continue; }
      while (rec.items[s].length < a.items[s] && pool.length) {
        const op = pool.shift(); out.used.push(op.id);
        const l = await api(STORES[s].op, 'POST', '/operations/actions/lock', { ids: [op.id], paginate: false });
        const c = await api(STORES[s].op, 'POST', '/operations/actions/complete-assign', { ids: [op.id], user_id: rec.user_id, user_alias_id: sub.alias_id, carrier_ids: [1] });
        if (c.status === 200) rec.items[s].push({ op: op.id, item_id: op.item_id || op.item?.id, barcode: op.item?.barcode || null });
        else console.log(a.key, 'assign fail', op.id, l.status, c.status, JSON.stringify(c.body).slice(0, 200));
        save();
      }
      console.log(a.key, 'store', s, 'items', rec.items[s].map((x) => `${x.item_id}:${x.barcode}`).join(' '));
    }
  }
}

async function requests() {
  const opMap = { scan: ['/items/actions/open', {}], shred: ['/items/actions/shred', { ddc: 0 }], discard: ['/items/actions/recycle', { ddc: 0 }] };
  for (const a of plan.accounts) {
    const rec = out.accounts[a.key]; rec.requests = rec.requests || {};
    for (const [s, list] of Object.entries(a.requests || {})) for (const [idx, kind] of Object.entries(list)) {
      const it = rec.items?.[s]?.[Number(idx)]; if (!it || rec.requests[`${s}:${idx}`]) continue;
      const [p, extra] = opMap[kind]; const r = await api('user:' + a.email, 'POST', p, { ids: [it.item_id], ...extra });
      rec.requests[`${s}:${idx}`] = { kind, item_id: it.item_id, barcode: it.barcode, status: r.status, msg: r.status === 200 ? 'ok' : JSON.stringify(r.body).slice(0, 200) };
      console.log(a.key, kind, it.barcode, r.status, rec.requests[`${s}:${idx}`].msg); save();
    }
  }
}

(async () => {
  if (['accounts', 'all'].includes(phase)) await accounts();
  if (['upload', 'all'].includes(phase)) await upload();
  if (['assign', 'all'].includes(phase)) await assign();
  if (['requests', 'all'].includes(phase)) await requests();
  save(); console.log('DONE', phase);
})().catch((e) => { console.log('ERR', e.message); save(); process.exitCode = 1; });
