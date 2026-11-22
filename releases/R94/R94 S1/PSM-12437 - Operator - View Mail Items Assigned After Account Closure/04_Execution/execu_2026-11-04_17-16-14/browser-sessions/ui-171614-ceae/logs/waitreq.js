async (page) => {
  const t0 = Date.now();
  for (let i = 0; i < 170; i++) {
    const busy = await page.evaluate(() => performance.getEntriesByType('resource').filter(e => /\/accounts\?/.test(e.name)).length);
    // rely on grid text change detection instead
    await page.waitForTimeout(1000);
    const done = await page.evaluate((n) => performance.getEntriesByType('resource').filter(e => /\/accounts\?/.test(e.name)).length, 0);
    if (done >= Number(globalThis.__x || 0)) {}
    if (i > 1000) break;
    const last = await page.evaluate(() => { const e = performance.getEntriesByType('resource').filter(e => /\/accounts\?/.test(e.name)); return e.length; });
    if (last >= __TARGET__) break;
  }
  await page.waitForTimeout(700);
  return JSON.stringify(await page.evaluate(() => {
    const hdr = document.querySelector('.grid-header');
    const heads = [...hdr.children].map(c => ({ text: c.innerText.replace(/\s+/g,' ').trim(), h: Math.round(c.getBoundingClientRect().height), icon: (c.querySelector('i.fa')||{}).className || null })).filter(h => h.icon || h.text.startsWith('New'));
    const rows = [...document.querySelectorAll('.row.nohover')].map(r => [...r.children].map(c => c.innerText.trim()).slice(1,8).join('|'));
    const entries = performance.getEntriesByType('resource').filter(e => /\/accounts\?/.test(e.name)).map(e => e.name.match(/sort_order=\w+&sort_by=\d+|filter_full_name_or_mailbox_number=[^&]*/g).join(',') + ' dur=' + Math.round(e.duration));
    return { heads, rowCount: rows.length, first3: rows.slice(0,3), entries, activePage: (document.querySelector('.page-item.active, .active')||{}).innerText };
  })) + ' waitedMs=' + (Date.now()-t0);
}
