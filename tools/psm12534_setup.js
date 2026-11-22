// PSM-12534 run setup: writes API catalogs integration/psm/psm12534_<id>_api.json and refreshes their tokens in .env (never printed).
const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..'); const API = 'https://ml-api-beta.maillabs.com/api/v2';
const OPS = { op_ana: 'anaheim-admin@softxpertdev.com', op_role: 'qa.psm12419.op@softxpertdev.com', op_atl: 'atlanta-admin@softxpertdev.com', op_abq: 'albuquerque-admin@softxpertdev.com', op_demo: 'abdelrahman.gaber@softxpertdev.com' };
const CUS = { cust_a1: 'qa.psm12534.a1@softxpertdev.com' };
const opEntries = [
  { name: 'close', description: 'Close (direct mode) or request closure (request mode) of account store subscriptions', method: 'POST', path: '/accounts/{account_id}/account-store-subscriptions/actions/close', params: ['account_id', 'subscription_ids', 'reason'], body: { account_store_subscription_ids: { $param: 'subscription_ids', type: 'json' }, close_account_store_subscription_reason: { $param: 'reason' } } },
  { name: 'close-no-ids', description: 'Close endpoint without account_store_subscription_ids (validation)', method: 'POST', path: '/accounts/{account_id}/account-store-subscriptions/actions/close', params: ['account_id', 'reason'], body: { close_account_store_subscription_reason: { $param: 'reason' } } },
  { name: 'item-by-barcode', description: 'Item with last_mail_operation (operation_id 8 Scan,9 Shred,10 Recycle/Discard,5 Ship; last_status_id; mail_operation_cancellation_id), item_mail.last_status_id, user.account.account_status, latest subscription status', method: 'GET', path: '/items/actions/barcode?barcode={barcode}', params: ['barcode'] },
  { name: 'closed-accounts', description: 'Reports → Closed Accounts list (search = mailbox or name)', method: 'GET', path: '/service-sites/{site}/accounts?filter_account_statuses[]=0&filter_subscription_statuses[]=5&filter_item_last_statuses[]=60&filter_item_last_statuses[]=4&filter_item_last_statuses[]=8&filter_item_last_statuses[]=70&with_items_count=1&with_latest_account_store_subscription=1&page=1&sort_by=125&sort_order=desc&filter_full_name_or_mailbox_number={search}', params: ['site', 'search'] },
  { name: 'customers-search', description: 'Customers list search at a site', method: 'GET', path: '/service-sites/{site}/accounts?page=1&filter_full_name_or_mailbox_number={search}', params: ['site', 'search'] },
  { name: 'recycle-account-items', description: 'Discard (recycle) all remaining items of closed accounts at the operator store; DESTRUCTIVE', method: 'POST', path: '/operations/actions/recycle-account-items', params: ['account_ids'], body: { account_ids: { $param: 'account_ids', type: 'json' } } },
  { name: 'lock-operation', description: 'Lock a pending operation (needed before complete-assign / to make an op in-progress)', method: 'POST', path: '/operations/actions/lock', params: ['op_id'], body: { ids: { $param: 'op_id', type: 'json' }, paginate: false } },
  { name: 'complete-assign', description: 'Assign a locked pending item to a customer', method: 'POST', path: '/operations/actions/complete-assign', params: ['op_id', 'user_id', 'alias_id'], body: { ids: { $param: 'op_id', type: 'json' }, user_id: { $param: 'user_id', type: 'json' }, user_alias_id: { $param: 'alias_id', type: 'json' }, carrier_ids: [1] } },
];
const NOAUTH = { type: "none" };
const cat = (name, desc, tokenEnv, entries) => ({ name, description: desc, baseUrl: API, auth: tokenEnv ? { type: "bearer", tokenEnv } : NOAUTH, requests: entries });
const envFile = path.join(ROOT, '.env');
const setVar = (k, v) => { let t = fs.readFileSync(envFile, 'utf8'); const re = new RegExp(`^${k}=.*$`, 'm'); t = re.test(t) ? t.replace(re, `${k}=${v}`) : t.replace(/\n?$/, `\n${k}=${v}\n`); fs.writeFileSync(envFile, t); };
(async () => {
  const dir = path.join(ROOT, 'integration', 'psm');
  for (const [id, email] of Object.entries(OPS)) {
    const key = 'PSM_TOKEN_' + id.toUpperCase() + '_12534';
    fs.writeFileSync(path.join(dir, `psm12534_${id}_api.json`), JSON.stringify(cat(`psm12534-${id}`, `PSM-12534 — Operator ${email}`, key, opEntries), null, 2));
    const j = await (await fetch(API + '/operators/actions/auth', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email, password: '12345678', rememberMe: true }) })).json();
    const t = typeof j.data === 'string' ? j.data : j.data?.token; if (t) setVar(key, t); console.log(id, t ? 'token stored' : 'NO TOKEN');
  }
  for (const [id, email] of Object.entries(CUS)) {
    const key = 'PSM_TOKEN_' + id.toUpperCase() + '_12534';
    fs.writeFileSync(path.join(dir, `psm12534_${id}_api.json`), JSON.stringify(cat(`psm12534-${id}`, `PSM-12534 — customer token ${email} (for authz negatives on operator endpoints)`, key, opEntries.filter((e) => ['close', 'recycle-account-items'].includes(e.name))), null, 2));
    const j = await (await fetch(API + '/users/actions/auth', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ username: email, password: '12345678', rememberMe: true, brand_id: 6, recaptcha_token: null }) })).json();
    const t = j.data?.token; if (t) setVar(key, t); console.log(id, t ? 'token stored' : 'NO TOKEN');
  }
  fs.writeFileSync(path.join(dir, 'psm12534_noauth_api.json'), JSON.stringify(cat('psm12534-noauth', 'PSM-12534 — no token', null, opEntries.filter((e) => ['close', 'closed-accounts'].includes(e.name))), null, 2));
  console.log('catalogs written');
})();
