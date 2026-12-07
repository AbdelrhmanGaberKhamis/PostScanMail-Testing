// PSM-12734 beta test-data helper (Operator / Mailbox API). Never prints tokens.
// node tools/psm12734_data.js find  <operatorEmail> <site> <mailbox>      → account/user/alias + pending ops at the site
// node tools/psm12734_data.js assign <operatorEmail> <opId> <userId> <aliasId>  → lock + complete-assign one pending item
// node tools/psm12734_data.js subs  <customerEmail>                          → store subscriptions + items of the customer
const B = process.env.PSM_API || 'https://ml-api-beta.maillabs.com/api/v2';
const [cmd, ...a] = process.argv.slice(2);
const j = async (r) => { const t = await r.text(); try { return { status: r.status, body: JSON.parse(t) }; } catch { return { status: r.status, body: t.slice(0, 300) }; } };
const opToken = async (email) => { const r = await j(await fetch(`${B}/operators/actions/auth`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email, password: '12345678', rememberMe: false }) })); return typeof r.body.data === 'string' ? r.body.data : r.body.data?.token; };
const userToken = async (username) => { const r = await j(await fetch(`${B}/users/actions/auth`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ username, password: '12345678', rememberMe: false, brand_id: 6, recaptcha_token: null }) })); return r.body.data?.token || r.body.data; };
const H = (t) => ({ Authorization: `Bearer ${t}`, Accept: 'application/json', 'Content-Type': 'application/json' });

(async () => {
  if (cmd === 'find') {
    const [email, site, mbx] = a; const t = await opToken(email);
    const r = await j(await fetch(`${B}/service-sites/${site}/accounts?page=1&filter_full_name_or_mailbox_number=${mbx}`, { headers: H(t) }));
    const acc = (r.body.data?.data || r.body.data || [])[0];
    console.log('ACCOUNT', JSON.stringify(acc).slice(0, 1200));
    const p = await j(await fetch(`${B}/service-sites/${site}/operations?status_ids[]=57&per_page=50&page=1`, { headers: H(t) }));
    const ops = p.body.data?.data || p.body.data || [];
    console.log('PENDING', ops.length, ops.slice(0, 15).map((o) => `${o.id}:${o.item?.barcode || o.item_id}:${o.item?.mail_item_type_id ?? ''}`).join(' '));
  } else if (cmd === 'assign') {
    const [email, opId, userId, aliasId] = a; const t = await opToken(email);
    const l = await j(await fetch(`${B}/operations/actions/lock`, { method: 'POST', headers: H(t), body: JSON.stringify({ ids: [Number(opId)], paginate: false }) }));
    const c = await j(await fetch(`${B}/operations/actions/complete-assign`, { method: 'POST', headers: H(t), body: JSON.stringify({ ids: [Number(opId)], user_id: Number(userId), user_alias_id: Number(aliasId), carrier_ids: [1] }) }));
    console.log('lock', l.status, 'assign', c.status, typeof c.body === 'string' ? c.body : (c.body.message || ''));
  } else if (cmd === 'subs') {
    const [email] = a; const t = await userToken(email);
    const me = (await j(await fetch(`${B}/users/actions/me`, { headers: H(t) }))).body.data;
    const acc = me.account?.id;
    console.log('USER', me.id ?? me.user_code_num, 'ACCOUNT', acc);
    const s = await j(await fetch(`${B}/accounts/${acc}/account-store-subscriptions?with_address=1&with_store=1&per_page=20&page=1`, { headers: H(t) }));
    for (const x of s.body.data?.data || []) console.log('SUB', x.id, 'instore', x.instore_id, 'site', x.store?.main_service_site_id, 'mbx', x.mailbox_number, 'status', x.subscription_status, 'deact', x.deactivated_at);
    const i = await j(await fetch(`${B}/items?page=1&is_trashed=0`, { headers: H(t) }));
    for (const it of i.body.data?.data || i.body.data || []) console.log('ITEM', it.id, it.barcode, 'site', it.service_site_id, 'type', it.mail_item_type_id, 'assigned', it.assigned_at, 'last_status', it.last_status_id ?? it.item_last_status_id);
  } else {
    console.log('usage: find | assign | subs');
  }
})();
