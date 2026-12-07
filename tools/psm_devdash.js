// node dd.js <path> [search]  -> logs into beta developer dashboard (admin/1234) and prints page text
const { chromium } = require('playwright');
(async () => {
  const [p0, q] = process.argv.slice(2);
  const b = await chromium.launch({ channel: 'chrome' }); const pg = await b.newPage();
  const D = 'https://ml-api-beta.maillabs.com/developer-dashboard';
  await pg.goto(D, { waitUntil: 'domcontentloaded' });
  if (await pg.locator('input[type=password]').count()) {
    await pg.locator('input[name=username],input[name=email],input[type=text]').first().fill('admin');
    await pg.locator('input[type=password]').first().fill('1234'); await pg.keyboard.press('Enter'); await pg.waitForLoadState('networkidle').catch(() => {});
  }
  if (p0) await pg.goto(p0.startsWith('http') ? p0 : D + p0, { waitUntil: 'networkidle' }).catch(() => {});
  if (q) { const s = pg.locator('input[type=search],input[name*=search]').first(); if (await s.count()) { await s.fill(q); await pg.keyboard.press('Enter'); await pg.waitForTimeout(3000); } }
  if (process.env.CLICK) { await pg.getByText(process.env.CLICK).first().click(); await pg.waitForTimeout(3000); }
  const links = await pg.$$eval('a', (as) => as.map((a) => a.textContent.trim() + ' -> ' + a.getAttribute('href')).filter((x) => /developer-dashboard/.test(x)));
  console.log((await pg.innerText('body')).replace(/\n{2,}/g, '\n').slice(0, Number(process.env.MAX || 4000)));
  if (process.env.LINKS) console.log([...new Set(links)].join('\n'));
  await b.close();
})().catch((e) => { console.error(e.message); process.exit(1); });
