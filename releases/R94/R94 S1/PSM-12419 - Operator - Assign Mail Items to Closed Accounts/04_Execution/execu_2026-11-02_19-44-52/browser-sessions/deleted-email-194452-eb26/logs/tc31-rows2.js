async (page) => {
  const fr = page.frames().find(f => f.url().includes('developer-dashboard') && f !== page.mainFrame()) || page.mainFrame();
  return await fr.evaluate(() => Array.from(document.querySelectorAll('table tr')).map(r => r.innerText.replace(/\s+/g,' ')).filter(t => /^\d{4}-\d\d-\d\d/.test(t) || /Method :|Parameters :/.test(t)).map(t=>t.slice(0,250)).join('\n'));
}
