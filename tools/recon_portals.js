const { chromium } = require('C:/Users/Lenovo/Desktop/PostScanMail-Testing/node_modules/playwright');
(async () => {
  const b = await chromium.launch();
  for (const u of ['https://appstage.postscanmail.com/login', 'https://operatorstage.postscanmail.com/', 'https://managerstage.postscanmail.com/']) {
    const p = await b.newPage(); const hosts = new Set();
    p.on('request', (r) => { const h = new URL(r.url()).host; if (/api|maillabs/.test(h)) hosts.add(h + new URL(r.url()).pathname.split('/').slice(0, 3).join('/')); });
    const res = await p.goto(u, { waitUntil: 'networkidle', timeout: 60000 }).catch((e) => ({ status: () => 'ERR ' + e.message.slice(0, 80) }));
    await p.waitForTimeout(3000);
    console.log(u, '->', res.status(), p.url(), '| title:', await p.title(), '| api:', [...hosts].join(' '));
    await p.close();
  }
  await b.close();
})();
