async (page) => {
  const out = { start: new Date().toISOString(), api: [] };
  page.on('response', (r) => { if (/api\/v2\/.*(items|search)/.test(r.url()) && /search|keyword|87676/.test(r.url())) out.api.push(r.request().method() + ' ' + r.url().replace(/.*api\/v2/, '').slice(0, 200) + ' ' + r.status()); });
  await page.locator('modal-container').getByText('Cancel', { exact: true }).filter({ visible: true }).first().click({ timeout: 4000 }).catch(() => {});
  await page.waitForTimeout(2000);
  const body = async () => (await page.locator('body').innerText()).replace(/\s+/g, ' ').replace(/.*Get the Mobile App/, '').slice(0, 500);
  out.inbox = await body();
  await page.screenshot({ path: 'C:/Users/Lenovo/Desktop/PostScanMail-Testing/releases/R95/R95 S1/PSM-12679 - Download Scanned Mail PDFs with Searchable Text/04_Execution/execu_2026-12-22_13-34-25/browser-sessions/subuser-162951-75b0/screenshots/tc52-1-molly-inbox.png' });
  await page.getByRole('link', { name: 'All Mail Items' }).click(); await page.waitForTimeout(8000);
  out.all = await body();
  await page.screenshot({ path: 'C:/Users/Lenovo/Desktop/PostScanMail-Testing/releases/R95/R95 S1/PSM-12679 - Download Scanned Mail PDFs with Searchable Text/04_Execution/execu_2026-12-22_13-34-25/browser-sessions/subuser-162951-75b0/screenshots/tc52-2-molly-all-mail.png', fullPage: true });
  for (const [code, n] of [['876760', 'tc52-3-search-kp'], ['876761', 'tc52-4-search-mr-control']]) {
    const box = page.getByPlaceholder('Search by Sender Name, Mail ID or Content');
    await box.fill(code); await box.press('Enter'); await page.waitForTimeout(9000);
    out[n] = { url: page.url(), text: await body(), rows: await page.locator('[title="' + code + '"]').count(), toolbar: await page.getByText('Digital & Scan Settings').filter({ visible: true }).count() };
    await page.screenshot({ path: 'C:/Users/Lenovo/Desktop/PostScanMail-Testing/releases/R95/R95 S1/PSM-12679 - Download Scanned Mail PDFs with Searchable Text/04_Execution/execu_2026-12-22_13-34-25/browser-sessions/subuser-162951-75b0/screenshots/' + n + '.png' });
  }
  out.end = new Date().toISOString();
  return JSON.stringify(out);
}
