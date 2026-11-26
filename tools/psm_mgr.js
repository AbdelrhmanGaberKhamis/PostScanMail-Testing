// Manager (beta) browser helper. node tools/psm_mgr.js recon <path>   |   node tools/psm_mgr.js accept1583 <accountId,...>
const { chromium } = require('playwright');
const [cmd, arg] = process.argv.slice(2); const shotDir = process.env.SHOTS || process.env.TEMP;
const M = process.env.MGR_URL || 'https://managerbeta.postscanmail.com';
(async () => {
  const b = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {}); const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  const calls = []; p.on('response', (r) => { if (/api/.test(r.url()) && r.request().method() !== 'GET') calls.push(`${r.request().method()} ${r.url().replace(/^https:\/\/[^/]+/, '')} ${r.status()} ${(r.request().postData() || '').slice(0, 200)}`); });
  const shot = (n) => p.screenshot({ path: `${shotDir}/mgr-${n}.png` }).catch(() => {});
  try {
    await p.goto(M + '/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(6000);
    await p.locator('input[type=text],input[type=email],input:not([type])').filter({ visible: true }).first().fill('helmy');
    await p.locator('input[type=password]').filter({ visible: true }).first().fill('1234');
    await p.keyboard.press('Enter'); await p.waitForTimeout(8000); await shot('0-login');
    if (cmd === 'recon') {
      await p.goto(M + arg, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(9000); await shot('1-recon');
      console.log('URL', p.url()); console.log((await p.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 1500));
    }
    if (cmd === 'tab1583') {
      await p.goto(M + '/dashboard/customers/' + arg, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(9000);
      await p.getByText('USPS Form 1583', { exact: true }).filter({ visible: true }).first().click(); await p.waitForTimeout(6000); await shot('2-1583');
      console.log((await p.locator('body').innerText()).replace(/s+/g, ' ').split('Activity Log')[1]?.slice(0, 1500));
      console.log('SELECTS', await p.evaluate(() => [...document.querySelectorAll('select,button,[role=combobox]')].filter((e) => e.offsetParent).map((e) => e.tagName + '|' + (e.innerText || e.value || '').trim().slice(0, 30)).join(' ; ')));
    }
    if (cmd === 'accept1583') {
      for (const acc of arg.split(',')) {
        await p.goto(M + '/dashboard/customers/' + acc, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(8000);
        await p.getByText('USPS Form 1583', { exact: true }).filter({ visible: true }).first().click(); await p.waitForTimeout(6000);
        // each store section: click its header to expand, then set every visible 1583 status select
        const headers = p.getByText(/Mailbox Number - /).filter({ visible: true }); const nh = await headers.count();
        for (let h = 0; h < Math.max(nh, 1); h++) {
          if (h > 0) { await headers.nth(h).click().catch(() => {}); await p.waitForTimeout(4000); }
          const sels = p.locator('select').filter({ visible: true }); const n = await sels.count();
          for (let i = 0; i < n; i++) {
            const sel = sels.nth(i); if ((await sel.inputValue().catch(() => '')) && /Accepted/i.test(await sel.locator('option:checked').innerText().catch(() => ''))) continue;
            await sel.selectOption({ label: 'Accepted' }).catch((e) => console.log('sel err', e.message.split(String.fromCharCode(10))[0]));
            await p.waitForTimeout(2500);
            for (const t of ['Yes', 'Confirm', 'Save', 'OK']) await p.getByRole('button', { name: t, exact: true }).filter({ visible: true }).first().click({ timeout: 1000 }).catch(() => {});
            await p.waitForTimeout(2500);
          }
        }
        await shot('1583-' + acc);
        console.log(acc, 'sections', nh, 'status now:', await p.locator('select').filter({ visible: true }).evaluateAll((els) => els.map((e) => e.options[e.selectedIndex]?.text).join(',')));
      }
    }
    if (cmd === 'opsrecon') {
      const [store, email] = arg.split(':');
      await p.goto(M + '/dashboard/stores-list/' + store + '/edit', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(8000);
      await p.getByText('Operators', { exact: true }).filter({ visible: true }).first().click(); await p.waitForTimeout(6000);
      const heads = p.locator('text=Mini Me').filter({ visible: true }); const nh = await heads.count(); console.log('rows', nh);
      let found = -1;
      for (let i = 0; i < nh && found < 0; i++) { await heads.nth(i).click().catch(() => {}); await p.waitForTimeout(1500); const t = await p.locator('body').innerText(); if (t.toLowerCase().includes(email.toLowerCase())) found = i; else await heads.nth(i).click().catch(() => {}); await p.waitForTimeout(500); }
      console.log('found', found);
      const body = (await p.locator('body').innerText()).replace(/s+/g, ' '); const k = body.toLowerCase().indexOf(email.toLowerCase());
      console.log('CTX', body.slice(Math.max(0, k - 300), k + 700));
      const row = p.getByText(email, { exact: false }).first();
      console.log('ROW', (await row.innerText().catch(() => 'none')).replace(/s+/g, ' '));
      console.log('ROWHTML', (await row.innerHTML().catch(() => '')).replace(/s+/g, ' ').slice(0, 1500));
      await row.scrollIntoViewIfNeeded().catch(() => {}); await shot('ops-' + store);
    }
    if (cmd === 'storecfg') {
      await p.goto(M + '/dashboard/stores-list/' + arg + '/edit', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(8000);
      await p.getByText('Configuration', { exact: true }).filter({ visible: true }).first().click(); await p.waitForTimeout(6000);
      const t = (await p.locator('body').innerText()).replace(/s+/g, ' '); const k = t.indexOf('Configuration', t.indexOf('Release Mailbox'));
      console.log('CFG', t.slice(k, k + 4000)); await shot('cfg-' + arg);
      await p.getByText('Operators', { exact: true }).filter({ visible: true }).first().click(); await p.waitForTimeout(5000);
      await p.locator('text=Mini Me').filter({ visible: true }).first().click(); await p.waitForTimeout(2500); await shot('op-expanded-' + arg);
      const t2 = (await p.locator('body').innerText()).replace(/s+/g, ' '); const k2 = t2.indexOf('Operators', t2.indexOf('Shipping Payments'));
      console.log('OPS', t2.slice(k2, k2 + 800));
    }
    if (cmd === 'cfglabels') {
      await p.goto(M + '/dashboard/stores-list/' + arg + '/edit', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(8000);
      await p.getByText('Configuration', { exact: true }).filter({ visible: true }).first().click(); await p.waitForTimeout(6000);
      console.log('LABELS', await p.evaluate(() => [...document.querySelectorAll('label, .form-check, h5, h4, select')].filter((e) => e.offsetParent).map((e) => (e.innerText || '').trim()).filter(Boolean).join(' | ')));
    }
    if (cmd === 'setoppw') {
      const [store, email] = arg.split(':');
      await p.goto(M + '/dashboard/stores-list/' + store + '/edit', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(8000);
      await p.getByText('Operators', { exact: true }).filter({ visible: true }).first().click(); await p.waitForTimeout(5000);
      const heads = p.locator('text=Mini Me').filter({ visible: true }); const nh = await heads.count(); let done = false;
      for (let i = 0; i < nh && !done; i++) {
        await heads.nth(i).click().catch(() => {}); await p.waitForTimeout(1500);
        const vals = await p.locator('input').filter({ visible: true }).evaluateAll((els) => els.map((e) => e.value));
        if (vals.some((v) => (v || '').toLowerCase() === email.toLowerCase())) {
          console.log('match row', i);
          const pw = p.locator('input[type=password]').filter({ visible: true }).first();
          await pw.fill('12345678'); await p.waitForTimeout(500);
          await p.getByRole('button', { name: 'Save' }).filter({ visible: true }).first().click(); await p.waitForTimeout(5000); await shot('setoppw');
          done = true;
        } else { await heads.nth(i).click().catch(() => {}); await p.waitForTimeout(700); }
      }
      console.log('done', done);
    }
  } catch (e) { console.log('ERR', e.message.split('\n')[0]); await shot('err'); }
  console.log('CALLS', calls.join('\n'));
  await b.close();
})();
