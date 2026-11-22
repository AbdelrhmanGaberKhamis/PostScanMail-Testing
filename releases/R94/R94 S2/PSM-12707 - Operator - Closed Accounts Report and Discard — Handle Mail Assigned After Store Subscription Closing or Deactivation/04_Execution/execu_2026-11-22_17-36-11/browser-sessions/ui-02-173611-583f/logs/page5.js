async (page) => {
  const t0 = Date.now();
  const respP = page.waitForResponse(r => r.url().includes('account-store-subscriptions') && /[?&]page=5(&|$)/.test(r.url()), { timeout: 280000 });
  await page.getByRole('navigation', { name: 'Pagination' }).getByText('5', { exact: true }).click();
  const r = await respP;
  await page.waitForTimeout(800);
  return JSON.stringify({ url: r.url(), status: r.status(), seconds: (Date.now() - t0) / 1000, at: new Date().toISOString() });
}
