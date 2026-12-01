// PSM-12773 data/evidence chain on store 920 (Albuquerque): next-number API, Mailbox Settings screenshot, signup, assigned number.
// node tools/psm12773_reg.js <outDir> <step> ...   steps: next | shot <name> | reg <email> <first> <last> <phone10> | newest
// Never prints tokens or passwords.
const { execFileSync } = require('child_process');
const fs = require('fs'); const path = require('path');
const [out, step, ...a] = process.argv.slice(2);
const ROOT = path.join(__dirname, '..');
const OPE = 'albuquerque-admin@softxpertdev.com';
const REG = 'https://appbeta.postscanmail.com/registration?plan=15338&store=920&address=2009&expand=true&by_store=true';
const env = { ...process.env, MSYS_NO_PATHCONV: '1', MAX: '4000' };
const op = (m, p, body) => execFileSync('node', [path.join(ROOT, 'tools/psm_op.js'), OPE, m, p, ...(body ? [body] : [])], { env, encoding: 'utf8' }).trim();
const db = (q) => execFileSync('node', [path.join(ROOT, 'tools/pma.js'), q], { encoding: 'utf8' }).trim();
const ts = () => new Date().toISOString();
const log = (o) => { fs.mkdirSync(path.join(out, 'logs'), { recursive: true }); fs.appendFileSync(path.join(out, 'logs', 'store920-chain.log'), JSON.stringify({ t: ts(), ...o }) + '\n'); console.log(JSON.stringify(o)); };
(async () => {
  if (step === 'next') log({ step, res: op('GET', '/stores/920/next-mailbox-number') });
  if (step === 'newest') log({ step, res: db("SELECT s.id, s.mailbox_number, s.subscription_status, s.created_at FROM psm_beta_db.account_instore_subscription s WHERE s.instore_id=920 ORDER BY s.id DESC LIMIT 4") });
  if (step === 'held') log({ step, q: a[0], res: db("SELECT mailbox_number, subscription_status FROM psm_beta_db.account_instore_subscription WHERE instore_id=920 AND mailbox_number IN (" + a[0] + ")") });
  if (step === 'shot') {
    const { chromium } = require('playwright');
    const tokRaw = JSON.parse(op('POST', '/operators/actions/auth', JSON.stringify({ email: OPE, password: '12345678', rememberMe: true })).replace(/^\d+ /, ''));
    const tok = typeof tokRaw.data === 'string' ? tokRaw.data : tokRaw.data.token;
    const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 1100 } });
    await ctx.addInitScript((t) => { localStorage.setItem('auth_token', t); localStorage.setItem('auth_token_date', String(Date.now())); }, tok);
    const p = await ctx.newPage(); const calls = [];
    p.on('response', async (r) => { if (/next-mailbox-number/.test(r.url())) calls.push(r.status() + ' ' + (await r.text().catch(() => '')).slice(0, 120)); });
    await p.goto('https://operatorbeta.postscanmail.com/settings/mailbox-settings', { timeout: 90000 }); await p.waitForTimeout(12000);
    const txt = await p.evaluate(() => (document.querySelector('.your-address') || {}).innerText || 'NO .your-address');
    await p.locator('.your-address').scrollIntoViewIfNeeded().catch(() => {});
    fs.mkdirSync(path.join(out, 'screenshots'), { recursive: true });
    await p.screenshot({ path: path.join(out, 'screenshots', a[0] + '.png') });
    log({ step, name: a[0], yourAddress: txt.replace(/\s+/g, ' '), nextCalls: calls });
    if (a[1] === 'keep') { // keep open, wait for a signup elsewhere, then re-read without reload, then reload
      fs.writeFileSync(path.join(out, 'logs', 'page-open.flag'), '1');
      while (fs.existsSync(path.join(out, 'logs', 'page-open.flag'))) await new Promise((r) => setTimeout(r, 2000));
      const t2 = await p.evaluate(() => document.querySelector('.your-address').innerText);
      await p.screenshot({ path: path.join(out, 'screenshots', a[0] + '-noreload.png') });
      await p.reload(); await p.waitForTimeout(12000);
      const t3 = await p.evaluate(() => document.querySelector('.your-address').innerText);
      await p.locator('.your-address').scrollIntoViewIfNeeded().catch(() => {});
      await p.screenshot({ path: path.join(out, 'screenshots', a[0] + '-reloaded.png') });
      log({ step: 'keep', noReload: t2.replace(/\s+/g, ' '), reloaded: t3.replace(/\s+/g, ' ') });
    }
    await b.close();
  }
  if (step === 'reg') {
    const [email, first, last, phone] = a;
    const r = execFileSync('node', [path.join(ROOT, 'tools/psm_register.js'), email, first, last, phone, REG, path.join(out, 'screenshots')], { encoding: 'utf8', timeout: 400000 });
    log({ step, email, out: r.replace(/\s+/g, ' ').slice(0, 600) });
  }
})().catch((e) => { log({ step, error: e.message.split('\n')[0] }); process.exit(1); });
