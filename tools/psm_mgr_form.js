// Manager: open Customers -> Add Customer and dump the form fields. MGR_URL, PW_CHANNEL, SHOTS env.
const { chromium } = require('playwright');
const M = process.env.MGR_URL || 'https://managerbeta.postscanmail.com'; const shotDir = process.env.SHOTS || process.env.TEMP;
(async () => {
  const b = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {}); const p = await b.newPage({ viewport: { width: 1440, height: 1200 } });
  try {
    await p.goto(M + '/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(6000);
    await p.locator('input[type=text],input[type=email],input:not([type])').filter({ visible: true }).first().fill('helmy');
    await p.locator('input[type=password]').filter({ visible: true }).first().fill('1234');
    await p.keyboard.press('Enter'); await p.waitForTimeout(8000);
    await p.goto(M + '/dashboard/customers', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(8000);
    await p.getByText('Add Customer', { exact: true }).filter({ visible: true }).first().click(); await p.waitForTimeout(6000);
    await p.screenshot({ path: `${shotDir}/mgr-addform.png`, fullPage: true });
    console.log('URL', p.url());
    console.log('FIELDS', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('input,select,textarea,button')].filter(e => e.offsetParent).map(e => [e.tagName, e.type, e.name || e.id || e.placeholder || '', (e.innerText || '').trim().slice(0, 25)]))));
    console.log('TEXT', (await p.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 1500));
  } catch (e) { console.log('ERR', e.message.split('\n')[0]); }
  await b.close();
})();
