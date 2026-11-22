async (page) => {
  const rowSel = '.d-desktop-block .row.nohover:has(.discard-col)';
  const runs = [];
  for (let i = 1; i <= 3; i++) {
    const r = { run: i, startUTC: new Date().toISOString() };
    let reqStartAbs = null;
    const onReq = req => { if (/service-sites\/101\/accounts\?/.test(req.url()) && reqStartAbs === null) reqStartAbs = Date.now(); };
    page.on('request', onReq);
    const respP = page.waitForResponse(x => /service-sites\/101\/accounts\?/.test(x.url()) && x.request().method() === 'GET', { timeout: 120000 });
    const t0 = Date.now();
    await page.reload({ waitUntil: 'commit' });
    await page.getByRole('link', { name: 'Reports', exact: true }).waitFor({ state: 'visible', timeout: 120000 });
    const tBoot = Date.now();
    const resp = await respP;
    await resp.finished();
    const tResp = Date.now();
    const tm = resp.request().timing();
    await page.locator(rowSel).first().waitFor({ state: 'visible', timeout: 120000 });
    const tRows = Date.now();
    page.off('request', onReq);
    r.status = resp.status();
    r.splashUntilAppShellMs = tBoot - t0;
    r.requestFiredAfterReloadMs = reqStartAbs ? reqStartAbs - t0 : null;
    r.requestDurationMs = Math.round(tm.responseEnd - tm.requestStart);
    r.ttfbMs = Math.round(tm.responseStart - tm.requestStart);
    r.reloadToRowsVisibleMs = tRows - t0;
    r.appShellToRowsVisibleMs = tRows - tBoot;
    r.requestStartToRowsVisibleMs = reqStartAbs ? tRows - reqStartAbs : null;
    r.visibleRows = await page.locator(rowSel).count();
    r.firstRow = (await page.locator(rowSel).first().innerText()).replace(/\s+/g, ' ');
    runs.push(r);
    await page.waitForTimeout(2000);
  }
  return JSON.stringify(runs, null, 1);
}
