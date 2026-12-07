// node select.js -> selection.json : per mailable the chosen NEW email (beta first) and a real OLD email for reference
const fs = require('fs'); const parse = require('./mime.js');
const m = require('./matches.json');
const SRV = { '98-93-164-254': 'beta', '54-87-185-135': 'prestage', '3-85-162-214': 'gamma', 'ml-api-test': 'test',
  '54-236-48-181': 'alpha', '54-86-154-81': 'stage', '54-174-145-152': 'dev', 'ml-api.maillabs': 'demo' };
const textOf = (h) => h.replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<title[\s\S]*?<\/title>/gi, '').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/\s+/g, ' ').trim();
const welcomeKind = (t) => /transferred your account/i.test(t) ? 'AccountTransferredMail'
  : /has added you as a user/i.test(t) ? 'UserCreatedMail'
  : /start where you left off|Complete Sign Up/i.test(t) ? 'NotifyUserWithCompleteRegisterationMail'
  : /invited to access/i.test(t) ? 'AccessInvite' : null;
const cache = {};
const info = (uid) => {
  if (cache[uid]) return cache[uid];
  const f = `eml/${uid}.eml`; if (!fs.existsSync(f)) return null;
  const raw = fs.readFileSync(f); const p = parse(raw); const h = p.html || '';
  const head = raw.toString('latin1').split(/\r?\n\r?\n/)[0];
  const rcv = (head.match(/Received: from \[127\.0\.0\.1\] \(([^)\s]+)/) || [])[1] || '';
  const hit = Object.entries(SRV).find(([k]) => rcv.includes(k));
  const env = hit ? hit[1] : (rcv ? 'local-dev' : 'unknown');
  const t = textOf(h);
  const neu = !/<(td|div|table|tr|th|h1|h2|p|span)[^>]*background(?:-color)?:\s*#3758a7[^>]*>/i.test(h) && /#f3f4f6/i.test(h);
  return (cache[uid] = { env, sender: rcv, design: neu ? 'new' : 'old', text: t, len: h.length, attachments: p.attachments, kind: welcomeKind(t) });
};
const t = (d) => { const x = Date.parse(d); return isNaN(x) ? 0 : x; };
const allBetaNew = [];
for (const x of m) for (const l of x.latest) { const i = info(l.uid); if (i && i.env === 'beta' && i.design === 'new') allBetaNew.push(t(l.date)); }
const DEPLOY = Math.min(...allBetaNew);
console.log('first new-design email on beta:', new Date(DEPLOY).toISOString());
const sel = [];
for (const x of m) {
  let rows = x.latest.map((l) => ({ ...l, ...(info(l.uid) || {}) })).filter((r) => r.env);
  if (['AccountTransferredMail', 'UserCreatedMail', 'NotifyUserWithCompleteRegisterationMail'].includes(x.mailable)) rows = rows.filter((r) => r.kind === x.mailable);
  if (x.mailable === 'NotifyUserWithReceivedConsentFormMail') rows = rows.filter((r) => !/has submitted their USPS/i.test(r.text));
  rows.sort((a, b) => t(b.date) - t(a.date));
  const pick = (f) => rows.find(f) || null;
  const nw = pick((r) => r.env === 'beta' && r.design === 'new') || pick((r) => r.design === 'new');
  const od = pick((r) => r.env === 'beta' && r.design === 'old' && t(r.date) < DEPLOY) || pick((r) => r.env === 'beta' && r.design === 'old') || pick((r) => r.design === 'old');
  const staleBeta = rows.filter((r) => r.env === 'beta' && r.design === 'old' && t(r.date) >= DEPLOY).map((r) => ({ uid: r.uid, date: r.date, subject: r.subject }));
  const envs = {}; rows.forEach((r) => { const k = `${r.env}/${r.design}`; envs[k] = (envs[k] || 0) + 1; });
  sel.push({ mailable: x.mailable, totalSubjectHits: x.total, considered: rows.length, envs, staleBeta,
    newUid: nw && nw.uid, newEnv: nw && nw.env, newDate: nw && nw.date, newSubject: nw && nw.subject, newTo: nw && nw.to,
    oldUid: od && od.uid, oldEnv: od && od.env, oldDate: od && od.date, oldSubject: od && od.subject });
}
fs.writeFileSync('selection.json', JSON.stringify({ deploy: new Date(DEPLOY).toISOString(), sel }, null, 1));
for (const s of sel) console.log(s.mailable.padEnd(40), s.newUid ? `NEW ${s.newUid} ${s.newEnv.padEnd(8)} ${s.newDate.slice(5, 22)}` : 'NEW -'.padEnd(41),
  s.oldUid ? `OLD ${s.oldUid} ${s.oldEnv}` : 'OLD -', JSON.stringify(s.envs), s.staleBeta.length ? `STALE-ON-BETA ${s.staleBeta.length} (latest ${s.staleBeta[0].date.slice(5, 22)})` : '');
