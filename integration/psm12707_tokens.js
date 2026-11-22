// PSM-12707: logs in the run's identities on beta and stores bearer tokens in .env as PSM_TOKEN_<KEY>_12707.
// Tokens and passwords are never printed. Usage: node integration/psm12707_tokens.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const env = JSON.parse(fs.readFileSync(path.join(ROOT, 'environments', 'beta.json'), 'utf8'));
const API = 'https://ml-api-beta.maillabs.com/api/v2';
const PW = env.defaults.password;
const envFile = path.join(ROOT, '.env');
const setVar = (k, v) => {
  let t = fs.existsSync(envFile) ? fs.readFileSync(envFile, 'utf8') : '';
  const re = new RegExp(`^${k}=.*$`, 'm');
  t = re.test(t) ? t.replace(re, `${k}=${v}`) : t.replace(/\n?$/, `\n${k}=${v}\n`);
  fs.writeFileSync(envFile, t);
};
const post = async (p, b) => { const r = await fetch(API + p, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(b) }); let j = {}; try { j = await r.json(); } catch {} return { s: r.status, j }; };
(async () => {
  const ops = { OP_ANA: env.users.operator_admin.email, OP_ROLE: env.users.operator_role.email, OP_ABQ: env.users.operator_albuquerque.email };
  for (const [k, email] of Object.entries(ops)) {
    const r = await post('/operators/actions/auth', { email, password: PW, rememberMe: false });
    if (typeof r.j.data === 'string') { setVar(`PSM_TOKEN_${k}_12707`, r.j.data); console.log(`${k}: HTTP ${r.s} token stored`); } else console.log(`${k}: HTTP ${r.s} no token`);
  }
  const cust = { CUST: env.users.mailbox_user.email };
  for (const [k, username] of Object.entries(cust)) {
    const r = await post('/users/actions/auth', { username, password: PW, rememberMe: false, brand_id: 6, recaptcha_token: null });
    if (r.j.data?.token) { setVar(`PSM_TOKEN_${k}_12707`, r.j.data.token); console.log(`${k}: HTTP ${r.s} token stored`); } else console.log(`${k}: HTTP ${r.s} no token`);
  }
})();
