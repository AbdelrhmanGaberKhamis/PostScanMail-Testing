// Register a beta customer through the real signup page (headless). Never prints the password (beta default 12345678).
// node tools/psm_register.js <email> <first> <last> <phone10> "<registration URL>" [shotDir]
//   URL: https://appgamma.postscanmail.com/registration?store=<instore>&address=<addressId>&plan=<planId>
//   Optional 2nd store: EXTRA_STATE="New Mexico" EXTRA_CITY="Albuquerque" (picked via "Add More Addresses")
const { chromium } = require('playwright');
const [email, first, last, phone, url, shotDir = process.env.TEMP] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {}); const p = await b.newPage({ viewport: { width: 1366, height: 1400 } });
  const posts = []; p.on('response', async (r) => { if (/ml-api-gamma/.test(r.url()) && r.request().method() !== 'GET') posts.push(`${r.request().method()} ${r.url().replace(/.*api\/v2/, '')} ${r.status()} ${r.status() >= 400 ? (await r.text().catch(() => '')).slice(0, 240) : ''}`); });
  const shot = (n) => p.screenshot({ path: `${shotDir}/reg-${first}${last}-${n}.png`, fullPage: true }).catch(() => {});
  const vis = (sel) => p.locator(sel).filter({ visible: true });
  try {
    await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 }); await p.waitForTimeout(8000);
    if (process.env.EXTRA_STATE) {
      await p.getByRole('button', { name: 'Add More Addresses' }).click(); await p.waitForTimeout(4000); await shot('0-add');
      await p.getByText(/Select State/i).filter({ visible: true }).last().click().catch(() => {}); await p.waitForTimeout(800);
      await p.getByText(process.env.EXTRA_STATE, { exact: true }).filter({ visible: true }).first().click(); await p.waitForTimeout(4000);
      const ok = await p.evaluate((city) => { const ps = [...document.querySelectorAll('p')].filter((e) => e.textContent.includes(city)); const c = ps[0]?.closest('.store-address-container'); const i = c?.querySelector('input'); if (i) i.click(); return !!i; }, process.env.EXTRA_CITY);
      console.log('extra radio', ok); await p.waitForTimeout(1500); await shot('0-picked');
      await p.getByRole('button', { name: /Add Address/ }).filter({ visible: true }).last().click(); await p.waitForTimeout(4000); await shot('0-added');
    }
    if (await p.getByText(/I acknowledge this is a third-party facility/).count()) { const bb = await p.getByText(/I acknowledge this is a third-party facility/).first().boundingBox(); await p.mouse.click(bb.x - 20, bb.y + bb.height / 2); await p.waitForTimeout(800); }
    await p.getByRole('button', { name: 'Next' }).first().click(); await p.waitForTimeout(4000);
    await p.getByText('Individual', { exact: true }).first().click(); await p.waitForTimeout(800);
    const texts = vis('input[type=text]');
    await texts.nth(0).fill(first); await texts.nth(1).fill(last);
    await vis('input[type=email]').first().fill(email);
    await vis('input[type=tel]').first().fill(phone);
    const pw = vis('input[type=password]'); await pw.nth(0).fill('12345678'); await pw.nth(1).fill('12345678');
    const next = () => p.getByRole('button', { name: 'Next' }).filter({ visible: true }).last();
    await p.getByText('I accept the PostScan Mail').first().click({ position: { x: 3, y: 8 } }).catch(() => {});
    if (await next().isDisabled()) await vis('input[type=checkbox]').first().click({ force: true }).catch(() => {});
    await p.waitForTimeout(800); await shot('1-details');
    await next().click(); await p.waitForTimeout(6000); await shot('2-billing');
    const at = async (x, y, text) => { await p.mouse.click(x, y); await p.waitForTimeout(300); if (text) await p.keyboard.type(text, { delay: 20 }); };
    const opt = async (x, y, re) => { await p.mouse.click(x, y); await p.waitForTimeout(800); await p.getByText(re).filter({ visible: true }).first().click(); await p.waitForTimeout(500); };
    await at(927, 518, '1950 W Corporate Way'); await at(434, 636, 'Anaheim');
    await opt(927, 636, /^\s*California\s*$/); await at(434, 754, '92801');
    let dy = 0; const cz = p.getByText(/Are you a US Citizen/).filter({ visible: true });
    if (await cz.count()) { const bb = await cz.first().boundingBox(); await p.mouse.click(211, bb.y + 37); dy = 97; await p.waitForTimeout(500); }
    await at(450, 991 + dy, '4111111111111111'); await at(434, 1107 + dy, '123');
    await opt(807, 989 + dy, /^\s*(12|December|Dec)\s*$/); await opt(1046, 989 + dy, /^\s*2030\s*$/);
    await shot('3-filled');
    await p.getByRole('button', { name: 'Complete Registration' }).click();
    await p.getByText(/GO TO MY MAILBOX/i).first().waitFor({ timeout: 120000 }).catch(() => {});
    await shot('4-done');
    console.log('URL', p.url());
    console.log('TEXT', (await p.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 300));
  } catch (e) { console.log('ERR', e.message.split('\n')[0]); await shot('err'); }
  console.log('POSTS', posts.join(' | '));
  await b.close();
})();
