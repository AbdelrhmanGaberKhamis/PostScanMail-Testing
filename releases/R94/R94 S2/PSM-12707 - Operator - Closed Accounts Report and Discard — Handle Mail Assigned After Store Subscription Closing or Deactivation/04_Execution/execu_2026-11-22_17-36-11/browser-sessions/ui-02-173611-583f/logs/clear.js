async (page) => {
  const t0 = Date.now();
  const respP = page.waitForResponse(r => r.url().includes('account-store-subscriptions') && !r.url().includes('filter_full_name'), { timeout: 280000 });
  await page.getByRole('textbox', { name: 'Search' }).fill('');
  const r = await respP;
  await page.waitForTimeout(800);
  return JSON.stringify({ url: r.url(), status: r.status(), seconds: (Date.now() - t0) / 1000, at: new Date().toISOString() });
}
