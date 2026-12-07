// Operator / customer API helper for beta (never prints tokens). Tokens cached in $TEMP/psm_tok_<email>.
// node tools/psm_op.js <operatorEmail> <METHOD> <path> [jsonBody]      (operator token)
// node tools/psm_op.js user:<customerEmail> <METHOD> <path> [jsonBody]  (customer token)
const fs = require('fs'); const path = require('path');
const B = process.env.PSM_API || 'https://ml-api-beta.maillabs.com/api/v2';
const [who, method, p, body] = process.argv.slice(2);
const cache = path.join(process.env.TEMP || '.', 'psm_tok_' + (process.env.PSM_API ? B.replace(/[^a-z0-9]/gi, '').slice(8, 30) + '_' : '') + who.replace(/[^a-z0-9.]/gi, '_'));
async function login() {
  const isUser = who.startsWith('user:'); const id = who.replace(/^user:/, '');
  const r = await fetch(B + (isUser ? '/users/actions/auth' : '/operators/actions/auth'), { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(isUser ? { username: id, password: '12345678', rememberMe: true, brand_id: Number(process.env.BRAND || 6), recaptcha_token: null } : { email: id, password: '12345678', rememberMe: true }) });
  const j = await r.json(); const t = typeof j.data === 'string' ? j.data : j.data?.token; if (!t) throw new Error('login failed ' + r.status + ' ' + JSON.stringify(j).slice(0, 200));
  fs.writeFileSync(cache, t); return t;
}
(async () => {
  let t = fs.existsSync(cache) ? fs.readFileSync(cache, 'utf8') : await login();
  const call = (tok) => fetch(B + p, { method, headers: { Authorization: 'Bearer ' + tok, Accept: 'application/json', 'Content-Type': 'application/json' }, body: body || undefined });
  let r = await call(t); if (r.status === 401) { t = await login(); r = await call(t); }
  const txt = await r.text(); console.log(r.status, txt.slice(0, Number(process.env.MAX || 3000)));
})().catch((e) => console.log('ERR', e.message));
