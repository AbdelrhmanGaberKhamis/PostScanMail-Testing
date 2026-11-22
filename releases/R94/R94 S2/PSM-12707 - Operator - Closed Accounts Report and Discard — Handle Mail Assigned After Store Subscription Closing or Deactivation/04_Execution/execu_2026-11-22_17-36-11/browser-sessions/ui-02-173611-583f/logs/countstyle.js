async (page) => {
  return await page.evaluate(() => {
    const btns = [...document.querySelectorAll('button')].filter(b => b.textContent.trim() === 'Discard');
    return JSON.stringify(btns.map(b => {
      const row = b.closest('[class*=row], tr') || b.parentElement.parentElement;
      const leafs = [...row.querySelectorAll('*')].filter(e => e.children.length === 0 && /^\d+$/.test(e.textContent.trim()));
      return leafs.slice(-2).map(e => { const s = getComputedStyle(e); return { text: e.textContent.trim(), tag: e.tagName, cls: e.className, color: s.color, cursor: s.cursor, textDecoration: s.textDecorationLine, href: e.closest('a') ? e.closest('a').href : null, onclickAttr: e.getAttribute('onclick') }; });
    }));
  });
}
