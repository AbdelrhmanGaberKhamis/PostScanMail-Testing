async (page) => JSON.stringify(await page.evaluate(() => {
  const c = document.querySelector('app-closed-accounts');
  if (!c) return { error: 'no app-closed-accounts' };
  const hdr = c.querySelector('.grid-header');
  const headers = [...hdr.querySelectorAll('a')].map(a => ({ h: a.textContent.trim(), active: a.classList.contains('active'), caret: (a.querySelector('i.fa') || {}).className || '' })).filter(x => x.active || x.caret);
  const rows = [...c.querySelectorAll('.row.nohover.ng-star-inserted')].filter(r => r.querySelector('.col-date')).map(r => {
    const cols = r.querySelectorAll('.count-col');
    return [r.querySelector('.mailbox').textContent.trim(), r.querySelector('.wider.text-left').textContent.trim(), r.querySelector('.col-date').textContent.trim(), cols[0] && cols[0].textContent.trim(), cols[1] && cols[1].textContent.trim(), r.querySelector('input[type=checkbox]').checked ? 'X' : ''].join(' | ');
  });
  const btn = [...c.querySelectorAll('button')].find(b => b.textContent.includes('Discard Selected'));
  const pag = c.querySelector('.pagination-component');
  const hcb = hdr.querySelector('input[type=checkbox]');
  return { loader: !!c.querySelector('.loader-component'), search: (c.querySelector('input[type=text], input:not([type])') || {}).value, headers, discardBtn: btn && { text: btn.textContent.trim(), disabled: btn.disabled }, headerCheckbox: hcb && hcb.checked, rowCount: rows.length, pagination: pag && pag.innerText.replace(/\s+/g, ' ').trim(), activePage: pag && (pag.querySelector('.active') || {}).textContent, rows };
}))
