async page => {
  const r = await page.evaluate(() => {
    const list = document.querySelector('.search-results');
    if (!list) return { error: 'no .search-results dropdown' };
    const lb = list.getBoundingClientRect();
    const r1 = x => Math.round(x * 10) / 10;
    const rows = [...list.querySelectorAll('.result-cls')].map(row => {
      const name = row.querySelector('.truncate'), st = row.querySelector('.result-status'), mb = row.querySelector('.result-mailbox'), cl = row.querySelector('.closed-status');
      const m = e => { if (!e) return null; const b = e.getBoundingClientRect(); const rg = document.createRange(); rg.selectNodeContents(e); const tb = rg.getBoundingClientRect(); const s = getComputedStyle(e);
        return { text: e.textContent.trim(), clientW: e.clientWidth, scrollW: e.scrollWidth, left: r1(b.left), right: r1(b.right), textRight: r1(tb.right), textW: r1(tb.width), display: s.display, visibility: s.visibility, opacity: s.opacity, color: s.color, clipped: e.scrollWidth > e.clientWidth || tb.right > b.right + 0.5 && s.overflow !== 'visible' }; };
      const rb = row.getBoundingClientRect();
      const M = m(mb), C = m(cl);
      return { rowText: row.innerText.replace(/\n/g, ' | '), rowW: row.clientWidth, rowScrollW: row.scrollWidth, rowRight: r1(rb.right), name: m(name), statusCol: m(st), closedLabel: C, mailbox: M,
        mailboxInsideDropdown: M ? M.textRight <= r1(lb.right) + 0.5 : null, closedInsideDropdown: C ? C.right <= r1(lb.right) + 0.5 : null, gapToDropdownRight: M ? r1(lb.right - M.textRight) : null };
    });
    return { innerWidth: innerWidth, input: (document.activeElement || {}).value, dropdown: { cls: list.className, clientW: list.clientWidth, scrollW: list.scrollWidth, left: r1(lb.left), right: r1(lb.right), overflowX: getComputedStyle(list).overflowX, hasHScroll: list.scrollWidth > list.clientWidth }, rowCount: rows.length, rows };
  });
  return JSON.stringify(r, null, 1);
}
