async (page) => {
  const t0 = Date.now();
  const respP = page.waitForResponse(r => r.url().includes('account-store-subscriptions') && /[?&]page=1(&|$)/.test(r.url()), { timeout: 280000 });
  await page.getByRole('navigation', { name: 'Pagination' }).getByText('1', { exact: true }).click();
  const r = await respP;
  let body = null; try { body = await r.json(); } catch (e) {}
  await page.waitForTimeout(800);
  const d = body && body.data;
  const rows = d && d.data ? d.data.map(x => x.mailbox_number + ':acct' + (x.account && x.account.account_status) + ':sub' + x.subscription_status + ':' + x.items_count + '/' + x.new_items_after_closing_count + ':' + (x.deactivated_at||'').slice(0,10)) : body;
  return JSON.stringify({ url: r.url(), status: r.status(), seconds: (Date.now() - t0) / 1000, at: new Date().toISOString(), total: d && d.total, rows });
}
