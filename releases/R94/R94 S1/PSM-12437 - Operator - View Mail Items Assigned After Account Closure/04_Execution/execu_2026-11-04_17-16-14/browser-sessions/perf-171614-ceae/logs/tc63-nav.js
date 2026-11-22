async (page) => {
  const r = { startUTC: new Date().toISOString() };
  const respP = page.waitForResponse(x => /service-sites\/101\/accounts\?/.test(x.url()) && x.request().method() === 'GET', { timeout: 90000 });
  const t0 = Date.now();
  await page.getByRole('link', { name: 'Customers', exact: true }).click();
  const resp = await respP;
  await resp.finished();
  const tResp = Date.now();
  const tm = resp.request().timing();
  const body = await resp.json();
  const items = Array.isArray(body.data) ? body.data : (body.data && body.data.data) || [];
  const first = items[0] || {};
  const num = String(first.account_number);
  await page.waitForFunction(n => [...document.querySelectorAll('div,span,a,td')].some(e => e.children.length === 0 && e.textContent.trim() === n && e.offsetParent !== null), num, { timeout: 60000 }).catch(() => { r.rowWaitTimeout = true; });
  const tRows = Date.now();
  r.url = page.url();
  r.status = resp.status();
  r.apiUrl = resp.url();
  r.requestDurationMs = Math.round(tm.responseEnd - tm.requestStart);
  r.clickToResponseMs = tResp - t0;
  r.clickToRowsVisibleMs = tRows - t0;
  r.itemsOnPage = items.length;
  r.total = body.data && body.data.total;
  r.firstAccountNumber = num;
  r.firstKeys = Object.keys(first).slice(0, 30);
  return JSON.stringify(r, null, 1);
}
