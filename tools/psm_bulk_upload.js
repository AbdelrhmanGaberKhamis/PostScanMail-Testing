// Bulk-upload N envelope images at an operator's store via the Operator web app → N pending (status 57) items.
// node tools/psm_bulk_upload.js <operatorEmail> <count> <imageFile> [shotDir]
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [email, count, img, shotDir = process.env.TEMP] = process.argv.slice(2);
const B = process.env.PSM_API || 'https://ml-api-beta.maillabs.com/api/v2';
const OPURL = process.env.OP_URL || 'https://operatorbeta.postscanmail.com/';
(async () => {
  const a = process.env.OP_TOKEN_FILE ? { data: fs.readFileSync(process.env.OP_TOKEN_FILE, "utf8").trim() } : await (await fetch(B + '/operators/actions/auth', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email, password: '12345678', rememberMe: true }) })).json();
  const tok = typeof a.data === 'string' ? a.data : a.data?.token; if (!tok) throw new Error('login failed');
  const files = []; for (let i = 0; i < Number(count); i++) { const f = path.join(shotDir, `bulk-${Date.now()}-${i}.png`); fs.copyFileSync(img, f); files.push(f); }
  const b = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {}); const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 } });
  await ctx.addInitScript((t) => { if (!localStorage.getItem('auth_token')) { localStorage.setItem('auth_token', t); localStorage.setItem('auth_token_date', String(Date.now())); } }, tok);
  const p = await ctx.newPage(); const posts = [];
  p.on('response', (r) => { if (/ml-api-(beta|prestage|stage)/.test(r.url()) && r.request().method() !== 'GET') posts.push(`${r.request().method()} ${r.url().replace(/.*api\/v2/, '')} ${r.status()}`); });
  const shot = (n) => p.screenshot({ path: `${shotDir}/bulk-${n}.png` }).catch(() => {});
  try {
    await p.goto(OPURL, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(10000);
    for (const t of ['Cancel', 'Close']) await p.getByRole('button', { name: t }).filter({ visible: true }).first().click({ timeout: 1500 }).catch(() => {});
    await shot('1-home');
    console.log('BUTTONS', (await p.locator('button').filter({ visible: true }).allInnerTexts()).map((s) => s.trim()).filter(Boolean).join(' | ').slice(0, 600));
    await p.getByText('Upload New Mail').filter({ visible: true }).first().click({ force: true }); console.log('AT', p.url()); await p.waitForTimeout(5000); await shot('2-upload');
    console.log('UPLOAD', (await p.locator('body').innerText()).replace(/s+/g, ' ').slice(0, 700));
    if (process.env.RECON) return;
    { const dd = p.getByText(/Select Item Type/).filter({ visible: true }).first(); if (await dd.count()) await dd.click(); else await p.mouse.click(345, 275); } await p.waitForTimeout(1500); await shot('2b-dd');
    const typeRe = new RegExp('^\\s*' + (process.env.UPLOAD_TYPE || 'Envelope') + '\\s*$');
    console.log('TYPES', (await p.locator('.dropdown-menu, [role=listbox], ul').filter({ visible: true }).allInnerTexts()).join(' | ').replace(/\s+/g, ' ').slice(0, 300));
    await p.getByText(typeRe).filter({ visible: true }).first().click(); await p.waitForTimeout(2000);
    if (/Large Envelope|Package/.test(process.env.UPLOAD_TYPE || '')) { // measurements are required for these types
      const after = (l) => p.locator(`xpath=//*[normalize-space(text())="${l}"]/following::input[1]`).first();
      await p.locator('xpath=//*[normalize-space(text())="Weight"]/following::input[2]').first().fill('200');
      await after('Length (cm)').fill('30'); await after('Height (cm)').fill('25'); await p.waitForTimeout(800);
    }
    await p.locator('input[type=file]').first().setInputFiles(files); await p.waitForTimeout(4000); await shot('3-files');
    await p.getByRole('button', { name: /^\s*Upload\s*$/ }).filter({ visible: true }).last().click();
    await p.waitForTimeout(Math.max(30000, 8000 * Number(count))); await shot('4-after');
  } catch (e) { console.log('ERR', e.message.split('\n')[0]); await shot('err'); }
  finally { console.log('POSTS', posts.join(' | ')); await b.close(); for (const f of files) fs.rmSync(f, { force: true }); }
})();
