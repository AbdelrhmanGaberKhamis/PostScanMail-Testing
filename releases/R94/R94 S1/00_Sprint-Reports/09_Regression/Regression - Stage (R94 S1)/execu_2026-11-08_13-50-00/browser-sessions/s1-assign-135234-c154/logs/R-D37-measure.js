async (page) => JSON.stringify(await page.evaluate(() => {
  const rows = [...document.querySelectorAll('.result-mailbox')].filter(e => e.offsetParent);
  return { viewport: [innerWidth, innerHeight], rows: rows.map(m => {
    const row = m.parentElement; const r = m.getBoundingClientRect(); const rr = row.getBoundingClientRect();
    const name = row.querySelector('.truncate'); const cl = row.querySelector('.closed-status');
    const dlg = document.querySelector('.modal-dialog, .modal-content'); const dr = dlg ? dlg.getBoundingClientRect() : null;
    const clr = cl ? cl.getBoundingClientRect() : null;
    return { mailbox: m.textContent.trim(), mbClientW: m.clientWidth, mbScrollW: m.scrollWidth, mbRect: [Math.round(r.left), Math.round(r.right)],
      rowRect: [Math.round(rr.left), Math.round(rr.right)], rowClientW: row.clientWidth, rowScrollW: row.scrollWidth, rowOverflow: getComputedStyle(row).overflow,
      name: name && name.textContent.trim(), nameClientW: name && name.clientWidth, nameScrollW: name && name.scrollWidth,
      closed: cl && cl.textContent.trim(), closedColor: cl && getComputedStyle(cl).color, closedRect: clr && [Math.round(clr.left), Math.round(clr.right), Math.round(clr.width)],
      closedVisible: cl && getComputedStyle(cl).visibility, dialogRect: dr && [Math.round(dr.left), Math.round(dr.right)] };
  }) };
}))
