async (page) => {
  await page.waitForTimeout(3000);
  await page.locator('modal-container').getByText('Cancel', { exact: true }).filter({ visible: true }).first().click({ timeout: 2000 }).catch(() => {});
  await page.waitForTimeout(1500);
  await page.getByTitle('Freedom Insurance Svcs, Inc.').filter({ visible: true }).first().click();
  await page.waitForTimeout(1500);
  await page.getByRole('button', { name: 'Logout' }).click();
  await page.waitForURL(/login/, { timeout: 60000 });
  return page.url() + ' ' + new Date().toISOString();
}
