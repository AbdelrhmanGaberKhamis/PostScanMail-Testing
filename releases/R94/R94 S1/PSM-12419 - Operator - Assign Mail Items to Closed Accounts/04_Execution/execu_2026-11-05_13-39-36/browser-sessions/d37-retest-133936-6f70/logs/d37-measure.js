async page => {
  const out = { viewport: page.viewportSize(), frames: [] };
  for (const f of page.frames()) {
    const r = await f.evaluate(() => {
      const inp = [...document.querySelectorAll('input')].find(i => (i.placeholder||'').includes('Mailbox') || (i.getAttribute('aria-label')||'').includes('Mailbox') || i.value && /^\d{5}$|[A-Za-z]/.test(i.value) && i.closest('.modal'));
      const closed = [...document.querySelectorAll('*')].filter(e => e.children.length === 0 && e.textContent.trim() === 'Closed' && e.closest('.modal, [role=dialog]'));
      if (!closed.length) return null;
      const rows = closed.map(c => {
        const row = c.closest('[class*=cursor], .dropdown-item, li, .row') || c.parentElement.parentElement;
        const col = c.closest('.col-4') || c.parentElement;
        let dd = row; while (dd && dd.parentElement && getComputedStyle(dd).overflow === 'visible' && getComputedStyle(dd).overflowY === 'visible') dd = dd.parentElement;
        const listBox = row.parentElement;
        const rb = row.getBoundingClientRect(), cb = col.getBoundingClientRect(), lb = listBox.getBoundingClientRect(), db = dd.getBoundingClientRect();
        const leaves = [...row.querySelectorAll('*')].filter(e => e.children.length === 0 && e.textContent.trim());
        return {
          rowText: row.innerText.replace(/\n/g,' | '),
          rowClass: row.className, colClass: col.className,
          col: { width: col.clientWidth, scrollWidth: col.scrollWidth, left: Math.round(cb.left*10)/10, right: Math.round(cb.right*10)/10, overflow: getComputedStyle(col).overflow, whiteSpace: getComputedStyle(col).whiteSpace },
          row: { width: row.clientWidth, scrollWidth: row.scrollWidth, right: Math.round(rb.right*10)/10 },
          dropdownList: { cls: listBox.className, width: listBox.clientWidth, scrollWidth: listBox.scrollWidth, right: Math.round(lb.right*10)/10 },
          clippingAncestor: { cls: dd.className, overflow: getComputedStyle(dd).overflow, right: Math.round(db.right*10)/10 },
          leaves: leaves.map(e => { const b = e.getBoundingClientRect(); const s = getComputedStyle(e); return { text: e.textContent.trim(), cls: e.className, w: e.clientWidth, sw: e.scrollWidth, left: Math.round(b.left*10)/10, right: Math.round(b.right*10)/10, display: s.display, visibility: s.visibility, color: s.color, overflow: s.overflow, textOverflow: s.textOverflow,
            insideCol: b.right <= cb.right + 0.5 && b.left >= cb.left - 0.5, insideList: b.right <= lb.right + 0.5, insideClipAncestor: b.right <= db.right + 0.5 }; }),
        };
      });
      return { url: location.href, innerWidth: window.innerWidth, rows };
    }).catch(e => 'err ' + e.message);
    if (r) out.frames.push(r);
  }
  return JSON.stringify(out, null, 1);
}
