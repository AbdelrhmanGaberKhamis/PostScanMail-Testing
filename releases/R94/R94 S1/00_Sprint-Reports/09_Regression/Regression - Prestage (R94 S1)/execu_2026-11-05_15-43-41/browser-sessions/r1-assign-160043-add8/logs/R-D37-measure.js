async (page) => JSON.stringify(await page.evaluate(() => {
  const vw = innerWidth;
  return [...document.querySelectorAll('.closed-status')].map(s => {
    const row = s.closest('.text-color') ? s.closest('.text-color').parentElement : s.parentElement.parentElement;
    const cells = [...row.children].map(c => { const r = c.getBoundingClientRect(); const cs = getComputedStyle(c); return { text: c.innerText, cls: c.className, w: Math.round(r.width), sw: c.scrollWidth, cw: c.clientWidth, left: Math.round(r.left), right: Math.round(r.right), overflow: cs.overflow, textOverflow: cs.textOverflow, whiteSpace: cs.whiteSpace }; });
    const sc = getComputedStyle(s); const sr = s.getBoundingClientRect();
    const rr = row.getBoundingClientRect();
    return { vw, rowW: Math.round(rr.width), rowRight: Math.round(rr.right), rowSW: row.scrollWidth, closed: { color: sc.color, display: sc.display, vis: sc.visibility, left: Math.round(sr.left), right: Math.round(sr.right) }, cells };
  });
}))
