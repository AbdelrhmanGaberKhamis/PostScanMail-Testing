async (page) => {
  const t0 = Date.now();
  const hdr = page.locator('.cursor-pointer, [class*=sort], span, div').filter({ hasText: /^New Items After Closing/ }).last();
  const respP = page.waitForResponse(r => r.url().includes('account-store-subscriptions') && r.url().includes('sort_by=183'), { timeout: 280000 });
  await page.getByText('New Items After Closing', { exact: true }).first().click();
  const r = await respP;
  await page.waitForTimeout(800);
  return JSON.stringify({ url: r.url(), status: r.status(), seconds: (Date.now() - t0) / 1000, at: new Date().toISOString() });
}
