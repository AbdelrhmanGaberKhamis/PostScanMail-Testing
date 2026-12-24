// Search terms in the Mailbox web app as a customer: node tools/psm_search_try.js <email> <shotDir> <term> [term...]
const { chromium } = require('playwright'); const [email, dir, ...terms] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ channel: process.env.PW_CHANNEL || 'msedge' }); const p = await b.newPage({ viewport: { width: 1440, height: 950 } });
  let on = false; p.on('response', async (r) => { if (on && /ml-api-/.test(r.url()) && /items|search/i.test(r.url()) && !/images|count/.test(r.url())) { const j = await r.json().catch(() => null); const d = j?.data; const l = d?.data || d; console.log('  API', r.status(), decodeURIComponent(r.url().replace(/.*api\/v2/, '')).slice(0, 260), 'total', d?.total, 'rows', Array.isArray(l) ? l.length : '-', Array.isArray(l) ? JSON.stringify(l.slice(0, 2).map((x) => [x.barcode, x.content_search_snippet, x.occurrence_count])).slice(0, 260) : ''); } });
  await p.goto('https://appbeta.postscanmail.com/login'); await p.locator('input[type=password]').waitFor({ timeout: 30000 });
  await p.locator('input:visible').first().fill(email); await p.locator('input[type=password]').fill('12345678'); await p.keyboard.press('Enter');
  await p.waitForURL(/mail/, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(8000);
  const close = async () => { for (const n of ['Cancel', 'Close']) await p.getByRole('button', { name: n }).filter({ visible: true }).first().click({ timeout: 1000 }).catch(() => {}); };
  await close(); on = true;
  for (const t of terms) { console.log('TERM', t); const s = p.locator('input[placeholder*="earch"]:visible').first(); await s.fill(t).catch(async (e) => { console.log('no search box', e.message.split('\n')[0]); }); await s.press('Enter').catch(() => {}); await p.waitForTimeout(3000); if (!p.ocrOn) { await p.getByText("Mail Content (OCR)").first().click({ timeout: 5000 }).catch((e) => console.log("no OCR filter", e.message.split("\n")[0])); p.ocrOn = true; } await p.waitForTimeout(6000); await close(); console.log("  PAGE", (await p.locator("body").innerText()).replace(/\s+/g, " ").replace(/.*Partial Match/, "").slice(0, 420)); await p.screenshot({ path: `${dir}/search-${t.replace(/\W/g, '_')}.png` }); }
  await b.close();
})();
