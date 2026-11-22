async (page) => {
  const t0 = Date.now();
  await page.waitForTimeout(800);
  await page.waitForFunction(() => !/loadingaccounts/i.test(document.body.innerText.replace(/\s/g,'')), null, {timeout: 170000});
  await page.waitForTimeout(500);
  return JSON.stringify(await page.evaluate(() => {
    const hdr = document.querySelector('.grid-header');
    const heads = [...hdr.children].map(c => ({ text: c.innerText.replace(/\s+/g,' ').trim(), h: Math.round(c.getBoundingClientRect().height), icon: (c.querySelector('i.fa')||{}).className || null }));
    const rows = [...document.querySelectorAll('.row.nohover')].map(r => [...r.children].map(c => c.innerText.trim()).slice(1,8).join('|'));
    return { heads, rowCount: rows.length, first3: rows.slice(0,3), activePage: (document.querySelector('.page-item.active')||{}).innerText };
  })) + ' waitedMs=' + (Date.now()-t0);
}
