async (page) => {
  await page.locator('modal-container').getByText('Cancel', { exact: true }).filter({ visible: true }).first().click({ timeout: 3000 }).catch(() => {});
  await page.waitForTimeout(2000);
  await page.getByTitle('Not Selected').filter({ visible: true }).first().click();
  await page.waitForTimeout(2500);
  await page.getByText('Open & Scan', { exact: true }).filter({ visible: true }).first().click();
  await page.waitForTimeout(4000);
  return (await page.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 900);
}
