// Logs in PostScanMail beta accounts through the API and stores their bearer tokens in .env
// as PSM_TOKEN_<KEY>. Tokens and passwords are never printed.
// Usage: [PSM_ENV=prestage] node integration/psm_tokens.js [KEY ...]   (no keys = all; prestage tokens → PSM_PRE_TOKEN_<KEY>)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const ENVN = process.env.PSM_ENV || 'beta';
const env = JSON.parse(fs.readFileSync(path.join(ROOT, 'environments', ENVN + '.json'), 'utf8'));
const API = env.apiBase || 'https://ml-api-beta.maillabs.com/api/v2';
const PFX = ENVN === 'beta' ? 'PSM_TOKEN_' : 'PSM_' + ENVN.toUpperCase().slice(0, 3) + '_TOKEN_';
const ACCOUNTS = {
  OWNER: 'account_owner',        // tj@ — account 377, eligible
  NOTELIG: 'mailbox_user',       // abdelrhman@ — account 600811, owner only
  SUSPENDED: 'suspended_owner',  // guyst.victor@ — account 596879, suspended, owner only
  ADMIN: 'admin_user',           // testingmore@ — Admin sub-user of 377
  SUBUSER: 'sub_user',           // support@ — regular sub-user of 377
  CLOSED: 'closed_owner',        // sp_ashworth@ — closed account
};
const want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(ACCOUNTS);
const envFile = path.join(ROOT, '.env');
const setVar = (k, v) => {
  let t = fs.existsSync(envFile) ? fs.readFileSync(envFile, 'utf8') : '';
  const re = new RegExp(`^${k}=.*$`, 'm');
  t = re.test(t) ? t.replace(re, `${k}=${v}`) : t.replace(/\n?$/, `\n${k}=${v}\n`);
  fs.writeFileSync(envFile, t);
};
(async () => {
  for (const key of want) {
    const u = env.users[ACCOUNTS[key]];
    if (!u) { console.log(`${key}: unknown key`); continue; }
    const res = await fetch(`${API}/users/actions/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'x-client-type': 'web', 'x-client-name': 'mailbox', 'x-client-version': 'v2.0' },
      body: JSON.stringify({ username: u.email, password: u.password || env.defaults.password, rememberMe: true, brand_id: 6, recaptcha_token: null }),
    });
    let j = {}; try { j = await res.json(); } catch (e) { /* non-JSON */ }
    const tok = j && j.data && j.data.token;
    if (tok) { setVar(PFX + key, tok); const usr = j.data.user || {}; console.log(`${key} (${u.email}): HTTP ${res.status} token stored; user ${usr.user_code_num || usr.id} is_admin=${usr.is_admin} is_main_user=${usr.is_main_user} active=${usr.active} account=${usr.account && usr.account.id} status=${usr.account && usr.account.account_status}`); }
    else console.log(`${key} (${u.email}): HTTP ${res.status} no token — ${JSON.stringify(j).slice(0, 200)}`);
    await new Promise((r) => setTimeout(r, 1500));
  }
  setVar(PFX + 'INVALID', 'eyJhbGciOiJIUzI1NiJ9.invalid.qa-psm12088');
})();
