// PSM-12707: direct API call for steps the agentex 0.23.0 runner cannot send (JSON-array bodies such as
// recycle-account-items account_ids) or that need more than its 30 s timeout (unfiltered report sorts).
// Usage: node integration/psm12707_call.js <OP_ANA|OP_ROLE|OP_ABQ|CUST|none> <METHOD> <path> [jsonBody] --log <file> [--timeout 150]
//   e.g. node integration/psm12707_call.js OP_ROLE POST /operations/actions/recycle-account-items '{"account_ids":[173]}' --log "<SESSION_DIR>/logs/tc47_role.log"
// Prints one JSON line {status, ms, body (truncated)}; the log holds the request (no auth header) + full response. Tokens are never printed.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; };
const log = opt('--log');
const timeout = Number(opt('--timeout', '150')) * 1000;
const [who, method, rawPath, body] = args;
// Git Bash (MSYS) rewrites an argument like /operations/actions/x into C:/Program Files/Git/operations/actions/x — undo that.
const p = rawPath && /^[A-Za-z]:[\\/]/.test(rawPath) ? rawPath.replace(/\\/g, '/').replace(/^[A-Za-z]:\/.*?\/Git(?=\/)/i, '') : rawPath;
if (!who || !method || !p || !log) { console.log(JSON.stringify({ result: 'BLOCKED', reason: 'usage: <who> <METHOD> <path> [jsonBody] --log <file>' })); process.exit(2); }
const env = fs.readFileSync(path.join(ROOT, '.env'), 'utf8');
const tok = who === 'none' ? null : (env.match(new RegExp(`^PSM_TOKEN_${who}_12707=(.*)$`, 'm')) || [])[1];
if (who !== 'none' && !tok) { console.log(JSON.stringify({ result: 'BLOCKED', reason: `no token for ${who}: run node integration/psm12707_tokens.js` })); process.exit(2); }
// The Operator portal adds a `_=<ms>` cache-buster to every call; on 2026-11-23 beta answered 404 code 88 "Route not found"
// to POST /operations/actions/recycle-account-items WITHOUT it (09:19–09:26 UTC) and 422/200 with it, so add it like the UI does.
const url = 'https://ml-api-beta.maillabs.com/api/v2' + p + (p.includes('_=') ? '' : (p.includes('?') ? '&' : '?') + '_=' + Date.now());
// Same client headers as the Operator portal (beta answered 404 code 88 "Route not found" to the recycle POST without them on 2026-11-23).
const headers = { Accept: 'application/json', 'X-Client-Name': who === 'CUST' ? 'web-app' : 'operator', 'X-Client-Type': 'web', 'X-Client-Version': 'v2.0' };
if (tok) headers.Authorization = 'Bearer ' + tok;
if (body !== undefined) { JSON.parse(body); headers['Content-Type'] = 'application/json'; }
(async () => {
  const t0 = Date.now(); const at = new Date().toISOString();
  let out; let connectRetries = 0;
  // UND_ERR_CONNECT_TIMEOUT / ECONNREFUSED / ENOTFOUND = the request never reached the server, so a retry is safe even for POST (max 3 extra tries).
  for (;;) {
    try {
      const r = await fetch(url, { method, headers, body, signal: AbortSignal.timeout(timeout) });
      const text = await r.text();
      out = { status: r.status, ms: Date.now() - t0, at, body: text };
    } catch (e) { out = { status: null, ms: Date.now() - t0, at, error: e.cause?.code || e.name + ': ' + e.message }; }
    if (out.status === null && /CONNECT_TIMEOUT|ECONNREFUSED|ENOTFOUND|EAI_AGAIN/.test(out.error) && connectRetries < 3) { connectRetries++; continue; }
    break;
  }
  if (connectRetries) out.connectRetries = connectRetries;
  fs.mkdirSync(path.dirname(log), { recursive: true });
  fs.writeFileSync(log, `${method} ${url}\nAuth: ${who}\nSent: ${at}\n${body !== undefined ? 'Body: ' + body + '\n' : ''}\nHTTP_STATUS:${out.status}\nElapsed: ${out.ms} ms\n\n${out.body ?? 'REQUEST FAILED: ' + out.error}\n`);
  console.log(JSON.stringify({ status: out.status, ms: out.ms, at, ...(out.connectRetries ? { connectRetries: out.connectRetries } : {}), ...(out.error ? { error: out.error } : { body: out.body.slice(0, 600) }) }));
})();
