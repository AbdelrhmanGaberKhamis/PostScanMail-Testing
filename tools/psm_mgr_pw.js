// Manager: reset a customer's password (Profile -> Password -> Edit). env MGR_URL PW_CHANNEL SHOTS HEADED; args: customerId [save]
const { chromium } = require('playwright');
const M = process.env.MGR_URL || 'https://managerbeta.postscanmail.com'; const shotDir = process.env.SHOTS || process.env.TEMP;
const [id, save] = process.argv.slice(2); const NEWPW = process.env.NEWPW || '12345678';
(async () => {
  const b = await chromium.launch({ ...(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {}), headless: !process.env.HEADED, slowMo: process.env.HEADED ? 250 : 0 });
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  const calls = []; p.on('response', async (r) => { if (/api\/v2/.test(r.url()) && r.request().method() !== 'GET' && !/auth|refresh/.test(r.url())) calls.push(`${r.request().method()} ${r.url().replace(/.*api\/v2/, '')} ${r.status()} ${(await r.text().catch(() => '')).slice(0, 200)}`); });
  const shot = (n) => p.screenshot({ path: `${shotDir}/mgr-pw-${n}.png` }).catch(() => {});
  try {
    await p.goto(M + '/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(6000);
    await p.locator('input[type=text],input[type=email],input:not([type])').filter({ visible: true }).first().fill('helmy');
    await p.locator('input[type=password]').filter({ visible: true }).first().fill('1234');
    await p.keyboard.press('Enter'); await p.waitForTimeout(8000);
    await p.goto(M + '/dashboard/customers/' + id, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(9000);
    const row = p.getByText('Password', { exact: true }).filter({ visible: true }).first();
    await row.locator('xpath=following::*[normalize-space(text())="Edit"][1]').click(); await p.waitForTimeout(3000); await shot('1-edit');
    const pws = p.locator('input[type=password]').filter({ visible: true }); const n = await pws.count(); console.log('PW INPUTS', n);
    console.log('DIALOG', (await p.locator('.modal-content').filter({ visible: true }).last().innerText().catch(() => 'none')).replace(/\s+/g, ' ').slice(0, 300));
    for (let i = 0; i < n; i++) await pws.nth(i).fill(NEWPW);
    await shot('2-filled');
    if (save === 'save') {
      const modal = p.locator('.modal-content').filter({ visible: true });
      const btn = (await modal.count()) ? modal.last().getByRole('button', { name: /Save|Update|Submit|Confirm/ }).first() : p.getByRole('button', { name: 'Save', exact: true }).filter({ visible: true }).first();
      await btn.click(); await p.waitForTimeout(6000); await shot('3-saved');
      console.log('AFTER', (await p.locator('body').innerText()).replace(/\s+/g, ' ').match(/.{0,120}(success|updated|error).{0,120}/i)?.[0] || '');
    }
  } catch (e) { console.log('ERR', e.message.split(String.fromCharCode(10))[0]); await shot('err'); }
  console.log('CALLS', calls.join(' | '));
  if (process.env.HEADED) await p.waitForTimeout(15000);
  await b.close();
})();
