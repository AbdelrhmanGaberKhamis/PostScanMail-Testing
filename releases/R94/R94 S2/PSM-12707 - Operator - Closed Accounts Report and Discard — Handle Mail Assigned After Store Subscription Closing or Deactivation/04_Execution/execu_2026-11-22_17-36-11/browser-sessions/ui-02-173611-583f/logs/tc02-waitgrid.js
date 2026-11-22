async (page) => {
  const t0 = Date.now();
  const respP = page.waitForResponse(r => r.url().includes('account-store-subscriptions'), { timeout: 150000 });
  await page.getByRole('link', { name: 'Closed Accounts' }).click();
  const r = await respP;
  const t1 = Date.now();
  return JSON.stringify({ url: r.url(), status: r.status(), seconds: (t1 - t0) / 1000, at: new Date().toISOString() });
}
