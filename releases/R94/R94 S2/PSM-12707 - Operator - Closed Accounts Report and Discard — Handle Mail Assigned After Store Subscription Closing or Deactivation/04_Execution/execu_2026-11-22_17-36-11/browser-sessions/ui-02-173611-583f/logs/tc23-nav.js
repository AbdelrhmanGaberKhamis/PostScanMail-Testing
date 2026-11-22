async (page) => {
  await page.getByRole('list').getByRole('link', { name: 'Customers', exact: true }).first().click();
  await page.waitForURL(/\/customers/, { timeout: 120000 });
  const custUrl = page.url();
  await page.waitForTimeout(2000);
  await page.getByRole('link', { name: 'Reports', exact: true }).first().click();
  await page.waitForURL(/\/reports/, { timeout: 120000 });
  const t0 = Date.now();
  const respP = page.waitForResponse(r => r.url().includes('account-store-subscriptions'), { timeout: 280000 });
  await page.getByRole('link', { name: 'Closed Accounts' }).click();
  const r = await respP;
  await page.waitForTimeout(1000);
  return JSON.stringify({ custUrl, url: r.url(), status: r.status(), seconds: (Date.now() - t0) / 1000, at: new Date().toISOString(), now: page.url() });
}
