async (page) => {
  return await page.evaluate(() => {
    const btns = [...document.querySelectorAll('button')].filter(b => b.textContent.trim() === 'Discard' && b.offsetParent !== null);
    const rows = btns.map(b => { let r = b; for (let i=0;i<6 && !(r.querySelector && r.querySelector('a[href*=customers]'));i++) r = r.parentElement; const t = [...r.querySelectorAll('*')].filter(e => e.children.length===0).map(e => e.textContent.trim()).filter(Boolean); return t.join(' | ') + ' | disabled=' + b.disabled; });
    const active = [...document.querySelectorAll('.active')].filter(e => /Closing Date|Total mail items|New Items After Closing/.test(e.textContent) && e.textContent.trim().length < 40).map(e => e.textContent.trim() + ' [' + e.className + '] icon=' + ([...e.querySelectorAll('*')].map(i => i.className).join(',')));
    const pag = [...document.querySelectorAll('*')].filter(e => e.children.length===0 && /\d+ - \d+ of \d+/.test(e.textContent)).map(e=>e.textContent.trim());
    return 'ACTIVE: ' + JSON.stringify(active) + '\nPAG: ' + pag.join(',') + '\n' + rows.join('\n');
  });
}
