// PSM-12734 – prestage (live) evidence pack: single-address closed account + automatic closure.
// node tools/build_12734_prestage_evidence.js "<source dir with logs/png>"  → writes HTML + PDF into the story's 04_Execution/execu_2026-11-29_prestage-live-check/
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const SRC = path.resolve(process.argv[2]);
const ROOT = path.join(__dirname, '..');
const STORY = path.join(ROOT, 'releases', 'R94', 'R94 S2', fs.readdirSync(path.join(ROOT, 'releases', 'R94', 'R94 S2')).find((d) => d.startsWith('PSM-12734')));
const OUT = path.join(STORY, '04_Execution', 'execu_2026-11-29_prestage-live-check');
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(SRC)) if (/\.(log|png)$/.test(f)) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const img = (f, cap) => fs.existsSync(path.join(OUT, f)) ? `<figure><img src="data:image/png;base64,${fs.readFileSync(path.join(OUT, f)).toString('base64')}"><figcaption>${esc(cap)}</figcaption></figure>` : '';
// parse an API log into {time,label,req,body,status,resp}
const parse = (f) => {
  if (!fs.existsSync(path.join(OUT, f))) return [];
  return fs.readFileSync(path.join(OUT, f), 'utf8').split(/\n\n+/).map((b) => b.trim().split('\n')).filter((l) => /^\d{4}-/.test(l[0] || '') && l.some((x) => /^HTTP /.test(x)))
    .map((l) => { const [time, ...lab] = l[0].split('  '); const h = l.findIndex((x) => /^HTTP /.test(x)); return { time, label: lab.join(' ').trim(), req: l[1] || '', body: (l.find((x) => x.startsWith('Body:')) || '').replace('Body: ', ''), status: l[h], resp: l.slice(h + 1).join(' ') }; });
};
const table = (rows) => `<table><thead><tr><th>UTC time</th><th>Operation (bug)</th><th>Request</th><th>Response</th></tr></thead><tbody>${rows.map((r) => `<tr><td class="m">${esc(r.time.replace('T', ' ').replace('Z', ''))}</td><td>${esc(r.label)}</td><td class="m">${esc(r.req)}<br>${esc(r.body)}</td><td class="m"><b>${esc(r.status)}</b><br>${esc(r.resp)}</td></tr>`).join('')}</tbody></table>`;
const single = parse('prestage-closed-api.log');
const auto = parse('prestage-autoclosed-api.log');
const deact = parse('prestage-api.log');
const html = `<!doctype html><html><head><meta charset="utf-8"><title>PSM-12734 prestage (live) evidence</title><style>
body{font:12px/1.5 Arial,Helvetica,sans-serif;color:#1d2421;margin:24px}h1{font-size:22px;margin:0 0 4px}h2{font-size:16px;margin:22px 0 6px;border-bottom:2px solid #1f6f5c;padding-bottom:3px}h3{font-size:13px;margin:14px 0 4px}
.lede{color:#555}.box{background:#eef6f2;border:1px solid #bfe0d2;border-radius:4px;padding:8px 12px;margin:8px 0}.warn{background:#fbf3e2;border-color:#ecd7a6}
table{border-collapse:collapse;width:100%;margin:6px 0;page-break-inside:auto}th,td{border:1px solid #ccd3cf;padding:4px 6px;vertical-align:top;text-align:left}th{background:#f1f3f2}tr{page-break-inside:avoid}
.m{font-family:Consolas,monospace;font-size:10.5px;word-break:break-all}figure{margin:8px 0;page-break-inside:avoid}img{max-width:100%;border:1px solid #ccc}figcaption{font-size:10.5px;color:#555}ol,ul{margin:4px 0 4px 18px;padding:0}
</style></head><body>
<h1>PSM-12734 – Are the API bugs live? Prestage evidence</h1>
<div class="lede">Environment: <b>prestage</b> (current live code) – Mailbox https://app-prestage.postscanmail.com · API https://ml-api-prestage.maillabs.com/api/v2 · Manager https://manager-prestage.postscanmail.com · DB psm_obsecured_db · Date: 2026-11-29 (UTC) · Tester: QA</div>
<div class="box"><b>Conclusion:</b> On prestage the server refuses <b>every</b> operation on mail items of a closed account with <b>HTTP 403, code 15 "Unauthorized access"</b> – for a Manager-closed single-address account and for an account closed automatically by the renewal job. Nothing is created (no scan, pickup, return, consolidation, shred, shipment or discard). The beta (R94) answers – Pickup/Discard accepted (PSM-12810, PSM-12814), Ship 500 (PSM-12819), "subscription is suspended" 400 (PSM-12815–PSM-12818) – do not occur on live. <b>The API bugs are not live bugs</b> (they are regressions introduced with R94).</div>

<h2>Bugs covered</h2>
<table><thead><tr><th>Jira</th><th>Operation</th><th>Beta (R94)</th><th>Prestage (live)</th></tr></thead><tbody>
<tr><td>PSM-12815</td><td>Open &amp; Scan</td><td>400 code 9426 "subscription is suspended"</td><td>403 code 15</td></tr>
<tr><td>PSM-12810</td><td>Pickup</td><td>200 – Pickup Pending created</td><td>403 code 15</td></tr>
<tr><td>PSM-12816</td><td>Return to Sender</td><td>400 code 9426</td><td>403 code 15</td></tr>
<tr><td>PSM-12817</td><td>Consolidate</td><td>400 code 9426</td><td>403 code 15</td></tr>
<tr><td>PSM-12818</td><td>Shred</td><td>400 code 9426</td><td>403 code 15</td></tr>
<tr><td>PSM-12819</td><td>Forward (ship)</td><td>500 "Unknown error"</td><td>403 code 15</td></tr>
<tr><td>PSM-12814</td><td>Discard</td><td>200 – Discard created</td><td>403 code 15</td></tr></tbody></table>

<h2>Case 1 – Single-address account closed from the Manager</h2>
<h3>Setup (step by step)</h3>
<ol>
<li>Registered <b>qa.psm12734.pre2@softxpertdev.com</b> on prestage (account <b>608778</b>, user 586417) – one address: Anaheim, CA 92801 (store 6, subscription 271998, mailbox 34636), Starter monthly.</li>
<li>Manager → Customers → 608778 → <b>Close Account</b> → dialog "All mail items for this customer will be recycled …" → Close Account.<br><span class="m">2026-11-29 15:15:32 POST /accounts/608778/account-store-subscriptions/actions/close {"account_store_subscription_ids":[271998]} → 200 {"success":true,"mailbox_numbers":["34636"]}</span></li>
<li>DB after the close: account 608778 account_status 0, closed_at 2026-11-29 15:15:30; subscription 271998 status 0.</li>
<li>The tester assigned 6 items to the closed account at 15:26:57 UTC: 873911–873916 (item ids 6426723–6426728), status 60 "Assign Complete", no pending request.</li>
<li>Customer login after the close: <span class="m">POST /users/actions/auth → 404 {"code":5,"msg":"User not found","uuid":"c153cae0-ec07-11f1-bdcd-df82083865c3"}</span></li>
<li>Manager → customer → Remote Login: the Mailbox tab lands on /login, but the Manager call <span class="m">POST /users/586417/actions/generate-token → 200</span> issues a customer token; the API calls below use that token.</li>
</ol>
${img('single-close-1.png', 'Manager – Close Account confirmation for the single-address account (prestage)')}
${img('remote-608778.png', 'Remote Login into the closed account lands on the Mailbox login page')}
<h3>API calls on the items of the closed account</h3>
${table(single)}
<h3>Control: the same kind of token works on an active account</h3>
<table><thead><tr><th>Token</th><th>Request</th><th>Response</th></tr></thead><tbody>
<tr><td>Manager remote token – ACTIVE account 608777</td><td class="m">PATCH /items/actions/mark {"ids":[6426444]} then /unmark</td><td class="m"><b>200</b> {"successfullItemsCount":1} / <b>200</b></td></tr>
<tr><td>Manager remote token – CLOSED account 608778</td><td class="m">PATCH /items/actions/mark {"ids":[6426724]} then /unmark</td><td class="m"><b>403</b> code 15 "Unauthorized access" (uuid bbb4b630-ec0a-11f1-a64d-6f7a21e12e22 / bbf00360-ec0a-11f1-a265-3368e895ebc4)</td></tr></tbody></table>
<div class="box">→ the 403 is caused by the account being closed, not by the token type.</div>

<h2>Case 2 – Automatic closure (renewal with a payment method that cannot pay)</h2>
<h3>Setup (step by step)</h3>
<ol>
<li>Registered <b>qa.psm12734.pre3@softxpertdev.com</b> (account <b>608779</b>, user 586418): Anaheim, CA – Starter <b>monthly</b> (subscription 271999, mailbox 36990, plan 9371); added Albuquerque, NM – Starter <b>annual</b> $100.00 billed annually (subscription 272000, mailbox 833, plan 15341).</li>
<li>DB: made the only payment method unusable – <span class="m">UPDATE psm_obsecured_db.account_payment_profile SET active=0 WHERE id=255753 AND account_id=608779</span> (was 1).</li>
<li>Assigned 6 items to Anaheim while active (16:12 UTC): 4111188015, 4111188016, 4111188017, 4111188018, 4111188021, 4111188022 (item ids 6426439–6426442, 6426445, 6426446).</li>
<li>Developer Dashboard → Commands → <b>Renew Subscriptions</b>, accountId <b>608779 only</b>, with dates 2026-12-30, 2027-01-05, 2027-01-15, 2027-01-31, 2027-02-28, 2027-03-31, 2027-05-06, 2027-05-20, 2027-05-25 (each → HTTP 302 done).</li>
<li>Every renewal failed to charge: after the first run the account and both subscriptions became <b>Suspended</b> (status 2, account_status_log 3327138–3327140); monthly_failure_count rose to 6; next_renewal_date of the monthly plan moved to 2027-06-29.</li>
<li>To reach the plan's suspension period without waiting, the 3 suspension log rows of this account were moved back 30 days (account_status_log 3327138–3327140, created_at 2026-11-29 16:22:14 → 2026-10-30 16:22:14).</li>
<li><b>Automatic closure</b> by the system at <b>2026-11-29 17:00:13 UTC</b>: account_status 0, closed_at 2026-11-29 17:00:13; subscriptions 271999 and 272000 status 0, deactivated_at 2026-11-29 17:00:13; account_status_log 3327141 action 34 {"deactivation_date":"2026-11-29T17:00:13.000000Z"}.</li>
<li>The 6 items kept status 60 "Assign Complete" – <b>no Discard and no request</b> was created by the automatic closure.</li>
<li>Customer login after the closure: <span class="m">POST /users/actions/auth → {"code":2,"msg":"Account closed","uuid":"9a096020-ec16-11f1-b611-afff57d113dc"}</span> (17:02:04 UTC).</li>
<li>Manager → Remote Login → <span class="m">POST /users/586418/actions/generate-token → 200</span>; the calls below use that token.</li>
</ol>
${img('remote-608779.png', 'Remote Login into the automatically closed account lands on the Mailbox login page')}
<h3>API calls on the items of the automatically closed account</h3>
${table(auto)}

<h2>Appendix – address deactivated by the customer (account stays active)</h2>
<div class="box warn">qa.psm12734.pre@softxpertdev.com (account 608777): the customer deactivated Anaheim at 12:53:16 UTC → both existing items got an automatic Discard (status 9, in Trash); assigning a new item to the deactivated address is refused (<span class="m">complete-assign → 403 code 15 "Unauthorized access", uuid e35a7fe0-ebf3-11f1-8105-c7160a2e5afc</span>). With the store's 1583 requirement on, the item calls answer 403 code 123 "Consent form is required" (known issue K1, also live).</div>
${table(deact)}
${img('close-377-confirm2.png', 'Manager – closing one subscription on live warns "All mail items for this customer from store 6 will be recycled" (cancelled, not confirmed)')}
<p class="lede">Raw request/response logs are attached next to this PDF in the execution folder: prestage-closed-api.log, prestage-autoclosed-api.log, prestage-autoclosed-remote.log, prestage-api.log, prestage-suspended-api.log.</p>
</body></html>`;
const H = path.join(OUT, 'PSM-12734_prestage-live-evidence.html'); fs.writeFileSync(H, html);
(async () => { const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage(); await p.setContent(html, { waitUntil: 'load' });
  const P = path.join(OUT, 'PSM-12734_prestage-live-evidence.pdf'); await p.pdf({ path: P, format: 'A4', printBackground: true, margin: { top: '12mm', bottom: '12mm', left: '10mm', right: '10mm' } }); await b.close();
  console.log('PDF', P, (fs.statSync(P).size / 1024).toFixed(0) + ' KB', '| rows: single', single.length, 'auto', auto.length, 'deact', deact.length); })();
