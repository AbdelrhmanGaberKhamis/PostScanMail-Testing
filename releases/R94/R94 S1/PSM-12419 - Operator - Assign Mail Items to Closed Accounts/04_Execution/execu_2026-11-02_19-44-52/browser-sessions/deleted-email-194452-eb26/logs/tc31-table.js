async (page) => {
  const fr = page.frames().find(f => f.url().includes('developer-dashboard') && f !== page.mainFrame()) || page.mainFrame();
  return await fr.evaluate(() => Array.from(document.querySelectorAll('table tr')).map(r => r.innerText.replace(/\s+/g,' ').slice(0,700)).join('\n'));
}
