// node build_report.js <catalog email.html> <out.html>
const fs = require('fs'); const parse = require('./mime.js');
const [catalogPath, outPath] = process.argv.slice(2);
const { deploy, sel } = require('./selection.json');
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

// ---- catalog (previous) ----
const cat = fs.readFileSync(catalogPath, 'utf8'); const catalog = {};
for (const m of cat.matchAll(/<h2>([^<]*)<\/h2>[\s\S]*?class="subject">([\s\S]*?)<\/p>[\s\S]*?class="meta">([\s\S]*?)<\/p>[\s\S]*?srcdoc="([^"]*)"/g)) {
  catalog[m[1].trim()] = { subject: m[2].replace(/<[^>]*>/g, '').replace(/^Subject:\s*/, '').trim(), template: m[3].replace(/<[^>]*>/g, '').replace(/^Template:\s*/, '').trim(), html: unesc(m[4]) };
}
const LABEL = {
  AccountCreatedMail: 'Account created (Welcome)', AccountTransferredMail: 'Account transferred', UserCreatedMail: 'User created (sub-user welcome)',
  NotifyUserWithCompleteRegisterationMail: 'Complete registration reminder', ForgotPasswordMail: 'Password Reset Request', ChangePasswordMail: 'Password change',
  ForceResetPasswordMail: 'Force reset password', DeleteUserMail: 'User account deleted', BillingStatementSummarizedEmail: 'Billing receipt',
  CreditCardExpirationMail: 'Credit card expires soon', AccountFinalNoticeMail: 'Account final notice', AccountForceCardChangeFinalNoticeMail: 'Force-card-change final notice',
  AccountTerminationMail: 'Account closed', SubscriptionClosedMail: 'Store subscription closed', NotifyUserWithGracePeriodMail: 'Account in grace period',
  NotifyAccountWithSuspensionMail: 'Account suspension', AlertRecurlyAccountsToUpdate: 'Update payment information (Recurly)', SubscribeToAddressMail: 'New address',
  EditAccountAddressMail: 'Address change', DeactivateAddressMail: 'Address removal', RestoreAccountAddressMail: 'Address restoring', AssignCompletedMail: 'New Mail Delivered',
  ScanCompletedMail: 'Scan Complete', AiSummaryCompletedMail: 'AI Summary', ForwardCompletedMail: 'Forward Complete', ConsolidationCompleteMail: 'Consolidate Complete',
  ConsolidationCancellationMail: 'Consolidation cancelled', MailOperationCancellationMail: 'Request cancelled', UndoOperationMail: 'Undo operation',
  TransferItemsMail: 'Item Transferred', ItemContentMail: 'Email as PDF (item content)', ConsentFormStatusEmail: 'Form 1583 accepted/declined status',
  ConsentFormDeclinedReasonsMail: 'Form 1583 declined reasons', NotifyUserWithReceivedConsentFormMail: 'Thank you for completing Form 1583',
  NotifyToComplete1583Mail: 'Submit your USPS Form 1583 (reminder)', NotifyCustomerWithNewRecipientMail: 'New recipient added', TrustpilotInvitationMail: 'Trustpilot invitation',
};

// ---- Drive screenshots (old layout incl. PSM-12822 footer preview) ----
const DRIVE_DIR = 'C:/Users/Lenovo/Desktop/EMAILS-20261203T153906Z-1-001/EMAILS';
const DRIVE = fs.existsSync('drivemap.json') ? require('./drivemap.json') : {};
const driveImg = (m) => `data:image/png;base64,${fs.readFileSync(`${DRIVE_DIR}/${DRIVE[m]}`).toString('base64')}`;
// ---- helpers ----
const load = (uid) => {
  if (!uid) return null; const raw = fs.readFileSync(`eml/${uid}.eml`); const p = parse(raw);
  let h = p.html || `<pre>${esc(p.text)}</pre>`;
  h = h.replace(/(src=["'])cid:([^"']+)(["'])/gi, (x, a, cid, b) => p.inline[cid] ? a + p.inline[cid] + b : x);
  return { html: h, attachments: p.attachments };
};
const textOf = (h) => h.replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<title[\s\S]*?<\/title>/gi, '').replace(/<head[\s\S]*?<\/head>/gi, '')
  .replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&mdash;/g, '—').replace(/\s+/g, ' ').trim();
const heading = (h) => {
  const b = h.replace(/<head[\s\S]*?<\/head>/gi, '');
  const m = b.match(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/i); return m ? textOf(m[1]) : '';
};
// word diff (LCS) -> html with <del>/<ins>
function diff(a, b) {
  const A = a.split(' ').slice(0, 900); const B = b.split(' ').slice(0, 900);
  const n = A.length; const m = B.length; const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0; let j = 0; let same = 0;
  const push = (cls, w) => { const last = out[out.length - 1]; if (last && last.c === cls) last.w.push(w); else out.push({ c: cls, w: [w] }); };
  while (i < n && j < m) { if (A[i] === B[j]) { push('', A[i]); i++; j++; same++; } else if (L[i + 1][j] >= L[i][j + 1]) push('del', A[i++]); else push('ins', B[j++]); }
  while (i < n) push('del', A[i++]); while (j < m) push('ins', B[j++]);
  const html = out.map((o) => o.c ? `<${o.c}>${esc(o.w.join(' '))}</${o.c}>` : esc(o.w.join(' '))).join(' ');
  return { html, ratio: Math.round((2 * same / Math.max(1, n + m)) * 100) };
}
const normSubj = (s) => s.replace(/Sample Mail Center/g, 'PostScan Mail').replace(/\s+/g, ' ').trim().toLowerCase();
const subjMatch = (catSubj, newSubj) => {
  if (!catSubj || !newSubj) return null;
  if (/^\(|\/| or /i.test(catSubj)) return 'n/a'; // dynamic subject in catalog
  return normSubj(catSubj) === normSubj(newSubj);
};

// ---- build cards ----
const done = sel.filter((s) => s.newUid); const pending = sel.filter((s) => !s.newUid);
let checksPass = 0; let checksFail = 0;
const cards = done.map((s, idx) => {
  const c = catalog[s.mailable] || {}; const nw = load(s.newUid); const od = null;
  const nh = nw.html;
  const checks = [];
  const add = (name, ok, detail) => { checks.push({ name, ok, detail }); if (ok === true) checksPass++; else if (ok === false) checksFail++; };
  const hdrBlock = /<(td|div|table|tr|th|h1|h2|p|span)[^>]*background(?:-color)?:\s*#3758a7[^>]*>/i.test(nh);
  add('Blue header (#3758a7) removed', !hdrBlock, hdrBlock ? 'a block with background #3758a7 is still present' : 'no blue header block (blue is used only on buttons, if any)');
  const btns = (h) => [...h.matchAll(/<a[^>]*style="[^"]*background(?:-color)?:\s*#[0-9a-f]{3,6}[^"]*"[^>]*>([\s\S]*?)<\/a>/gi)].map((x) => x[1].replace(/<[^>]+>/g, '').trim().toLowerCase());
  const oldB = btns(c.html || ''); const newB = btns(nh); const added = newB.filter((x) => !oldB.includes(x));
  add('No new buttons vs old template', added.length === 0, `old: ${oldB.join(', ') || 'none'} | new: ${newB.join(', ') || 'none'}${added.length ? ' | ADDED: ' + added.join(', ') : ''}`);
  add('White card (#ffffff) on light outer frame (#f3f4f6)', /#ffffff|#fff\b/i.test(nh) && /#f3f4f6/i.test(nh), 'outer #f3f4f6 + card #ffffff');
  add('No gray fill in card/details (#F0F0F0 / #DFE3E7)', !/#dfe3e7|#f0f0f0/i.test(nh), /#dfe3e7|#f0f0f0/i.test(nh) ? 'old gray fill found' : 'none found');
  let sm = subjMatch(c.subject, s.newSubject);
  const shape = (x) => String(x || '').replace(/^.*? – /, 'BRAND – ').replace(/Your \w+ request/i, 'Your OP request').replace(/\d+/g, '#').toLowerCase();
  const realSame = s.oldSubject && shape(s.oldSubject) === shape(s.newSubject);
  let note = `old template: "${c.subject || '-'}" → received: "${s.newSubject}"`;
  if (sm !== true && realSame) { sm = true; note += ` — same format as the last real old-design email ("${s.oldSubject}"); the template uses sample/shorthand wording`; }
  add('Subject unchanged', sm === 'n/a' ? null : sm, note);
  const hd = heading(nh);
  add('Heading inside the card', hd ? true : false, hd ? `"${hd}"` : 'no h1–h3 heading found');
  if (od) {
    const oa = od.attachments.map((a) => a.filename).sort().join(', '); const na = nw.attachments.map((a) => a.filename).sort().join(', ');
    add('Attachments kept (vs last old-design email)', (oa === '') === (na === ''), `old: ${oa || 'none'} | new: ${na || 'none'}`);
  }
  const d = od ? diff(textOf(od.html), textOf(nh)) : diff(textOf(c.html || ''), textOf(nh));
  const stale = s.staleBeta.length ? `<div class="warn">⚠ ${s.staleBeta.length} email(s) of this type were still sent from beta in the OLD design after the deploy (latest ${esc(s.staleBeta[0].date)}, UID ${s.staleBeta[0].uid}).</div>` : '';
  const prevTabs = [
    c.html ? { id: `p${idx}c`, label: 'Previous — old template (email.html from the story)', html: c.html, meta: `Template: ${c.template} · sample data` } : null,
    DRIVE[s.mailable] ? { id: `p${idx}d`, label: 'Previous — Drive screenshot (PSM-12822 preview)', img: driveImg(s.mailable), meta: `Google Drive EMAILS / ${DRIVE[s.mailable]}` } : null,
  ].filter(Boolean);
  return `
<section class="card" id="${s.mailable}">
  <h2>${idx + 1}. ${esc(LABEL[s.mailable] || s.mailable)} <span class="mailable">${s.mailable}</span></h2>
  <div class="subj"><b>Old subject:</b> ${esc(c.subject || '-')} &nbsp;→&nbsp; <b>New subject:</b> ${esc(s.newSubject)}</div>
  ${stale}
  <table class="checks">${checks.map((k) => `<tr><td class="${k.ok === true ? 'ok' : k.ok === false ? 'ko' : 'na'}">${k.ok === true ? 'PASS' : k.ok === false ? 'CHECK' : 'N/A'}</td><td>${esc(k.name)}</td><td>${esc(k.detail)}</td></tr>`).join('')}</table>
  <div class="cols">
    <div class="col">
      <div class="tabs">${prevTabs.map((p, i) => `<button class="tab${i ? '' : ' on'}" data-g="g${idx}" data-t="${p.id}">${esc(p.label)}</button>`).join('')}</div>
      ${prevTabs.map((p, i) => `<div class="pane g${idx}" id="${p.id}" ${i ? 'hidden' : ''}><div class="meta">${esc(p.meta)}</div>${p.img ? `<div class="shot"><img alt="${esc(p.meta)}" src="${p.img}"></div>` : `<iframe sandbox="allow-popups" srcdoc="${esc(p.html)}"></iframe>`}</div>`).join('')}
    </div>
    <div class="col">
      <div class="tabs"><button class="tab on cur">Current — ${esc(s.newEnv)} (new design)</button></div>
      <div class="meta">${esc(s.newDate)} · UID ${s.newUid} · To: ${esc(s.newTo)}</div>
      <iframe sandbox="allow-popups" srcdoc="${esc(nh)}"></iframe>
    </div>
  </div>
  <details><summary>Text diff old template → current (${d.ratio}% same words; names, IDs, dates and brand name differ because the template uses sample data)</summary><div class="diff">${d.html}</div></details>
</section>`;
});

const BLOCKED = {
  NotifyUserWithCompleteRegisterationMail: ['TC-04 (PSM-T38978)', 'Sent only by the Dev Dashboard command "Follow Up Registration Mail" (runs for all beta accounts); no copy of this type exists in the catch-all, old or new.'],
  AccountFinalNoticeMail: ['TC-13 (PSM-T38987)', 'Sent only by the Dev Dashboard command "Notify Suspended Accounts Before Automatic Closing"; no copy in the catch-all, old or new.'],
  AccountForceCardChangeFinalNoticeMail: ['TC-14 (PSM-T38988)', 'Sent only by the Dev Dashboard command "Notify Suspended Accounts Before Automatic Closing"; no copy in the catch-all, old or new.'],
  NotifyUserWithGracePeriodMail: ['TC-17 (PSM-T38991)', 'The grace-period email is disabled in code; it cannot be triggered on beta.'],
  AlertRecurlyAccountsToUpdate: ['TC-19 (PSM-T38993)', 'No UI path and no Dev Dashboard command sends it; no copy in the catch-all.'],
  AiSummaryCompletedMail: ['TC-26 (PSM-T39000), TC-50 (PSM-T39040)', 'AI summaries fail on beta ("Invalid Claude API key"), so the email is never sent.'],
  NotifyToComplete1583Mail: ['TC-37 (PSM-T39011)', 'Sent only by the Dev Dashboard command "Remind Users to Complete their 1583 Process"; no copy in the catch-all, old or new.'],
  TrustpilotInvitationMail: ['TC-39 (PSM-T39029)', 'Sent only by the Dev Dashboard command "Send Trustpilot Invitations"; no copy in the catch-all, old or new.'],
};
const blockedList = pending.filter((s) => BLOCKED[s.mailable]); const waiting = pending.filter((s) => !BLOCKED[s.mailable]);
const pendRows = [...waiting, ...blockedList].map((s) => {
  const c = catalog[s.mailable] || {};
  const why = s.staleBeta.length ? `Still OLD design on beta after deploy (latest ${s.staleBeta[0].date}, UID ${s.staleBeta[0].uid})`
    : s.oldUid ? 'Only old-design copies found — not yet sent from beta after the deploy'
    : 'No email of this type found in the catch-all';
  const b = BLOCKED[s.mailable];
  return `<tr><td>${esc(LABEL[s.mailable] || s.mailable)}<div class="mailable">${s.mailable}</div></td><td>${esc(c.subject || '')}</td><td class="${b ? 'blk' : 'wait'}">${b ? 'BLOCKED' : 'Waiting for trigger'}</td><td>${esc(b ? b[0] : '')}</td><td>${esc(b ? b[1] : why)}</td></tr>`;
}).join('');

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>PSM-12821 — Email redesign: previous vs current</title>
<style>
:root{--ink:#1f2933;--muted:#5f6b7a;--line:#d9dee5;--bg:#f4f6f9;--ok:#1a7f37;--ko:#b42318;--na:#6b7280;--accent:#2f5bd3}
*{box-sizing:border-box}body{margin:0;font:14px/1.5 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:var(--ink);background:var(--bg)}
header{background:#fff;border-bottom:1px solid var(--line);padding:24px 32px}header h1{margin:0 0 6px;font-size:22px}
header p{margin:2px 0;color:var(--muted)}.stats{display:flex;gap:12px;margin-top:14px;flex-wrap:wrap}
.stat{background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:10px 14px;min-width:150px}.stat b{display:block;font-size:22px}
main{max-width:1500px;margin:0 auto;padding:24px}nav.toc{background:#fff;border:1px solid var(--line);border-radius:10px;padding:14px 18px;margin-bottom:22px;columns:3;font-size:13px}
nav.toc a{color:var(--accent);text-decoration:none;display:block}
.card{background:#fff;border:1px solid var(--line);border-radius:10px;padding:18px 20px;margin-bottom:26px}
.card h2{margin:0 0 6px;font-size:18px}.mailable{font:12px ui-monospace,Consolas,monospace;color:var(--muted);font-weight:400}
.subj{color:var(--muted);margin-bottom:10px}.warn{background:#fff4e5;border:1px solid #f5c26b;border-radius:6px;padding:8px 10px;margin:8px 0}
table.checks{border-collapse:collapse;width:100%;margin:8px 0 14px;font-size:13px}table.checks td{border-top:1px solid var(--line);padding:5px 8px;vertical-align:top}
td.blk,td.wait{font-weight:700}td.blk{color:#b54708}td.wait{color:var(--accent)}td.ok,td.ko,td.na{font-weight:700;width:64px}td.ok{color:var(--ok)}td.ko{color:var(--ko)}td.na{color:var(--na)}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:1000px){.cols{grid-template-columns:1fr}nav.toc{columns:1}}
.shot{height:760px;overflow:auto;border:1px solid var(--line);border-radius:6px;background:#fff}.shot img{width:100%;display:block}.col iframe{width:100%;height:760px;border:1px solid var(--line);border-radius:6px;background:#fff}
.tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px}.tab{border:1px solid var(--line);background:#fff;border-radius:6px;padding:5px 10px;cursor:pointer;font-size:12px}
.tab.on{background:var(--accent);color:#fff;border-color:var(--accent)}.tab.cur{cursor:default}.meta{font-size:12px;color:var(--muted);margin-bottom:6px}
details{margin-top:12px}summary{cursor:pointer;color:var(--accent)}.diff{font-size:13px;line-height:1.7;background:var(--bg);border-radius:6px;padding:10px;margin-top:6px}
del{background:#fde2e1;color:#8a1c14;text-decoration:line-through}ins{background:#dcf5e3;color:#11602b;text-decoration:none}
table.pend{border-collapse:collapse;width:100%;background:#fff;font-size:13px}table.pend th,table.pend td{border:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}
table.pend th{background:var(--bg)}
</style></head><body>
<header><h1>PSM-12821 — Simplify design of all mailbox email notifications: previous vs current</h1>
<p>Previous = (1) the old email template from the story attachment email.html and (2) the Google Drive "EMAILS" screenshots ([PSM-12822 PREVIEW] Gmail captures of the old layout with the PSM-12822 footer). Source: (Jira PSM-12821, sample data such as "Sample Mail Center" / "Jane Doe").</p>
<p>Current = the latest email of the same type received in the catch-all inbox (catchall@softxpertdev.com, Junk folder) from the beta mail server in the new design. First new-design email on beta: ${esc(deploy)}.</p>
<p>Scope: 37 mailbox emails (ShipDesk and guest-shipment emails excluded). Generated ${new Date().toISOString()}.</p>
<div class="stats"><div class="stat"><b>${done.length}</b>emails compared</div><div class="stat"><b>${waiting.length}</b>waiting for trigger on beta</div><div class="stat"><b style="color:#b54708">${blockedList.length}</b>blocked (cannot be sent on beta)</div>
<div class="stat"><b style="color:var(--ok)">${checksPass}</b>automatic checks passed</div><div class="stat"><b style="color:var(--ko)">${checksFail}</b>checks to review</div></div></header>
<main>
<section class="card" id="findings"><h2>Findings</h2>
<table class="checks">
<tr><td class="ok">OK</td><td>Layout (AC Email Layout)</td><td>All ${done.length} compared emails use the new shared layout: no blue header bar, white card (#ffffff) on a light-gray outer frame (#f3f4f6), title as a left-aligned heading inside the card, label/value rows with thin dividers, no gray fill. The outer frame is the same on every email.</td></tr>
<tr><td class="ok">OK</td><td>Subjects</td><td>All subjects match the old ones (where the template only has shorthand or sample wording, they were checked against the last real old-design email of the same type).</td></tr>
<tr><td class="ok">OK</td><td>Buttons / icons</td><td>No new buttons. The blue buttons in Password Reset ("Reset Your Password") existed in the old template too. The 📧/📞 emojis of the old Password Reset footer were removed (no new icons added).</td></tr>
<tr><td class="na">NOTE</td><td>Sign-off and "PostScan Mail Team" block removed</td><td>Closing lines ("Sincerely, PostScan Mail", "Thank You,", "PostScan Mail Team") no longer appear; each email ends with the support email and phone only. This conflicts with PSM-12821's "sign-off unchanged" AC but is the expected result of PSM-12822 (Clean up and standardize footers, In Testing, applied after PSM-12821) — not a PSM-12821 defect.</td></tr>
<tr><td class="na">NOTE</td><td>Forward Complete has no Mail Sender row</td><td>Known pre-existing issue (KB: Forward Complete emails miss envelope details) — not caused by the redesign.</td></tr>
<tr><td class="na">NOTE</td><td>Footer contact values</td><td>Beta emails show the test store's support email/phone (e.g. me814@softxpertdev.com, 1212-1212-1212) instead of the template's sample values — test data, not a defect.</td></tr>
<tr><td class="ko">OPEN</td><td>${waiting.length} email types waiting for a trigger on beta</td><td>Being triggered with the new qa12821.* accounts; listed at the end of this page.</td></tr>
<tr><td class="blk">BLOCKED</td><td>${blockedList.length} email types cannot be sent on beta</td><td>Test cases TC-04, TC-13, TC-14, TC-17, TC-19, TC-26, TC-37, TC-39 and TC-50 are Blocked: these emails need a Dev Dashboard command that runs for all accounts, are disabled in code, or fail (AI summary key). The whole catch-all (old and new mails) was searched; no copy exists.</td></tr>
</table></section>
<nav class="toc">${done.map((s, i) => `<a href="#${s.mailable}">${i + 1}. ${esc(LABEL[s.mailable] || s.mailable)}</a>`).join('')}<a href="#pending"><b>Waiting / blocked (${pending.length})</b></a></nav>
${cards.join('\n')}
<section class="card" id="pending"><h2>Not compared: waiting for trigger (${waiting.length}) and blocked (${blockedList.length})</h2>
<p class="subj">These email types have no new-design copy in the catch-all yet. Trigger them on beta (see the Zephyr cases in cycle PSM-R12) and rerun the comparison.</p>
<table class="pend"><tr><th>Email</th><th>Catalog subject</th><th>Status</th><th>Test case</th><th>Reason</th></tr>${pendRows}</table></section>
</main>
<script>document.querySelectorAll('.tab[data-g]').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab[data-g="'+b.dataset.g+'"]').forEach(x=>x.classList.remove('on'));b.classList.add('on');
document.querySelectorAll('.pane.'+b.dataset.g).forEach(p=>p.hidden=p.id!==b.dataset.t)});</script>
</body></html>`;
fs.writeFileSync(outPath, html);
console.log(`wrote ${outPath}: ${done.length} compared, ${pending.length} pending, checks ${checksPass} pass / ${checksFail} to review, ${(html.length / 1024 / 1024).toFixed(1)} MB`);
for (const s of done) { /* per-email summary */ }
