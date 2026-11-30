// phpMyAdmin query helper for the PSM PRESTAGE DB (PRE_* vars in .env, behind HTTP basic auth). Never prints credentials.
// node tools/pma_pre.js "SELECT ..."   → prints rows as TSV (header first)
require('fs').readFileSync(require('path').join(__dirname, '..', '.env'), 'utf8').split(/\r?\n/).forEach((l) => {
  const m = l.match(/^([A-Z_]+)=(.*)$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
});
const BASE = process.env.PRE_DB_PMA_URL.replace(/\/?$/, '/');
const BASIC = 'Basic ' + Buffer.from(process.env.PRE_PMA_BASIC_USER + ':' + process.env.PRE_PMA_BASIC_PASSWORD).toString('base64');
const fetchB = (u, o = {}) => fetch(u, { ...o, headers: { ...(o.headers || {}), Authorization: BASIC } });
const jar = {};
const cookie = () => Object.entries(jar).map(([k, v]) => `${k}=${v}`).join('; ');
const keep = (r) => { for (const c of r.headers.getSetCookie?.() || []) { const [kv] = c.split(';'); const i = kv.indexOf('='); const v = kv.slice(i + 1); if (v === 'deleted') delete jar[kv.slice(0, i)]; else jar[kv.slice(0, i)] = v; } };
const tokenOf = (h) => (h.match(/name="token" value="([^"]+)"/) || h.match(/"token":"([^"]+)"/) || [])[1];
const dec = (s) => s.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').trim();

async function login() {
  let r = await fetchB(BASE, { headers: { Cookie: cookie() } }); keep(r); const h = await r.text();
  const body = new URLSearchParams({ pma_username: process.env.PRE_DB_USER, pma_password: process.env.PRE_DB_PASSWORD, server: '1', token: tokenOf(h), route: '/' });
  r = await fetchB(BASE + 'index.php?route=/', { method: 'POST', headers: { Cookie: cookie(), 'Content-Type': 'application/x-www-form-urlencoded' }, body, redirect: 'manual' }); keep(r);
  r = await fetchB(BASE + 'index.php?route=/', { headers: { Cookie: cookie() } }); keep(r);
  const t = tokenOf(await r.text()); if (!t) throw new Error('pma login failed'); return t;
}

async function query(sql) {
  const token = await login();
  const body = new URLSearchParams({ route: '/sql', db: process.env.PRE_DB_NAME, sql_query: sql, token, ajax_request: 'true', ajax_page_request: 'true', server: '1', pos: '0', session_max_rows: '500' });
  const r = await fetchB(BASE + 'index.php?route=/sql', { method: 'POST', headers: { Cookie: cookie(), 'Content-Type': 'application/x-www-form-urlencoded', 'X-Requested-With': 'XMLHttpRequest' }, body });
  const j = await r.json().catch(() => null); if (!j) throw new Error('bad response ' + r.status);
  const html = j.message || '';
  if (!j.success || /alert-danger|error/.test(html) && !/table_results/.test(html)) { console.log('ERROR', dec(html || j.error || JSON.stringify(j)).slice(0, 600)); return; }
  const tb = (html.match(/<table[^>]*table_results[\s\S]*?<\/table>/) || [])[0];
  if (!tb) { console.log(dec(html).slice(0, 400) || '(no rows)'); return; }
  const head = [...(tb.match(/<thead[\s\S]*?<\/thead>/) || [''])[0].matchAll(/<th[^>]*class="[^"]*column_heading[^"]*"[^>]*>([\s\S]*?)<\/th>/g)].map((m) => dec(m[1]).split('\n')[0].trim());
  console.log(head.join('\t'));
  const tbody = (tb.match(/<tbody[\s\S]*?<\/tbody>/) || [''])[0];
  for (const row of tbody.match(/<tr[\s\S]*?<\/tr>/g) || []) {
    const cells = [...row.matchAll(/<td[^>]*class="[^"]*data[^"]*"[^>]*>([\s\S]*?)<\/td>/g)].map((m) => dec(m[1]).replace(/\s+/g, ' '));
    console.log(cells.join('\t'));
  }
}
query(process.argv[2]).catch((e) => console.log('ERROR', e.message));
