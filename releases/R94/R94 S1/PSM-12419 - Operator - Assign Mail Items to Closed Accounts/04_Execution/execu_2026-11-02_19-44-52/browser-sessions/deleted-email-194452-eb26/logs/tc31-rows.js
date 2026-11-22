async (page) => {
  const fr = page.frames().find(f => f.url().includes('developer-dashboard') && f !== page.mainFrame()) || page.mainFrame();
  return await fr.evaluate(() => Array.from(document.querySelectorAll('table tr')).map(r => r.innerText.replace(/\s+/g,' ')).filter(t => /^\d{4}-\d\d-\d\d/.test(t) || /Request Id :|Operator ID :|Body|Payload|Parameters/i.test(t)).map(t=>t.slice(0,300)).join('\n'));
}
