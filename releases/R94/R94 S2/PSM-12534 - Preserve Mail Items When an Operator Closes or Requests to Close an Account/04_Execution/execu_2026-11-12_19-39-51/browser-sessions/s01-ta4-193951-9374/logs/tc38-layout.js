async (page) => JSON.stringify(await page.evaluate(() => {
  const vw = window.innerWidth;
  const doc = document.documentElement;
  const link = [...document.querySelectorAll('a')].find(a => a.innerText.trim() === '29657');
  if (!link) return { vw, found: false };
  let row = link; for (let i = 0; i < 6 && row; i++) { if (row.querySelectorAll('button').length && row.innerText.includes('Discard')) break; row = row.parentElement; }
  const cells = [...row.querySelectorAll('a, div, span, button')].filter(e => e.children.length === 0 && e.innerText.trim()).map(e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return { t: e.innerText.trim(), l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width), vis: s.visibility, disp: s.display, clipped: e.scrollWidth > e.clientWidth + 1 }; });
  return { vw, docScrollW: doc.scrollWidth, bodyScrollW: document.body.scrollWidth, cells };
}))
