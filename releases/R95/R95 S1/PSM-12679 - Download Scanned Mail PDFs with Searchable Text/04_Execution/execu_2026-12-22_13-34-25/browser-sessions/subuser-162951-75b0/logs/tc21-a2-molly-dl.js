async (page) => {
  const OPT = 'Original PDF (not scanned)', NAME = 'tc21-a2-4-molly';
  const out = { api: [] };
  page.on('request', (r) => { if (r.method() !== 'GET' && /api\/v2\/(users|items)/.test(r.url())) out.api.push('REQ ' + r.method() + ' ' + r.url().replace(/.*api\/v2/, '') + ' ' + (r.postData() || '')); });
  page.on('response', (r) => { if (r.request().method() !== 'GET' && /api\/v2\/(users|items)/.test(r.url())) out.api.push('RES ' + r.url().replace(/.*api\/v2/, '') + ' ' + r.status()); });
  const m = page.locator('modal-container').last();
  await m.getByText(OPT, { exact: true }).click();
  await page.waitForTimeout(1500);
  out.radios = await m.locator('input[type=radio]').evaluateAll((els) => els.map((e) => (e.checked ? '[x] ' : '[ ] ') + (e.disabled ? '(disabled) ' : '') + e.parentElement.innerText.replace(/\s+/g, ' ').slice(0, 40)));
  out.dialog = (await m.innerText()).replace(/\s+/g, ' ');
  await page.screenshot({ path: 'C:/Users/Lenovo/Desktop/PostScanMail-Testing/releases/R95/R95 S1/PSM-12679 - Download Scanned Mail PDFs with Searchable Text/04_Execution/execu_2026-12-22_13-34-25/browser-sessions/subuser-162951-75b0/screenshots/tc21-a2-4-molly-selected.png' });
  const dl = page.waitForEvent('download', { timeout: 60000 });
  await m.getByRole('button', { name: 'Download PDF' }).click();
  const d = await dl;
  out.file = d.suggestedFilename();
  await d.saveAs('C:/Users/Lenovo/Desktop/PostScanMail-Testing/releases/R95/R95 S1/PSM-12679 - Download Scanned Mail PDFs with Searchable Text/04_Execution/execu_2026-12-22_13-34-25/browser-sessions/subuser-162951-75b0/dl/' + NAME + '-' + out.file);
  await page.waitForTimeout(6000);
  out.time = new Date().toISOString();
  return JSON.stringify(out);
}
