// Manager (beta) API helper. Logs in once through the Manager web app (headless), caches the admin token in $TEMP, then calls the API.
// Never prints tokens or passwords.
//   node tools/psm_mgr_api.js <METHOD> <path> [jsonBody]          e.g. POST /stores/6/accounts '{...}'
// env: MGR_URL (default https://managerbeta.postscanmail.com), API (default https://ml-api-beta.maillabs.com/api/v2), PW_CHANNEL
const fs = require('fs'); const path = require('path');
const M = process.env.MGR_URL || 'https://managerbeta.postscanmail.com';
const API = process.env.API || 'https://ml-api-beta.maillabs.com/api/v2';
const cache = path.join(process.env.TEMP || '.', 'psm_mgr_tok_' + M.replace(/[^a-z0-9]/gi, '_') + '.json');
async function login() {
  const { chromium } = require('playwright');
  const b = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {}); const p = await b.newPage();
  let got = null;
  p.on('response', async (r) => { if (/admins\/actions\/auth/.test(r.url()) && r.request().method() === 'POST') { try { const j = await r.json(); const h = r.request().headers(); got = { token: j.data.token, hdr: Object.fromEntries(Object.entries(h).filter(([k]) => /^x-client/.test(k))) }; } catch {} } });
  await p.goto(M + '/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(6000);
  await p.locator('input[type=text],input[type=email],input:not([type])').filter({ visible: true }).first().fill('helmy');
  await p.locator('input[type=password]').filter({ visible: true }).first().fill('1234');
  await p.keyboard.press('Enter'); for (let i = 0; i < 30 && !got; i++) await p.waitForTimeout(500);
  await b.close(); if (!got) throw new Error('manager login failed');
  fs.writeFileSync(cache, JSON.stringify(got)); return got;
}
async function call(method, p, body, retry = true) {
  const s = fs.existsSync(cache) ? JSON.parse(fs.readFileSync(cache, 'utf8')) : await login();
  const r = await fetch(API + p, { method, headers: { Authorization: 'Bearer ' + s.token, Accept: 'application/json', 'Content-Type': 'application/json', ...s.hdr }, body: body ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined });
  if (r.status === 401 && retry) { fs.rmSync(cache, { force: true }); return call(method, p, body, false); }
  const t = await r.text(); let j; try { j = JSON.parse(t); } catch { j = t; } return { status: r.status, body: j };
}
module.exports = { call };
if (require.main === module) {
  const [method, p, body] = process.argv.slice(2);
  call(method, p, body).then((r) => console.log(r.status, JSON.stringify(r.body).slice(0, Number(process.env.MAXLEN || 3000)))).catch((e) => { console.log('ERR', e.message); process.exitCode = 1; });
}
