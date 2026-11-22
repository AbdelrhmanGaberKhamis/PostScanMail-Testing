async (page) => {
  const t0 = Date.now();
  const box = page.getByRole('textbox', { name: 'Search' });
  const respP = page.waitForResponse(r => r.url().includes('account-store-subscriptions') && decodeURIComponent(r.url().replace(/\+/g,' ')).includes('filter_full_name_or_mailbox_number=Lyle Howard'), { timeout: 280000 });
  await box.fill('Lyle Howard');
  const r = await respP;
  let body = null; try { body = await r.json(); } catch (e) {}
  await page.waitForTimeout(1000);
  const d = body && body.data;
  const rows = d && d.data ? d.data.map(x => ({ id: x.id, account_id: x.account_id, mailbox: x.mailbox_number, sub_status: x.subscription_status, deactivated_at: x.deactivated_at, items: x.items_count, new_after: x.new_items_after_closing_count, acct_status: x.account && x.account.account_status, name: x.account && (x.account.full_name || x.account.name) })) : body;
  return JSON.stringify({ url: r.url(), status: r.status(), seconds: (Date.now() - t0) / 1000, at: new Date().toISOString(), total: d && d.total, rows });
}
