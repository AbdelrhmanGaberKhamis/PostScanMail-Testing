async (page) => JSON.stringify(await page.evaluate(() => {
  const root = document.querySelector('app-closed-accounts');
  const vis = e => { const s=getComputedStyle(e); const r=e.getBoundingClientRect(); return s.display!=='none' && s.visibility!=='hidden' && r.width>0 && r.height>0; };
  const visDeep = e => { for(let x=e; x && x!==document.body; x=x.parentElement){ const s=getComputedStyle(x); if(s.display==='none'||s.visibility==='hidden') return false;} return vis(e); };
  const leaves = [...root.querySelectorAll('*')].filter(e => [...e.childNodes].some(n=>n.nodeType===3 && n.textContent.trim()) || e.tagName==='BUTTON' || e.tagName==='INPUT').filter(visDeep);
  const ov=[];
  for(let i=0;i<leaves.length;i++){ if(leaves[i].tagName==='BUTTON') {} for(let j=i+1;j<leaves.length;j++){ if(leaves[i].contains(leaves[j])||leaves[j].contains(leaves[i])) continue; const a=leaves[i].getBoundingClientRect(), b=leaves[j].getBoundingClientRect(); const ix=Math.min(a.right,b.right)-Math.max(a.left,b.left), iy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top); if(ix>1&&iy>1) ov.push([leaves[i].textContent.trim().slice(0,25), leaves[j].textContent.trim().slice(0,25), Math.round(ix), Math.round(iy)]); } }
  const offscreen = leaves.filter(e=>{const r=e.getBoundingClientRect(); return r.right>innerWidth+1||r.left<-1;}).map(e=>e.textContent.trim().slice(0,25));
  // label/value pairs for New Items After Closing / Total mail items in cards
  const lbls = leaves.filter(e=>/^(New Items After Closing|Total mail items)$/.test(e.textContent.trim()));
  const pairs = lbls.map(l => { const lr=l.getBoundingClientRect(); const v = l.nextElementSibling || (l.parentElement && l.parentElement.nextElementSibling); const vr = v ? v.getBoundingClientRect() : null; return {label:l.textContent.trim(), labelTag:l.tagName+'.'+l.className.slice(0,40), labelH:Math.round(lr.height), value: v? v.textContent.trim():null, valueColor: v? getComputedStyle(v.querySelector('*')||v).color:null, valueTopDelta: vr? Math.round(vr.top-lr.top):null}; });
  return {viewport:[innerWidth,innerHeight], docScrollW:document.documentElement.scrollWidth, leafCount:leaves.length, overlaps:ov.slice(0,30), overlapCount:ov.length, offscreen:offscreen.slice(0,20), offscreenCount: offscreen.length, pairs: pairs.slice(0,8), pairCount: pairs.length};
}))
