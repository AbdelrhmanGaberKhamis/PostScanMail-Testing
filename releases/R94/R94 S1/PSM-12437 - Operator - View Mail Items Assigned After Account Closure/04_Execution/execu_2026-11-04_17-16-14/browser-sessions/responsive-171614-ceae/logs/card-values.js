async (page) => JSON.stringify(await page.evaluate(() => {
  const btns=[...document.querySelectorAll('app-closed-accounts button')].filter(b=>b.textContent.trim()==='Discard' && b.getBoundingClientRect().width>0);
  const labels=[...document.querySelectorAll('app-closed-accounts label')].filter(l=>l.getBoundingClientRect().width>0 && l.textContent.trim()!=='Search');
  const title=[...document.querySelectorAll('app-closed-accounts a')].filter(a=>a.getBoundingClientRect().width>0 && getComputedStyle(a).fontWeight>=600).map(a=>a.textContent.trim());
  return {cards:btns.length, title, fields: labels.map(l=>{const v=l.nextElementSibling; const s=v?getComputedStyle(v):null; return {label:l.textContent.trim(), value:v?v.textContent.trim():null, cls:v?v.className.replace(/ng-\S+|_ng\S+/g,'').trim():null, color:s?s.color:null, opacity:s?s.opacity:null, fontWeight:s?s.fontWeight:null, cursor:s?s.cursor:null, tag:v?v.tagName:null, isLink: v? !!(v.closest('a')||v.querySelector('a')):null};})};
}))
