// Definitions of the R94 S2+S3 Beta regression specs (see build_r94reg_specs.js).
const { spec, dataBlock } = require('./build_r94reg_specs');
const only = process.argv.slice(2);
const want = (f) => !only.length || only.some((o) => f.startsWith(o));
const T = (ids) => ids.map((i) => [i]);
const OP = 'https://operatorbeta.postscanmail.com/'; const MB = 'https://appbeta.postscanmail.com/login';

// ---------- Wave 1: no fresh data ----------
const D12552 = `## DATA
Existing accounts of the PSM-12552 run (non-destructive: AI summary requests, scans, notifications): aiowner = abdelrhman@softxpertdev.com (account 600811), owner/subuser of account 377 as in the reference. Use scanned items of aiowner that have NO AI summary yet (find them in the Inbox); if none is left, request Open & Scan on an unscanned item first and wait for the scan (operator anaheim-admin@ may complete it in Operator → Requests), or mark BLOCKED. AI summary fees on aiowner are accepted by the tester.
Cross-check push/email via the developer dashboard Logs (read-only) and DB (\`push_notification\`, SELECT only).`;
if (want('r12')) spec('r12-12552-owner-api.md', { target: MB, type: 'R94 regression — PSM-12552 owner summaries + API (smoke TC-01/02/04/25)', story: 'PSM-12552',
  cases: T(['TC-04', 'TC-01', 'TC-02', 'TC-03', 'TC-05', 'TC-11', 'TC-25', 'TC-27', 'TC-28']), data: D12552,
  refs: ['test/psm-12552/a-owner-summary.md', 'test/psm-12552/b-resummarize-failure.md', 'test/psm-12552/f-api.md'] });
if (want('r13')) spec('r13-12552-rules-notifs.md', { target: MB, type: 'R94 regression — PSM-12552 automation rule + other notifications (smoke TC-08/09)', story: 'PSM-12552',
  cases: T(['TC-06', 'TC-08', 'TC-26', 'TC-09', 'TC-10', 'TC-16']), data: D12552,
  refs: ['test/psm-12552/c-automation-rule.md', 'test/psm-12552/d-other-notifications.md', 'test/psm-12552/e-other-actors.md'] });
if (want('r14')) spec('r14-12561-ra-email.md', { target: MB, type: 'R94 regression — PSM-12561 Registered Agent brand email (smoke TC-01/04/09/18)', story: 'PSM-12561',
  cases: T(['TC-01', 'TC-02', 'TC-03', 'TC-04', 'TC-09', 'TC-18']), data: '## DATA\nSame read-only accounts as the reference common facts (mailbox_user abdelrhman@, accounts 546789 / 116963 via Manager Remote Login). Re-check the store/brand emails in the DB first (they may have changed since 2026-12-01). NEVER click the Registered Agent row toggle (it has no confirm).',
  common: 'test/psm-12561/00-common.md', refs: ['test/psm-12561/01-web-brand-email.md', 'test/psm-12561/02-web-regression.md', 'test/psm-12561/03-remote-cross-brand.md', 'test/psm-12561/04-api.md'] });
if (want('r15')) spec('r15-12791-print-label.md', { target: OP, type: 'R94 regression — PSM-12791 printer icon removed (smoke TC-01/02/13/14)', story: 'PSM-12791',
  cases: T(['TC-01', 'TC-02', 'TC-04', 'TC-13', 'TC-14']), data: '## DATA\nSame read-only customers as the reference common facts (QA Single12734 236217, QA Close12734 159797 Closed, QA A6PSM12534 160892 Invited). Read-only.',
  common: 'test/psm-12791/00-common.md', refs: ['test/psm-12791/01-header-tabs-actions.md', 'test/psm-12791/02-statuses-urls-pages.md', 'test/psm-12791/04-upload-mail-regression.md', 'test/psm-12791/06-rerun-label-invited.md'] });
if (want('r16')) spec('r16-12773-next-number.md', { target: OP, type: 'R94 regression — PSM-12773 next available mailbox number, stores 6 + 1146 (smoke TC-01/02/22/25/31)', story: 'PSM-12773',
  cases: T(['TC-07', 'TC-01', 'TC-02', 'TC-03', 'TC-04', 'TC-05', 'TC-06', 'TC-08', 'TC-15', 'TC-17', 'TC-19', 'TC-22', 'TC-25', 'TC-29', 'TC-31', 'TC-34', 'TC-35']),
  data: `## DATA
You OWN the Mailbox Settings of store 6 (operator_admin) and store 1146 (operator_atlanta) during this run — do store 6 first, then store 1146; RESTORE each store's baseline at the end and verify it (GET /stores/{id}?with_extra_details=1 + GET /stores/{id}/next-mailbox-number).
**The numbers in the reference files are OUTDATED**: on 2026-12-02 the orchestrator created ~35 regression customers, so store 6 now holds mailbox numbers 10–37 (Sequential range 1–2 baseline) and store 1146 holds 132 and 147. FIRST record the live baseline of both stores (settings + next number) and query the DB for the held numbers (account_instore_subscription.mailbox_number per instore_id, plus released_mailbox_numbers), then derive every expected value from the RULE in the common facts (lowest free number from the first range's From; free in-range numbers first, then above the ranges; numbers of closed/deactivated subscriptions stay taken unless released / closed > ~6 months — accepted behaviour). Choose test ranges that create the needed situation (gaps, full range, several ranges) from the LIVE held numbers, and write the derivation in your report.
TC-13 / TC-14 (customer registration) are run by the orchestrator, not by you. Never create customers.`,
  common: 'test/psm-12773/00-common.md', refs: ['test/psm-12773/01-store6-range-matrix.md', 'test/psm-12773/02-store1146-hide-random-api.md', 'test/psm-12773/03-readonly-ui-auth-responsive.md', 'test/psm-12773/04-api-negative.md'] });

module.exports = { want, T, OP, MB, spec, dataBlock };
try { require('./r94reg_specs_def2.js'); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
