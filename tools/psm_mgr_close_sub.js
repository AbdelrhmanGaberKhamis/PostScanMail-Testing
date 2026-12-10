// Manager: Close Account → tick ONE store subscription (by its label text) → Confirm → "Deactivate subscription".
// node tools/psm_mgr_close_sub.js <manager base, e.g. https://managerbeta.postscanmail.com> <customerId> "<store label regex, e.g. Anaheim>" [shotDir] [--dry]
const { chromium } = require('playwright'); const path = require('path');
const [M, id, label, shotDir = process.env.TEMP, dry] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' }); const p = await b.newPage({ viewport: { width: 1440, height: 1200 } });
  const calls = []; p.on('response', async (r) => { if (r.request().method() !== 'GET' && /api\/v2/.test(r.url()) && !/auth|refresh|broadcast/.test(r.url())) calls.push(`${new Date().toISOString()} ${r.request().method()} ${r.url().split('/api/v2')[1].replace(/\?_=\d+/, '')} ${(r.request().postData() || '').slice(0, 200)} -> ${r.status()} ${(await r.text().catch(() => '')).slice(0, 250)}`); });
  const shot = (n) => p.screenshot({ path: path.join(shotDir, `close-${id}-${n}.png`) }).catch(() => {});
  try {
    await p.goto(M + '/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(6000);
    await p.locator('input[type=text],input[type=email],input:not([type])').filter({ visible: true }).first().fill('helmy');
    await p.locator('input[type=password]').filter({ visible: true }).first().fill('1234');
    await p.keyboard.press('Enter'); await p.waitForTimeout(8000);
    await p.goto(M + '/dashboard/customers/' + id, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(10000);
    await p.getByRole('button', { name: 'Close Account', exact: true }).filter({ visible: true }).first().click(); await p.waitForTimeout(3000);
    const dlg = p.locator('.modal-content').filter({ visible: true }).last();
    console.log('DIALOG', (await dlg.innerText()).replace(/\s+/g, ' ')); await shot('1-dialog');
    const ticked = await dlg.evaluate((m, src) => { const re = new RegExp(src); const cbs = [...m.querySelectorAll('input[type=checkbox]')]; const hit = cbs.find((c) => { let n = c.parentElement; for (let i = 0; i < 3 && n; i++) { const t = n.innerText || ''; if (re.test(t) && !/All Subscriptions/.test(t)) return true; n = n.parentElement; } return false; }); if (hit) hit.click(); return cbs.map((c) => c.checked); }, label);
    console.log('TICKED', JSON.stringify(ticked)); await shot('2-ticked');
    if (dry === '--dry') return;
    await dlg.getByRole('button', { name: 'Confirm', exact: true }).click(); await p.waitForTimeout(3000);
    const d2 = p.locator('.modal-content').filter({ visible: true }).last();
    console.log('DLG2', (await d2.innerText().catch(() => 'none')).replace(/\s+/g, ' ').slice(0, 300)); await shot('3-confirm');
    await d2.getByRole('button', { name: /Deactivate .ub.cription|Close Account/i }).last().click(); console.log('CLICKED', new Date().toISOString());
    for (let i = 0; i < 24 && !calls.length; i++) await p.waitForTimeout(5000);
    await p.waitForTimeout(2000); await shot('4-after');
  } catch (e) { console.log('ERR', e.message.split('\n')[0]); await shot('err'); }
  console.log('CALLS\n' + calls.join('\n')); await b.close();
})();
