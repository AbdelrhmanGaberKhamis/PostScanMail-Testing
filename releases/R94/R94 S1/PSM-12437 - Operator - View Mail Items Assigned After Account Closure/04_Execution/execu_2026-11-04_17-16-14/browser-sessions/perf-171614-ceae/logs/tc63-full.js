async (page) => {
  const out = {};
  const rowSel = '.block-desktop .customer-mailbox';
  const isAcc = x => /service-sites\/101\/accounts\?/.test(x.url()) && x.request().method() === 'GET';
  const firstRows = async () => (await page.locator('.block-desktop .row-content').allInnerTexts()).slice(0, 5).map(t => t.replace(/\s+/g, ' '));
  // leave the page first
  out.note='step1 re-run';
  await page.getByRole('banner').getByRole('link', { name: 'Reports', exact: true }).click();
  await page.waitForURL(/reports/, { timeout: 30000 });
  await page.waitForTimeout(3000);
  // step 1: open Customers from the top menu
  {
    const r = { startUTC: new Date().toISOString() };
    const respP = page.waitForResponse(isAcc, { timeout: 90000 });
    const t0 = Date.now();
    await page.getByRole('banner').getByRole('link', { name: 'Customers', exact: true }).click();
    const resp = await respP; await resp.finished(); const tResp = Date.now();
    const tm = resp.request().timing();
    await page.locator(rowSel).first().waitFor({ state: 'visible', timeout: 90000 });
    const tRows = Date.now();
    r.status = resp.status();
    r.requestDurationMs = Math.round(tm.responseEnd - tm.requestStart);
    r.clickToResponseMs = tResp - t0;
    r.clickToRowsVisibleMs = tRows - t0;
    r.rows = await page.locator(rowSel).count();
    r.first5 = await firstRows();
    out.open = r;
  }
  await page.waitForTimeout(2000);
  // step 2a: sort by Name
  {
    const r = { startUTC: new Date().toISOString() };
    const before = (await page.locator(rowSel).first().innerText()).trim();
    const respP = page.waitForResponse(isAcc, { timeout: 90000 });
    const t0 = Date.now();
    await page.getByText('Name', { exact: true }).locator('visible=true').first().click({ position: { x: 5, y: 5 } });
    const resp = await respP; await resp.finished(); const tResp = Date.now();
    const tm = resp.request().timing();
    await page.waitForFunction(([s, b]) => { const e = document.querySelector(s); return e && e.textContent.trim() !== b; }, [rowSel, before], { timeout: 60000 }).catch(() => { r.rowChangeTimeout = true; });
    const tRows = Date.now();
    const u = new URL(resp.url());
    r.status = resp.status();
    r.sort_by = u.searchParams.get('sort_by'); r.sort_order = u.searchParams.get('sort_order');
    r.requestDurationMs = Math.round(tm.responseEnd - tm.requestStart);
    r.clickToResponseMs = tResp - t0;
    r.clickToSortedGridMs = tRows - t0;
    r.first5 = await firstRows();
    out.sortName = r;
  }
  await page.waitForTimeout(2000);
  // step 2b: search 29590
  {
    const r = { startUTC: new Date().toISOString() };
    const inp = page.getByPlaceholder('Mailbox, Name or Email').first();
    await inp.click();
    const respP = page.waitForResponse(x => isAcc(x) && /29590/.test(x.url()), { timeout: 90000 });
    await inp.pressSequentially('29590', { delay: 60 });
    const t0 = Date.now();
    const resp = await respP; await resp.finished(); const tResp = Date.now();
    const tm = resp.request().timing();
    await page.waitForFunction(s => { const e = [...document.querySelectorAll(s)]; return e.length > 0 && e.every(x => x.textContent.trim() === '29590'); }, rowSel, { timeout: 60000 }).catch(() => { r.rowWaitTimeout = true; });
    const tRows = Date.now();
    const u = new URL(resp.url());
    r.status = resp.status();
    r.apiParams = Object.fromEntries([...u.searchParams].filter(([k]) => /sort|search|filter_full|page/.test(k)));
    r.requestDurationMs = Math.round(tm.responseEnd - tm.requestStart);
    r.typingStopToResponseMs = tResp - t0;
    r.typingStopToFilteredGridMs = tRows - t0;
    r.rows = await firstRows();
    out.search = r;
  }
  out.endUTC = new Date().toISOString();
  return JSON.stringify(out, null, 1);
}
