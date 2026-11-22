async (page) => JSON.stringify(await page.evaluate(() => {
  const vis = e => { if (!e) return false; const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
  const wraps = [...document.querySelectorAll('.search-results-container')].filter(vis);
  const w = wraps[0];
  if (!w) return { visible: false, wrappers: document.querySelectorAll('.search-results-wrapper').length, text: (document.querySelector('app-search-dropdown')||{}).innerText };
  const list = w.querySelector('.search-results');
  const rows = [...w.querySelectorAll('a.result-cls')].map(a => {
    const cols = [...a.children];
    const nameEl = cols[0]; const right = cols[cols.length-1];
    const cl = a.querySelector('.closed-status');
    const nr = nameEl.getBoundingClientRect(), rr = right.getBoundingClientRect();
    return { name: nameEl.innerText.trim(), right: right.innerText.trim(), closed: !!cl && vis(cl), closedColor: cl ? getComputedStyle(cl).color : null,
      nameTrunc: nameEl.scrollWidth > nameEl.clientWidth, nameOverflow: getComputedStyle(nameEl).textOverflow, title: a.getAttribute('title') || nameEl.getAttribute('title') || (nameEl.querySelector('[title]')||{}).title || null,
      overlap: nr.right > rr.left + 0.5 && nr.width>0, nameR: Math.round(nr.right), rightL: Math.round(rr.left), rightR: Math.round(rr.right), rowR: Math.round(a.getBoundingClientRect().right) };
  });
  const lm = [...document.querySelectorAll('button')].find(e => /load more/i.test(e.textContent) && vis(e));
  const wr = w.getBoundingClientRect();
  return { visible: true, count: rows.length, wrapper: { left: Math.round(wr.left), right: Math.round(wr.right), width: Math.round(wr.width) }, vw: innerWidth, listScroll: list ? { sh: list.scrollHeight, ch: list.clientHeight } : null,
    loadMore: lm ? { text: lm.textContent.trim(), tag: lm.tagName, visible: vis(lm) } : null, noResults: w.innerText.slice(0,200), rows };
}))
