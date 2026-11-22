async (page) => {
  const ctx = page.context();
  const before = { url: page.url(), pages: ctx.pages().length };
  const reqs = [];
  const onReq = r => reqs.push(r.method() + ' ' + r.url());
  const errs = [];
  const onCon = m => { if (m.type() === 'error') errs.push(m.text()); };
  page.on('request', onReq); page.on('console', onCon);
  const cell = page.locator('.row.nohover').filter({ hasText: '__MB__' }).first().locator('> div').nth(7);
  await cell.hover();
  const cursorOnHover = await cell.evaluate(e => getComputedStyle(e).cursor);
  const modalsBefore = await page.locator('.modal.show, [role=dialog], .cdk-overlay-pane, .popover, .tooltip').count();
  await cell.click();
  await page.waitForTimeout(2500);
  const modalsAfter = await page.locator('.modal.show, [role=dialog], .cdk-overlay-pane, .popover, .tooltip').count();
  page.off('request', onReq); page.off('console', onCon);
  return JSON.stringify({ text: await cell.innerText(), cursorOnHover, before, after: { url: page.url(), pages: ctx.pages().length }, modalsBefore, modalsAfter, requestsAfterClick: reqs.filter(u => !/favicon|beacon|helpscout|zoho/i.test(u)), consoleErrors: errs });
}
