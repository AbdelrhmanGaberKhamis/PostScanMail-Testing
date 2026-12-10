// Mailbox: capture Filter by Address options, row address pills and the sidebar address box.
// node tools/psm_filter_check.js <app base> <api base> <username> <out dir> <tag>
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [APP, API, USER, OUT, TAG] = process.argv.slice(2);
(async () => {
  const a = await (await fetch(API + '/users/actions/auth', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ username: USER, password: '12345678', rememberMe: true, brand_id: 6, recaptcha_token: null }) })).json();
  const tok = a.data?.token || a.data; if (typeof tok !== 'string') { console.log('LOGIN FAILED', JSON.stringify(a).slice(0, 200)); return; }
  const b = await chromium.launch({ channel: 'chrome' }); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript((t) => { if (!localStorage.getItem('auth_token')) { localStorage.setItem('auth_token', t); localStorage.setItem('auth_token_date', String(Date.now())); } }, tok);
  const p = await ctx.newPage();
  await p.goto(APP + '/mail/inbox', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(12000); await p.keyboard.press('Escape'); await p.waitForTimeout(800);
  fs.mkdirSync(OUT, { recursive: true });
  await p.screenshot({ path: path.join(OUT, `${TAG}-1-inbox.png`) });
  const rows = await p.evaluate(() => { const out = []; document.querySelectorAll('*').forEach((e) => { if (e.childElementCount === 0 && /^\d{6,10}$/.test(e.textContent.trim())) { let r = e; for (let i = 0; i < 6 && r; i++) { r = r.parentElement; if (r && (r.innerText.match(/d{6,10}/g) || []).length > 1) { r = null; break; } } if (!r) { r = e; for (let i = 0; i < 6 && r && (r.parentElement.innerText.match(/d{6,10}/g) || []).length < 2; i++) r = r.parentElement; } out.push(((r && r.innerText) || '').replace(/\s+/g, ' ').slice(0, 160)); } }); return out; });
  console.log('ROWS', rows.length); rows.forEach((r) => console.log('  ' + r));
  const side = (await p.locator('body').innerText()).replace(/\s+/g, ' ').match(/Here (is|are) your mailing address(es)?:.{0,260}/);
  console.log('SIDEBAR', side ? side[0] : 'not found');
  const f = p.locator('.action-btn').filter({ hasText: 'Filter by Address' });
  console.log('FILTER BUTTON VISIBLE', await f.count());
  if (await f.count()) { await f.first().click(); await p.waitForTimeout(2000); await p.screenshot({ path: path.join(OUT, `${TAG}-2-filter.png`) });
    const opts = await p.evaluate(() => { const m = [...document.querySelectorAll('.dropdown-menu, [role=menu], [role=listbox], .filter-menu, ul')].filter((x) => x.offsetParent && /All/.test(x.innerText)); return m.map((x) => x.innerText.replace(/\s+/g, ' ').slice(0, 400)); });
    console.log('FILTER OPTIONS', JSON.stringify(opts)); }
  const pills = await p.evaluate(() => [...document.querySelectorAll('*')].filter((e) => e.childElementCount === 0 && /^[A-Z][a-zA-Z .]+,\s*(\.\.\.\s*)?[A-Z]{2}$/.test(e.textContent.trim()) && e.offsetParent).map((e) => e.textContent.trim() + ' bg=' + getComputedStyle(e.closest('[class]') || e).backgroundColor));
  console.log('PILLS', JSON.stringify([...new Set(pills)]));
  await b.close();
})();
