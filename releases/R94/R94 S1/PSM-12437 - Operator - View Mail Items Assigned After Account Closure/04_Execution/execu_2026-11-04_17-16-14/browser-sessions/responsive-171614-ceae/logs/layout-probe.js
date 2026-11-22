async (page) => JSON.stringify(await page.evaluate(() => {
  const vis = e => { if(!e) return false; const s=getComputedStyle(e); const r=e.getBoundingClientRect(); return s.display!=='none' && s.visibility!=='hidden' && r.width>0 && r.height>0; };
  const R = e => { const r=e.getBoundingClientRect(); return {x:Math.round(r.left),r:Math.round(r.right),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)}; };
  const overlaps = (els) => { const o=[]; for(let i=0;i<els.length;i++) for(let j=i+1;j<els.length;j++){ const a=els[i].getBoundingClientRect(), b=els[j].getBoundingClientRect(); const ix=Math.min(a.right,b.right)-Math.max(a.left,b.left), iy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top); if(ix>1&&iy>1) o.push([els[i].textContent.trim().slice(0,30), els[j].textContent.trim().slice(0,30), Math.round(ix), Math.round(iy)]); } return o; };
  const overflowText = (els) => els.filter(c => [c,...c.querySelectorAll('*')].some(x => x.scrollWidth > x.clientWidth+1 && getComputedStyle(x).overflow!=='visible' || (x.childElementCount===0 && x.scrollWidth > x.clientWidth+1 && x.clientWidth>0))).map(c=>c.textContent.trim().slice(0,30));
  const hdr = document.querySelector('.grid-header');
  const hdrCells = hdr ? [...hdr.children].filter(vis) : [];
  const newHdr = [...document.querySelectorAll('.grid-header *')].find(e=>e.childElementCount===0 && e.textContent.trim()==='New Items After Closing');
  const rows = [...document.querySelectorAll('.grid-header ~ * .row, .grid-row, .grid-body > *')].filter(vis);
  const discards = [...document.querySelectorAll('button')].filter(b=>b.textContent.trim()==='Discard');
  const visDiscards = discards.filter(vis);
  const de = document.documentElement;
  const rowInfo = [];
  const rowEls = [...new Set(visDiscards.map(b => { let e=b; while(e && !(e.classList && e.classList.contains('row'))) e=e.parentElement; return e; }).filter(Boolean))];
  rowEls.slice(0,4).forEach(r => { const cells=[...r.children].filter(vis); rowInfo.push({text:r.innerText.replace(/\s+/g,' ').slice(0,140), cls:r.className.slice(0,80), rect:R(r), cellCount:cells.length, overlaps:overlaps(cells), overflowCells:overflowText(cells)}); });
  let allOverlaps=0, allOverflow=0, offRight=0;
  rowEls.forEach(r => { const cells=[...r.children].filter(vis); allOverlaps+=overlaps(cells).length; allOverflow+=overflowText(cells).length; if (r.getBoundingClientRect().right > innerWidth+1) offRight++; });
  return {
    viewport:[innerWidth,innerHeight],
    docScrollW: de.scrollWidth, docClientW: de.clientWidth, horizontalScroll: de.scrollWidth > de.clientWidth,
    header: hdr ? {visible: vis(hdr), display:getComputedStyle(hdr).display, rect:R(hdr), cells: hdrCells.map(c=>({t:c.innerText.trim(), ...R(c)})), overlaps: overlaps(hdrCells), overflow: overflowText(hdrCells)} : null,
    newHdr: newHdr ? {visible: vis(newHdr), rect: R(newHdr), inViewport: newHdr.getBoundingClientRect().right <= innerWidth} : null,
    discardButtons: discards.length, visibleDiscard: visDiscards.length, discardInViewport: visDiscards.filter(b=>b.getBoundingClientRect().right<=innerWidth && b.getBoundingClientRect().left>=0).length,
    firstDiscard: visDiscards[0] ? R(visDiscards[0]) : null,
    rowsWithDiscard: rowEls.length, totalRowOverlaps: allOverlaps, totalRowOverflowCells: allOverflow, rowsOffRight: offRight,
    overflowList: rowEls.flatMap(r=>overflowText([...r.children].filter(vis))),
    sampleRows: rowInfo
  };
}), null, 1)
