async (page) => {
  return JSON.stringify(await page.evaluate(() => {
    const hdr = document.querySelector('.grid-header');
    const heads = [...hdr.children].map(c => { const r = c.getBoundingClientRect(); const cs = getComputedStyle(c); const lh = parseFloat(cs.lineHeight) || (parseFloat(cs.fontSize) * 1.2);
      return { text: c.innerText.replace(/\s+/g,' ').trim(), cls: c.className.replace(/ng-\S+/g,'').trim(), x: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height), lineH: lh, scrollW: c.scrollWidth, clientW: c.clientWidth, cursor: cs.cursor, ws: cs.whiteSpace, icon: !!c.querySelector('i,.fa,[class*=sort],[class*=caret]') && (c.querySelector('i,.fa,[class*=sort],[class*=caret]')||{}).className }; });
    const rows = [...document.querySelectorAll('.row.nohover')].map(r => [...r.children].map(c => c.innerText.trim()));
    return { url: location.href, heads, rowCount: rows.length, rows };
  }));
}
