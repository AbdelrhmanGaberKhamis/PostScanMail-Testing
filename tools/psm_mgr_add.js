// Manager: Add Customer (no credit card). env MGR_URL PW_CHANNEL SHOTS; args: email first last phone10 storeText [save]
const { chromium } = require('playwright');
const M = process.env.MGR_URL || 'https://managerbeta.postscanmail.com'; const shotDir = process.env.SHOTS || process.env.TEMP;
const [email, first, last, phone, storeText, save] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ ...(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {}), headless: !process.env.HEADED, slowMo: process.env.HEADED ? 250 : 0 }); const p = await b.newPage({ viewport: { width: 1440, height: 1200 } });
  const calls = []; p.on('response', async (r) => { if (/api\/v2/.test(r.url()) && r.request().method() !== 'GET' && !/auth/.test(r.url())) calls.push(`${r.request().method()} ${r.url().replace(/.*api\/v2/, '')} ${r.status()} ${(await r.text().catch(() => '')).slice(0, 300)}`); });
  const shot = (n) => p.screenshot({ path: `${shotDir}/mgr-add-${n}.png`, fullPage: true }).catch(() => {});
  const modal = () => p.locator('.modal-content').filter({ visible: true }).last();
  try {
    await p.goto(M + '/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(6000);
    await p.locator('input[type=text],input[type=email],input:not([type])').filter({ visible: true }).first().fill('helmy');
    await p.locator('input[type=password]').filter({ visible: true }).first().fill('1234');
    await p.keyboard.press('Enter'); await p.waitForTimeout(8000);
    await p.goto(M + '/dashboard/customers', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(8000);
    await p.locator('input[name=searchCustomers],input#searchCustomers').filter({ visible: true }).first().fill(email); await p.keyboard.press('Enter'); await p.waitForTimeout(7000);
    console.log('SEARCH', (await p.locator('table').first().innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 400));
    await p.getByText('Add Customer', { exact: true }).filter({ visible: true }).first().click(); await p.waitForTimeout(5000);
    await p.locator('input[name=first_name],input#first_name').filter({ visible: true }).first().fill(first); await p.locator('input[name=last_name],input#last_name').filter({ visible: true }).first().fill(last);
    await p.locator('input[name=email],input#email').filter({ visible: true }).first().fill(email); await p.locator('input[name=phone],input#phone').filter({ visible: true }).first().fill(phone);
    await p.locator('input[name=username],input#username').filter({ visible: true }).first().fill(email);
    if (process.env.MBX) await modal().getByText('Mailbox Number', { exact: false }).first().locator('xpath=following::input[1]').fill(process.env.MBX);
    await modal().locator('app-dropdown-load-more .selected-item').first().click(); await p.waitForTimeout(3000);
    if (process.env.STORE_SEARCH) { const si = modal().locator('app-dropdown-load-more input').filter({ visible: true }).first(); if (await si.count()) { await si.fill(process.env.STORE_SEARCH); await p.waitForTimeout(4000); } }
    await modal().locator('app-dropdown-load-more').getByText(storeText, { exact: false }).first().click(); await p.waitForTimeout(5000); await shot('1-store');
    console.log('STORE SEL', (await modal().locator('app-dropdown-load-more .selected-text').first().innerText()).trim());
    console.log('CTRLS', JSON.stringify(await modal().evaluate(m => [...m.querySelectorAll('input,select,button,[class*=select]')].filter(e => e.offsetParent).map(e => [e.tagName, e.className.toString().slice(0,40), (e.innerText||e.value||'').trim().slice(0,30)]))));
    for (const t of ['Select Address', 'Select Plan']) {
      await modal().getByText(t, { exact: true }).first().click({ timeout: 8000 }).catch(e => console.log(t, e.message.split(String.fromCharCode(10))[0])); await p.waitForTimeout(3000);
      const items = modal().locator('.dropdown-menu.show .dropdown-item, .dropdown-menu.show li, ul.show li, .ng-option, [role=option]').filter({ visible: true });
      console.log(t, 'OPTS', JSON.stringify((await items.allInnerTexts()).map(x => x.split(String.fromCharCode(10)).join(' ').trim()).slice(0, 8)));
      await (t === 'Select Address' && process.env.ADDR ? items.filter({ hasText: process.env.ADDR }).first() : items.first()).click({ timeout: 8000 }).catch(e => console.log(t, 'pick', e.message.split(String.fromCharCode(10))[0])); await p.waitForTimeout(3000);
    }
    for (const ty of ['Annual','Monthly']) { await p.locator('form-dropdown[controlname=plan_type] button').click(); await p.waitForTimeout(1500); const tyo = await p.locator('form-dropdown[controlname=plan_type] .dropdown-menu').innerText().catch(()=>'none'); console.log('TYPES', tyo.split(String.fromCharCode(10)).join('|')); const it = p.locator('form-dropdown[controlname=plan_type] .dropdown-menu').getByText(ty, { exact: true }); if (!(await it.count())) { continue; } await it.first().click(); await p.waitForTimeout(3000); await p.locator('form-dropdown[controlname=plan_id] button').click(); await p.waitForTimeout(3000); await shot('plan-open-'+ty); const po = await p.locator('form-dropdown[controlname=plan_id] .dropdown-menu').innerText().catch(()=>'none'); console.log('PLANS', ty, po.split(String.fromCharCode(10)).join('|')); const first = p.locator('form-dropdown[controlname=plan_id] .dropdown-menu .dropdown-item, form-dropdown[controlname=plan_id] .dropdown-menu li, form-dropdown[controlname=plan_id] .dropdown-menu a').filter({ visible: true }).first(); if (await first.count()) { await first.click(); await p.waitForTimeout(2000); break; } await p.locator('form-dropdown[controlname=plan_id] button').click().catch(()=>{}); }
    await shot('2-filled');
    console.log('MODAL', (await modal().innerText()).replace(/\s+/g, ' ').slice(0, 800));
    if (save === 'save') { await modal().getByRole('button', { name: 'Save' }).click(); await p.waitForTimeout(Number(process.env.SAVE_WAIT || 10000)); await shot('3-saved'); console.log('AFTER', p.url(), (await p.locator('body').innerText()).replace(/\s+/g, ' ').slice(-400)); }
  } catch (e) { console.log('ERR', e.message.split('\n')[0]); await shot('err'); }
  console.log('CALLS', calls.join(' | '));
  if (process.env.HEADED) await p.waitForTimeout(90000);
  await b.close();
})();
