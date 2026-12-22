// Complete an Open & Scan request in the Operator web app by uploading content files.
// node tools/psm_scan.js <acctNo> <barcode> <file1>[,<file2>...] [shotDir]   (env PW_CHANNEL=msedge, RECON=1 to only look)
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [acct, barcode, fileList, shotDir = process.env.TEMP] = process.argv.slice(2);
const B = process.env.PSM_API || 'https://ml-api-beta.maillabs.com/api/v2';
const OPURL = process.env.OP_URL || 'https://operatorbeta.postscanmail.com';
const files = fileList.split(',').map((f) => path.resolve(f));
(async () => {
  const a = await (await fetch(B + '/operators/actions/auth', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email: process.env.OP_EMAIL || 'anaheim-admin@softxpertdev.com', password: '12345678', rememberMe: true }) })).json();
  const tok = typeof a.data === 'string' ? a.data : a.data?.token; if (!tok) throw new Error('login failed');
  const b = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
  const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 } });
  await ctx.addInitScript((t) => { if (!localStorage.getItem('auth_token')) { localStorage.setItem('auth_token', t); localStorage.setItem('auth_token_date', String(Date.now())); } }, tok);
  const p = await ctx.newPage(); const posts = [];
  p.on('response', (r) => { if (/ml-api-/.test(r.url()) && r.request().method() !== 'GET') posts.push(`${r.request().method()} ${r.url().replace(/.*api\/v2/, '')} ${r.status()}`); });
  const shot = (n) => p.screenshot({ path: `${shotDir}/scan-${barcode}-${n}.png` }).catch(() => {});
  try {
    await p.goto(`${OPURL}/mail/requests/${acct}`, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(9000);
    for (const t of ['Cancel', 'Close']) await p.getByRole('button', { name: t }).filter({ visible: true }).first().click({ timeout: 1500 }).catch(() => {});
    await shot('1-list');
    const lbl = p.locator(`xpath=//*[normalize-space(text())="${barcode}"]`).filter({ visible: true }).first();
    const bb = await lbl.boundingBox(); if (!bb) throw new Error('card not found ' + barcode);
    await p.mouse.click(bb.x + 120, bb.y - 120); await p.waitForTimeout(5000); await shot('2-card');
    if (process.env.RECON) { console.log('BODY', (await p.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 1500)); return; }
    const scanBtn = p.getByRole('button', { name: /^\s*Scan\s*$/ }).filter({ visible: true }).first();
    if (await scanBtn.count()) { await scanBtn.click(); await p.waitForTimeout(2500); }
    await shot('3-popup');
    await p.locator('input[type=file]').last().setInputFiles(files); await p.waitForTimeout(3000 + 2500 * files.length); await shot('4-files');
    await p.getByRole('button', { name: /Upload Scan/i }).filter({ visible: true }).last().click();
    await p.waitForTimeout(15000); await shot('5-after');
  } catch (e) { console.log('ERR', e.message.split('\n')[0]); await shot('err'); }
  finally { console.log('POSTS', posts.join(' | ')); await b.close(); }
})();
