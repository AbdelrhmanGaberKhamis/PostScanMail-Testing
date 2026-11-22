async (page) => {
  const rowSel = '.d-desktop-block .row.nohover:has(.discard-col)';
  const hdr = page.locator('a:visible', { hasText: 'New Items After Closing' }).first();
  const box = await hdr.boundingBox();
  const runs = [];
  for (let i = 1; i <= 2; i++) {
    const r = { click: i, startUTC: new Date().toISOString() };
    const before = (await page.locator(rowSel).first().innerText()).replace(/\s+/g, ' ');
    const respP = page.waitForResponse(x => /service-sites\/101\/accounts\?/.test(x.url()) && x.request().method() === 'GET', { timeout: 60000 });
    const t0 = Date.now();
    await hdr.click({ position: { x: 8, y: 6 } });
    const resp = await respP;
    await resp.finished();
    const tResp = Date.now();
    const tm = resp.request().timing();
    const body = await resp.json();
    const items = Array.isArray(body.data) ? body.data : (body.data && body.data.data) || [];
    await page.waitForFunction(([sel, b]) => { const e = document.querySelector(sel); return e && e.innerText.replace(/\s+/g, ' ') !== b; }, [rowSel, before], { timeout: 60000 }).catch(() => { r.rowChangeTimeout = true; });
    const tRows = Date.now();
    const u = new URL(resp.url());
    r.status = resp.status();
    r.sort_by = u.searchParams.get('sort_by');
    r.sort_order = u.searchParams.get('sort_order');
    r.page = u.searchParams.get('page');
    r.requestDurationMs = Math.round(tm.responseEnd - tm.requestStart);
    r.clickToResponseMs = tResp - t0;
    r.clickToSortedGridMs = tRows - t0;
    const rows = await page.locator(rowSel).allInnerTexts();
    r.visibleRows = rows.length;
    r.first5 = rows.slice(0, 5).map(t => t.replace(/\s+/g, ' '));
    r.newCounts = items.map(it => it.new_items_after_closing_count);
    r.itemKeys = items[0] ? Object.keys(items[0]).slice(0, 40) : null;
    runs.push(r);
    await page.waitForTimeout(2000);
  }
  return JSON.stringify({ headerBox: box, runs }, null, 1);
}
