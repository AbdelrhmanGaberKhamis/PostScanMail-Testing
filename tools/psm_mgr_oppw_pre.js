// Saved 2026-12-07. Prestage DB passwords are obfuscated, so this is how operator logins get password 12345678 (Manager UI, PUT /operators/{id}).
// Prestage Manager: Store <id> → Edit → Operators → expand operator <opId> → password 12345678 → Save.
// node mgr_setpw.js <storeId> <opId> [<opId> ...]
const { chromium } = require('playwright');
const M = process.env.MGR_URL || 'https://manager-prestage.postscanmail.com';
const out = process.env.SHOTS || process.env.TEMP;
const [store, ...ops] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 } }); const p = await ctx.newPage();
  const calls = [];
  ctx.on('response', async (r) => {
    if (!/api\/v2/.test(r.url()) || r.request().method() === 'GET' || /admins\/actions\/auth/.test(r.url())) return;
    let t = ''; try { t = (await r.text()).slice(0, 120); } catch (e) { t = ''; }
    calls.push(`${r.request().method()} ${r.url().replace(/.*api\/v2/, '').slice(0, 80)} ${r.status()} => ${t}`);
  });
  await p.goto(M + '/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(6000);
  await p.locator('input[type=text],input[type=email],input:not([type])').filter({ visible: true }).first().fill('helmy');
  await p.locator('input[type=password]').filter({ visible: true }).first().fill('1234'); await p.keyboard.press('Enter'); await p.waitForTimeout(8000);
  await p.goto(`${M}/dashboard/stores-list/${store}/edit`, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(10000);
  await p.getByText('Operators', { exact: true }).filter({ visible: true }).first().click(); await p.waitForTimeout(6000);
  const heads = p.locator('text=/^(Admin|Operator|PSM Support|Account Owner|Manager)$/');
  for (const id of ops) {
    const pw = p.locator(`#password-${id}`);
    if (!(await pw.count())) { console.log(id, 'no form on this store'); continue; }
    for (let i = 0; i < await heads.count() && !(await pw.isVisible()); i++) {
      await heads.nth(i).click().catch(() => {}); await p.waitForTimeout(1500);
      if (!(await pw.isVisible())) { await heads.nth(i).click().catch(() => {}); await p.waitForTimeout(800); }
    }
    if (!(await pw.isVisible())) { console.log(id, 'panel not opened'); continue; }
    console.log(id, 'email', await p.locator(`#email-${id}`).inputValue());
    await pw.fill('12345678');
    const n0 = calls.length;
    await p.getByRole('button', { name: 'Save', exact: true }).filter({ visible: true }).first().click(); await p.waitForTimeout(6000);
    console.log(id, 'save calls', calls.slice(n0).join(' | ') || 'none');
    await p.screenshot({ path: `${out}/setpw-${id}.png` });
  }
  await b.close();
})();
