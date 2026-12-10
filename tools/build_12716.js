// PSM-12716 smoke run (Beta) → run-summary.json, report.md, bugs/bug-list.md in the run folder.
// Usage: node tools/build_12716.js "<run dir>"   (ARTIFACT_URL env = online report link)
const fs = require('fs'); const path = require('path');
const run = process.argv[2]; const URL = process.env.ARTIFACT_URL || '(online report not published yet)';
const T0 = '2026-12-08T11:28:46Z', T1 = '2026-12-08T11:30:07Z';
const C = (id, name, status, note, shots = []) => ({ id, name: `${id} ${name}`, status, spec: id, startedAt: T0, endedAt: T1, steps: [{ note }], screenshots: shots.map((p) => ({ path: p, caption: path.basename(p) })) });
const cases = [
  C('SM-01', '[Mailbox][API] check that the system should charge the additional received-mail rate for mail assigned after an Operator deactivates a store subscription of an Active account', 'passed',
    'qa.r94reg.p3@ (account 820514, Anaheim mailbox 22, subscription 472939 Deactivated 2026-12-03 10:42 UTC, plan 9371: 360 included, $0.50 after limit, allowance unused). Assigned item 6186421 (op 20827560) at 11:28:48 UTC → account_transaction 156783478 "Completed Assign Mail item 6186421", Receive Mail Piece, price $0.50, instore 6. The unused allowance was ignored, as the AC requires.'),
  C('SM-02', '[Mailbox][API] check that the system should charge the additional received-mail rate for mail assigned after the Customer unsubscribes the address', 'passed',
    'qa.r94reg.p1@ (820512, Anaheim mailbox 19, subscription 472935 Unsubscribed 2026-12-02 14:48 UTC). Item 6186423 (op 20827562) at 11:28:53 → transaction 156783479, $0.50, instore 6. Earlier items after closing (6190117/18/19, 6197741) carry $0.50 each too.'),
  C('SM-03', '[Mailbox][API] check that the system should keep using the active store\'s own allowance for mail at another store of the same account', 'passed',
    'Control: same account 820514, Albuquerque subscription Active (mailbox 354). Item 6185945 (op 20823476) at 11:28:56 → transaction 156783480, $0.00, instore 920. The closed Anaheim subscription\'s rate did not leak into the active store.'),
  C('SM-04', '[Mailbox][API] check that the system should record the received-mail fee without collecting it for a Closed account', 'passed',
    'qa.r94reg.c1@ (820508, account Closed, Anaheim mailbox 16 closed 2026-12-03 10:32 UTC). Item 6186424 (op 20827563) at 11:28:57 → transaction 156783481, $0.50, instore 6. No charge/card transaction followed; account_status stays 0 (Closed).'),
  C('SM-05', '[Mailbox][API] check that the system should record the fee at the second closed store of a Closed multi-store account', 'passed',
    'qa.r94reg.m1@ (820507, Closed; Albuquerque mailbox 341 closed, plan 16361 $0.50 after limit). Item 6185946 (op 20823477) at 11:29:00 → transaction 156783482, $0.50, instore 920. No collection.'),
  C('SM-06', '[Mailbox][API] check that the system should not collect the fee immediately or suspend an Active account', 'passed',
    'After SM-01/SM-02 there is no "Account Charge" / "charged card" transaction for 820514 or 820512, account_status stays 1 (Active), Billing Statements show Balance Due $0.00. Collection is due with the next renewal (01/02/2027 for 820512).'),
  C('SM-07', '[Operator][API] check that the system should keep the received-mail fee after the item is Discarded from the Closed Accounts report', 'passed',
    'qa.psm12734.close@ (814126, Closed). Item 6186425 assigned 11:29:48 → transaction 156783483 $0.50. Operator anaheim-admin@ POST /operations/actions/recycle-account-items {"account_ids":[814126]} at 11:30:05 → 200; item status 12 (Recycle Complete). The $0.50 fee is still there and no refund/reversal transaction was created.'),
  C('SM-08', '[Mailbox][API] check that the system should apply the existing sales-tax rule when these fees are collected', 'passed',
    'SM-11 renewal of 820512 (11:56:40 UTC): store-6 line = $2.50 after-closing received-mail fees + $0.25 Service Tax (transaction 156783563), collected in statement 3137591. Same 10% as the 2026-11-25 settlements (814127 $1.00 + $0.10, 814092 $2.00 + $0.20). Receive Mail Piece (revenue category 4) is a taxed category for store 6.'),
  C('SM-09', '[Mailbox][UI] check that user should see the Usage Details page without errors while after-closing fees are pending', 'passed',
    'qa.r94reg.p1@ → Settings → Billing & Subscription → Usage Details loads ("Mail items received 1 – $0", active subscriptions only). After-closing fees ($2.50) are not listed before renewal: confirmed by design by the tester (2026-12-08).',
    ['screenshots/SM-09-usage-details.png']),
  C('SM-10', '[Mailbox][API] check that the system should record the fee for a Suspended account and carry it to the upcoming billing statement', 'passed',
    '820512 (Suspended since the 11:56:40 renewal, outstanding $110.37, Anaheim mailbox 19 unsubscribed): item 6190103 assigned 11:59:45 → fee transaction 156783566 $0.50. Outstanding fees stayed -110.37 and the reactivation (12:03:17) charged statement 3137591 for $110.37 only; the $0.50 stays on the upcoming billing statement and is paid at the next renewal: confirmed by design by the tester (2026-12-08). Same on Suspended account 583943 (fee 156783543, outstanding stays -40). Draft D79 withdrawn.',
    ['screenshots/SM-10-reactivated-paid.png']),
  C('SM-11', '[Mailbox][API] check that the system should collect the recorded fees with the next monthly renewal of an Active account', 'passed',
    'Developer Dashboard → Renew Subscriptions, accountId 820512 only, date 2027-01-02 14:05 (approved). 11:56:40: the renewal billed the unsubscribed Anaheim store $2.50 (5 after-closing items) + $0.25 tax = $2.75 together with the Albuquerque plan ($107.62) in statement 3137591 ($110.37). The account had no card (created in Manager without billing), so the charge failed and the account went Suspended; after the test card was added the $110.37 was paid (12:03:17) and the account is Active again.',
    ['screenshots/SM-11-renew-command.png']),
  C('SM-12', '[Manager][API] check that the system should keep the fees and not charge immediately when a Closed account is reopened', 'passed',
    'Manager reopen (approved): POST /accounts/820508/actions/reopen-account → 200 at 11:55:07. Account Active, Anaheim mailbox 16 Active, new plan row (next renewal 2027-01-02). The $0.50 fee (156783481) is still recorded and no charge or tax transaction was created by the reopen.'),
];
// Edge cases — decision table run (execu_2026-12-08_12-40-52)
const D0 = '2026-12-08T12:39:00Z', D1 = '2026-12-08T12:48:00Z';
const DT = (id, name, status, note, shots = []) => ({ ...C(id, name, status, note, shots), startedAt: D0, endedAt: D1 });
cases.push(
  DT('DT-01', '[Mailbox][API] check that the system should keep charging $0.00 for mail within the allowance of an Active store of an Active account', 'passed',
    'Rule: Active account · Active store · within allowance. 820514 Albuquerque (Startup Mailroom, 360 included): item 6185947 at 12:40:54 UTC → transaction 156783568 $0.00.'),
  DT('DT-03', '[Mailbox][API] check that the system should charge one additional fee per item for mail assigned after an Operator deactivates a store whose allowance was already used up', 'passed',
    'Rule: Active account · Deactivated by Operator · allowance used up. 814127: Anaheim re-added (POST /accounts/814127/actions/subscribe, Standard, 12:43:37) so the account stays Active. Albuquerque closed by albuquerque-admin@ at 12:43:49 (status 5). Item 6185979 at 12:44:00 → one transaction 156783602 $0.50. Renewal 12:44:25: the Albuquerque line = storage $2.35 + this $0.50 once + $0.21 tax ($3.06), paid in statement 3137592 ($34.11).'),
  DT('DT-04', '[Mailbox][API] check that the system should record the fee for a Suspended account whose store was deactivated by the Operator', 'passed',
    'Rule: Suspended account · Deactivated by Operator. 820515 (qa.r94reg.p4@, no card) renewed 12:45:31 → Suspended, outstanding $108.72. Item 6190107 to Anaheim mailbox 23 (status 5) at 12:46:01 → transaction 156783647 $0.50. Account stays Suspended, subscription stays 5, outstanding unchanged: by design, the fee goes to the upcoming statement.'),
  DT('DT-05', '[Mailbox][API] check that the system should record the fee without collecting it for a Closed account whose store was unsubscribed before the account closed', 'passed',
    'Rule: Closed account · store Unsubscribed (6) before account closure. 814126 (Anaheim unsubscribed 11-25 12:29, account closed 13:14): item 6190105 at 12:40:58 → transaction 156783570 $0.50. No charge transaction; account stays Closed.'),
  DT('DT-06', '[Mailbox][API] check that the system should charge $0.00 when the last plan before closing has a $0.00 additional received-mail rate', 'passed',
    'Rule: last plan rate $0.00. 814092 Albuquerque on Premium (plan 15340, $0.00 after limit), closed by the Operator at 12:46:47. Item 6185980 at 12:46:57 → transaction 156783648 $0.00.'),
  DT('DT-07', '[Mailbox][API] check that the system should use the rate of the last plan when the plan changed in the same period before closing', 'passed',
    'Rule: plan changed before closing. 814092 Albuquerque re-added on Starter (15338, $0.50) at 12:46:26, upgraded to Premium (15340, $0.00) at 12:46:35 (POST …/467222/actions/change-plan → applied at once), then closed. The after-closing item used Premium: $0.00, not Starter\'s $0.50.'),
  DT('DT-08', '[Mailbox][API] check that the system should not recalculate a recorded fee when the customer resubscribes the closed store on another plan', 'passed',
    'Rule: plan change after closing. 814092 resubscribed Albuquerque on Starter ($0.50) at 12:47:16. Transaction 156783648 stays $0.00. Renewal 12:47:36 (statement total $31.22): the Albuquerque line has no $0.50 for item 6185980 (plan $10 + storage + tax). The Anaheim line collected the earlier 2 after-closing items ($1.00 + $0.10 tax).'),
  DT('DT-09', '[Mailbox][API] check that the system should apply the normal allowance again after the customer re-adds the address', 'passed',
    'Rule: store reactivated. 820512 re-added Anaheim in Settings → Manage Addresses → Add Address (Standard, POST /accounts/820512/actions/subscribe, 12:40:09): same subscription 472935, same mailbox 19. Item 6190104 at 12:40:52 → transaction 156783567 $0.00. The earlier after-closing fee 156783566 ($0.50) is unchanged.', ['screenshots/DT-09-address-re-added.png']),
);
const withdrawn = [{
  id: 79, story: 'PSM-12716', severity: 'Medium', priority: 'Medium', status: 'Draft (not filed)',
  title: '[Mailbox][Billing] Received-mail fee for mail assigned to a closed store subscription of a Suspended account is not added to outstanding fees and is not collected on reactivation',
  description: 'For a Suspended account, PSM-12716 says fees for mail assigned after a store subscription closed must be added to the outstanding fees and collected together with the account\'s other outstanding fees. On Beta the fee is recorded, but the outstanding amount does not change and paying the outstanding fees (reactivation) does not collect it.',
  steps: [
    'Use account qa.r94reg.p1@softxpertdev.com (account 820512): Suspended with an unpaid statement, its Anaheim address (mailbox 19) unsubscribed. Precondition setup used here: Developer Dashboard https://ml-api-beta.maillabs.com/developer-dashboard → Renew Subscriptions → Account Id 820512 → Renew (the account has no card, so the charge fails and the account is Suspended).',
    'Log in to https://appbeta.postscanmail.com/ as qa.r94reg.p1@softxpertdev.com → SETTINGS → Billing & Subscription → Payment Information. The banner asks to update billing information; the outstanding amount is $110.37 (GET /accounts/820512/outstanding-fees → -110.37).',
    'Log in to https://operatorbeta.postscanmail.com/ as anaheim-admin@softxpertdev.com and assign one pending item to QA R94P1, mailbox 19 (here: POST /operations/actions/lock {"ids":[20830768]} then POST /operations/actions/complete-assign {"ids":[20830768],"user_id":814678,"user_alias_id":839883,"carrier_ids":[1]} → 200 at 11:59:45 UTC).',
    'Check the outstanding fees again: refresh Payment Information (GET /accounts/820512/outstanding-fees).',
    'On Payment Information click "Update Payment Method", enter the test card 4111 1111 1111 1111, 12/2030, CVV 123, billing address 1950 W Corporate Way, Anaheim, CA 92801, then click Update.',
    'Check the charged amount (Billing Statements, newest row) and the account transactions.'],
  expected: 'After step 3 the $0.50 received-mail fee is added to the outstanding fees ($110.87). Step 5 collects $110.87 together, including the $0.50 fee.',
  actual: 'The fee is recorded (account_transaction 156783566, Receive Mail Piece $0.50, 11:59:45 UTC), but the outstanding fees stay -110.37. The reactivation (POST /accounts/820512/actions/reactivate → 200, 12:03:18 UTC) charges statement 3137591 for $110.37 only; the $0.50 stays uncollected. Same on Suspended account 583943 (Anaheim mailbox 21170 unsubscribed): fee 156783543 at 11:50:59 UTC, outstanding fees still -40.',
  attachments: ['screenshots/SM-10-reactivated-paid.png'],
  environment: 'Beta: https://appbeta.postscanmail.com, https://operatorbeta.postscanmail.com, API https://ml-api-beta.maillabs.com/api/v2; Chrome 2026-12-08, UTC',
  reproducibility: '2/2 (accounts 820512 and 583943)',
  related: 'PSM-12716, "Collection and Account Status" (account-status table, Suspended row); smoke case SM-10',
  technical: 'No error response: every call returned 200, so there is no errors[].uuid. GET /accounts/820512/outstanding-fees?with_all_account_outstanding_fees=1 → {"status":1,"data":-110.37} before and after the assignment (11:59 UTC). account_billing_statement 3137591 (created 11:56:40, total 110.37, charge_date 12:03:17) covers transactions up to 156783565; fee transaction 156783566 is not in any statement. 583943: GET /accounts/583943/outstanding-fees → -40 at 11:50 and 11:52 UTC.',
  assignee: 'mostafa ahmed (Development sub-task PSM-12718 assignee; named with Mona Emara as implementers in the story comments) — please confirm',
  shot: 'screenshots/SM-10-reactivated-paid.png',
}];
const defects = [];
const count = (s) => cases.filter((c) => c.status === s).length;
const S = {
  title: 'PSM-12716 smoke + edge cases — Beta', date: '2026-12-08',
  run: { environment: 'Beta', mode: 'Smoke + decision-table edge cases (API + DB + UI)', targetUrl: 'https://appbeta.postscanmail.com · https://operatorbeta.postscanmail.com',
    history: [...new Set(['execu_2026-12-08_11-28-46', path.basename(run)])].map((dir) => ({ dir })),
    story: { key: 'PSM-12716', title: 'Received-Mail Fees for mail assigned after store subscription closing or deactivation',
      pageTitle: 'PSM-12716 runs — Beta', warningLabel: 'Observation',
      lede: 'Beta, 2026-12-08. Smoke (SM, 11:28–12:03 UTC) and decision-table edge cases (DT, 12:39–12:48 UTC). Items were assigned through the Operator API (lock + complete-assign) to QA accounts in each account / store-subscription state. Closures, reactivations, plan changes, single-account renewals and the reopen were done as approved. Fees were read from account_transaction (read-only DB).',
      verdictNotes: ['<b>Core rule works:</b> every item assigned after a store subscription closed or was deactivated got a $0.50 received-mail fee at the store plan\'s additional rate, even with the whole allowance unused. An item at an active store of the same account stayed at $0.00.',
        '<b>Collection:</b> Active and Closed accounts record the fee without charging it. The renewal collects it with 10% tax, a Discard Completed item keeps its fee, and reopening keeps the fee without charging.',
        '<b>Suspended accounts:</b> the fee is recorded and carried to the upcoming billing statement, paid at the next renewal (by design, tester 2026-12-08). No bugs; draft D79 withdrawn.',
        '<b>Decision table:</b> all 8 rules pass. Fees use the rate of the last plan, even one changed in the same period, including a $0.00 rate. One fee per item when the allowance was already used up. Not recalculated after resubscribing on another plan. Normal allowance again after reactivation. Suspended and Closed account rules hold. The 3-point BVA is on hold (tester).'],
      areaRules: [['SM-0[1-5]', 'Smoke: fee calculation'], ['SM-0[6-8]|SM-1[0-2]', 'Smoke: collection and account status'], ['SM-09', 'Smoke: customer view'], ['DT-', 'Edge cases: decision table']],
      areaOrder: ['Smoke: fee calculation', 'Smoke: collection and account status', 'Smoke: customer view', 'Edge cases: decision table'],
      questions: [],
      bugLede: 'No bugs. Draft D79 (Suspended-account fee not in outstanding fees) was withdrawn: by design, the fee goes to the upcoming billing statement.' } },
  summary: { total: cases.length, passed: count('passed'), failed: count('failed'), blocked: count('blocked'), warning: count('warning'), naDescoped: count('na') },
  testCases: cases, defects,
};
const bugMd = (d) => `## D${d.id} — ${d.title}\n\n**Status:** ${d.status} · **Severity:** ${d.severity} · **Priority:** ${d.priority} · **Suggested assignee / Caused By:** ${d.assignee}\n\n### Title\n${d.title}\n\n### Description\n${d.description}\n\n### Steps To Reproduce\n${d.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n### Expected Results\n${d.expected}\n\n### Actual Results\n${d.actual}\n\n### Attachments\n${d.attachments.map((a) => `- ${a}`).join('\n')}\n\n### Environments\n${d.environment}\n\n### Reproducibility\n${d.reproducibility}\n\n### Severity\n${d.severity}\n\n### Priority\n${d.priority}\n\n### Related Test Case(s) / Requirement(s)\n${d.related}\n\n### Technical Details\n${d.technical}\n`;
fs.writeFileSync(path.join(run, 'run-summary.json'), JSON.stringify(S, null, 2));
const L = { passed: 'Pass', failed: 'Fail', blocked: 'Blocked', warning: 'Question', na: 'Not run' };
fs.writeFileSync(path.join(run, 'report.md'), `# PSM-12716 smoke + decision-table edge cases — Beta (2026-12-08)\n\nOnline report: ${URL}\n\n**Result:** ${S.summary.passed} Pass · ${S.summary.failed} Fail · 0 bugs (D79 withdrawn)\n\n| ID | Check | Result | Evidence |\n|---|---|---|---|\n${cases.map((c) => `| ${c.id} | ${c.name.slice(6)} | ${L[c.status]} | ${c.steps[0].note.replace(/\|/g, '/')} |`).join('\n')}\n\nBugs: bugs/bug-list.md\n`);
const list = `# PSM-12716 — bug list\n\nNo open bugs.\n\n| ID | Title | Status |\n|---|---|---|\n${withdrawn.map((d) => `| D${d.id} | ${d.title} | Withdrawn 2026-12-08: by design, the fee goes to the upcoming billing statement and is paid at the next renewal (tester) |`).join('\n')}\n`;
fs.mkdirSync(path.join(run, 'bugs', 'reports'), { recursive: true });
fs.writeFileSync(path.join(run, 'bugs', 'bug-list.md'), list);
for (const d of withdrawn) fs.rmSync(path.join(run, 'bugs', 'reports', `D${d.id}.md`), { force: true });
const story = path.resolve(run, '..', '..'); fs.mkdirSync(path.join(story, '05_Bugs'), { recursive: true });
fs.writeFileSync(path.join(story, '05_Bugs', 'bug-list.md'), list);
console.log(JSON.stringify(S.summary));
