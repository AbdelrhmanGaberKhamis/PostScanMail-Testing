// Compose the R94 S2+S3 Beta regression specs (test/regression-r94s23-beta/) from the story specs.
// Each regression spec = run rules + selected TC list (Zephyr keys) + DATA override + the story's common facts
// + the story spec files as the procedure reference. node tools/build_r94reg_specs.js [onlyFile...]
const fs = require('fs'); const path = require('path');
const ENV = process.env.REG_ENV || 'beta'; // beta | prestage
const ROOT = path.join(__dirname, '..'); const OUT = path.join(ROOT, 'test', `regression-r94s23-${ENV}`);
const REG = path.join(ROOT, 'releases', 'R94', 'R94 S3', '00_Sprint-Reports', '09_Regression');
const suite = JSON.parse(fs.readFileSync(path.join(REG, 'R94-S2-S3_suite-input.json'), 'utf8'));
const acc = fs.existsSync(path.join(REG, ENV === 'beta' ? 'data' : `data-${ENV}`, 'accounts.json')) ? JSON.parse(fs.readFileSync(path.join(REG, ENV === 'beta' ? 'data' : `data-${ENV}`, 'accounts.json'), 'utf8')).accounts : {};
const keyOf = (story, id) => (suite.test_cases.find((t) => t.story === story && t.tc_id === id) || {}).key || '?';
const titleOf = (story, id) => ((suite.test_cases.find((t) => t.story === story && t.tc_id === id) || {}).title || '').replace(/^TC-\d+ /, '');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const RULES = `# Regression run rules (R94 S2 + R94 S3 regression on BETA, 2026-12-02)
- This is a REGRESSION re-run of already-tested stories. Run ONLY the R-lines listed under "Cases to run", in the listed order. Every other TC in the reference files below is OUT OF SCOPE — skip it.
- For each R-line, the procedure is the matching TC section in the story spec files (reference below) and the full steps / expected results in the story's cases JSON. When a section names accounts, items, barcodes or mailbox numbers from the original run, REPLACE them with the DATA block of this file. Original data (qa.psm12534.* etc.) is used only where the DATA block says so.
- Business rules that CHANGED after the story runs (they override the reference files):
  - PSM-12734 (tester 2026-11-26): on a closed/deactivated/unsubscribed store subscription, Move to folder, Star (favorite), Download and Email as PDF are ALLOWED (UI + API) on items assigned before AND after the deactivation; every other operation is restricted for both. The old K1 (403 code 123 consent) is FIXED: the API now rejects a restricted operation with **422 code 9499** (PSM-12810, 12813–12819, 12834 retested fixed 2026-12-01/02). Transfer of a covered item shows the subscription restriction, not "no active mailboxes".
  - PSM-12707: an operator-closed or Manager-closed subscription keeps its items with NO Discard requests (PSM-12534); a customer unsubscribe/close creates automatic Discard - Pending requests.
- Data you may change: ONLY the accounts in your DATA block (destructive steps approved by the tester for them). Never touch other accounts, team accounts (mona/nada/Rafik/Amr/Mostafa or containing "team"), or another executor's accounts. Never create accounts, never pay.
- Developer dashboard: logs only (Queued Events, Email, Automation Triggers). NEVER run any command (Renew Storage etc.) unless your DATA block explicitly allows a specific command for a specific accountId.
- Beta is slow (page loads up to 60–150 s, occasional 500 on /login): wait; ONE retry = infra. Close the 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups.
- Every console error / failed network call is a defect except known noise (404 on item images / store logo / favicon, Zoho, HelpScout Beacon, WebSocket on logout, "Route not found" on /operators/actions/me). Screenshot every case (pass and fail). For every failure record the request, the HTTP status + body, errors[].uuid and the UTC time.
- Verdict per R-line: PASS / FAIL (defect, with evidence) / BLOCKED (reason) / QUESTION (expected looks wrong vs the rules — give what you observed). Return a table: R-id | Zephyr key | verdict | one-line evidence (ids, values, times).
- API helper (never prints tokens): \`MSYS_NO_PATHCONV=1 node tools/psm_op.js <operatorEmail | user:<customerEmail>> <METHOD> "<path>" ['<json>'] > "<SESSION_DIR>/logs/<name>.log"\` (base https://ml-api-beta.maillabs.com/api/v2). Read-only DB: \`MSYS_NO_PATHCONV=1 node tools/pma.js "SELECT …"\` (SELECT only). Passwords: environments/beta.json defaults.password (all qa.r94reg.* accounts use it).
`;

function dataBlock(keys, extra = '') {
  const lines = keys.map((k) => {
    const a = acc[k]; if (!a) return `- ${k}: (not prepared)`;
    const subs = Object.entries(a.subs || {}).map(([s, x]) => `${{ 6: 'Anaheim', 920: 'Albuquerque', 1146: 'Atlanta', 8: 'DEMO' }[s]} mbx ${x.mailbox} (sub ${x.sub_id}, site ${x.site}, alias ${x.alias_id})`).join('; ');
    const items = Object.entries(a.items || {}).map(([s, l]) => `${{ 6: 'ANA', 920: 'ABQ', 1146: 'ATL', 8: 'DEMO' }[s]}: ` + l.map((it, i) => { const rq = (a.requests || {})[`${s}:${i}`]; return `${it.item_id}${it.barcode ? '/' + it.barcode : ''}${rq ? ' [' + rq.kind + (rq.status === 200 ? ' pending' : ' NOT created: ' + rq.msg) + ']' : ''}`; }).join(', ')).join(' · ');
    return `- **${k}** = ${a.email} — "${a.name}", account ${a.account_id} (#${a.account_number}), user ${a.user_id}. ${subs}. Items (item id/barcode): ${items || 'none'}`;
  });
  return `## DATA (fresh accounts created for this regression; Active, Form 1583 accepted; password = defaults.password)\n${lines.join('\n')}\n${extra}`;
}

function spec(file, { target, type, story, cases, data, refs = [], common, extra = '' }) {
  const dr = (id) => id.startsWith('DR-'); const drTitle = (id) => (suite.test_cases.find((t) => t.key === id) || {}).title || '';
  const rl = cases.map(([id, note]) => `- R-${id} (${dr(id) ? id : keyOf(story, id)}) — ${dr(id) ? drTitle(id) : titleOf(story, id)}${note ? ' — ' + note : ''}`).join('\n');
  const PRE = ENV === 'beta' ? '' : read(`tools/r94reg_rules_${ENV}.md`);
  const body = [`Target: ${target}`, `Type: ${type}`, `env: ${ENV}`, '', PRE, RULES, `## Cases to run (${cases.length})`, rl, '', data, extra, '',
    ...(common ? ['# Reference — story common facts (original run; data superseded by DATA above)', read(common)] : []),
    ...refs.map((f) => `\n# Reference — ${f} (procedure only; data superseded by DATA above)\n` + read(f))].join('\n');
  fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, file), body); console.log('wrote', file, cases.length, 'cases', body.length, 'chars');
}
module.exports = { spec, dataBlock, keyOf };
if (require.main === module) require(path.join(__dirname, 'r94reg_specs_def.js'));
