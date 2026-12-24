async (page) => {
  const EMAIL = 'mollylgreene@softxpertdev.com', CODE = '876761';
  const out = { api: [] };
  page.on('response', (r) => { if (/api\/v2\/(users\/actions\/(auth|settings)|items\/\d+\/actions\/download)/.test(r.url())) out.api.push(r.request().method() + ' ' + r.url().replace(/.*api\/v2/, '') + ' ' + r.status()); });
  const vis = (l) => l.filter({ visible: true }).first();
  if (/\/login/.test(page.url())) {
    const boxes = page.locator('input[type=text],input[type=email],input[type=password]').filter({ visible: true });
    await boxes.nth(0).fill(EMAIL); await boxes.nth(1).fill('12345678');
    await vis(page.getByRole('button', { name: 'Log in' })).click();
    await page.waitForURL(/mail\/inbox/, { timeout: 90000 });
  }
  await page.waitForTimeout(9000);
  for (let i = 0; i < 3; i++) {
    const c = vis(page.locator('modal-container').getByText('Cancel', { exact: true }));
    if (await c.count()) { await c.click(); await page.waitForTimeout(2000); }
  }
  out.inbox = (await page.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 700);
  await page.locator('xpath=//*[@title="' + CODE + '"]/ancestor::*[.//*[@title="Not Selected"]][1]//*[@title="Not Selected"]').first().click();
  await page.waitForTimeout(2000);
  await vis(page.locator('.action-btn.is-dropdown').filter({ hasText: 'Digital & Scan Settings' })).click();
  await page.waitForTimeout(1000);
  await vis(page.getByText('Download', { exact: true })).click();
  await page.waitForTimeout(6000);
  out.dialog = (await page.locator('modal-container').last().innerText()).replace(/\s+/g, ' ');
  out.radios = await page.locator('modal-container').last().locator('input[type=radio]').evaluateAll((els) => els.map((e) => ({ id: e.id, checked: e.checked, disabled: e.disabled, label: ((e.closest('label') || document.querySelector('label[for="' + e.id + '"]') || e.parentElement).innerText || '').replace(/\s+/g, ' ').slice(0, 60) })));
  out.time = new Date().toISOString();
  return JSON.stringify(out);
}
