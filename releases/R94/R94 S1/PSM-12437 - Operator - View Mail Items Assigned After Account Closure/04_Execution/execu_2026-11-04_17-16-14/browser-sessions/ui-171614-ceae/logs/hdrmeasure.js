async (page) => JSON.stringify(await page.evaluate(() => {
  const hdr = [...document.querySelector('.grid-header').children];
  const lines = e => { const rg = document.createRange(); rg.selectNodeContents(e); const rects = [...rg.getClientRects()].filter(r => r.width > 0); return new Set(rects.map(r => Math.round(r.top))).size; };
  const tn = e => { const rg = document.createRange(); rg.selectNodeContents(e); const r = rg.getBoundingClientRect(); return { l: Math.round(r.left), r: Math.round(r.right), t: Math.round(r.top), b: Math.round(r.bottom) }; };
  const out = {};
  [6, 7].forEach(i => { const e = hdr[i]; const cs = getComputedStyle(e); out[e.innerText.replace(/\s+/g,' ').trim()] = { cell: (r => ({ l: Math.round(r.left), r: Math.round(r.right), h: Math.round(r.height) }))(e.getBoundingClientRect()), text: tn(e), textLines: lines(e), lineHeight: cs.lineHeight, overflow: cs.overflow, textOverflow: cs.textOverflow, scrollW: e.scrollWidth, clientW: e.clientWidth, cursor: cs.cursor, icon: (e.querySelector('i.fa') || {}).className || null }; });
  const rows = [...document.querySelectorAll('.row.nohover')].map(r => [...r.children].map(c => c.innerText.trim()).slice(1, 8).join('|'));
  return { viewport: innerWidth + 'x' + innerHeight, headers: out, rowCount: rows.length, first: rows[0] };
}))
