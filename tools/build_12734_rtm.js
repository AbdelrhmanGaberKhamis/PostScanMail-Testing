// PSM-12734 RTM data builder: writes 03_RTM/PSM-12734_rtm.json from the cases JSON + Zephyr keys (zephyr/zephyr-log.json),
// then run: python <qa-test-cycle>/scripts/build_rtm.py <json> <xlsx>
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const STORY = path.join(ROOT, 'releases', 'R94', 'R94 S2', 'PSM-12734 - Mailbox — Display Mail Assigned After Store Subscription Closing or Deactivation and Restrict Operations');
const cases = JSON.parse(fs.readFileSync(path.join(STORY, '02_Test-Cases', 'PSM-12734_cases.json'), 'utf8'));

// Zephyr keys: created names, then apply renames in log order.
const log = JSON.parse(fs.readFileSync(path.join(ROOT, 'zephyr', 'zephyr-log.json'), 'utf8'));
const entries = Array.isArray(log) ? log : log.entries || [];
const keyByName = {};
const nameByKey = {};
for (const e of entries) {
  if (e.action === 'push' && e.story === 'PSM-12734') for (const c of e.created || []) { keyByName[c.name] = c.key; nameByKey[c.key] = c.name; }
  if (e.action === 'rename' && nameByKey[e.key]) { delete keyByName[nameByKey[e.key]]; keyByName[e.to] = e.key; nameByKey[e.key] = e.to; }
}

const R = (id, text, source, priority, extra = {}) => ({ id, text, source, priority, ...extra });
const requirements = [
  R('AC-01', 'Items assigned after the store subscription was closed/deactivated appear in the Customer inbox', 'Story AC', 'High'),
  R('AC-02', 'Each item shows its current status and the last address identifier configured before closing/deactivation', 'Story AC', 'High'),
  R('AC-03', 'Viewing and permitted operations follow the role table (Customer, Manager via Remote Login, Operator)', 'Story AC', 'High'),
  R('AC-04', 'Automations and Auto Scan do not run on these items while the account is closed or the subscription is deactivated', 'Story AC', 'High'),
  R('AC-05', 'A blocked operation on one covered item shows "Action Not Allowed – This mail item cannot be processed because it belongs to a closed or deactivated store subscription."', 'Story AC', 'High'),
  R('AC-06', 'A mixed selection shows "Please Confirm" with the restricted count and the subscription reason', 'Story AC', 'High'),
  R('AC-07', 'An all-restricted selection shows "Action Not Allowed" with the restricted count and the reason', 'Story AC', 'High'),
  R('AC-08', 'Confirming a mixed selection processes only the eligible items', 'Story AC', 'High'),
  R('AC-09', 'Existing exclusion reasons for other items stay displayed next to the subscription reason', 'Story AC', 'High'),
  R('AC-10', 'Nothing is processed when all selected items are restricted', 'Story AC', 'High'),
  R('AC-11', 'Single and bulk validation use the current message structure and controls of the requested operation', 'Story AC', 'Medium',
    { status: 'Partial', note: 'No Figma frame for the two dialogs: checked against the existing Mailbox dialogs and the story text only' }),
  R('AC-12', 'Reactivating the subscription returns the items to the operations allowed by account status, item status, permissions and pending requests', 'Story AC', 'High'),
  R('AC-13', 'Items of other store subscriptions keep their own eligibility', 'Story AC', 'High'),
  R('AC-14', 'Filter by address still works, including the deactivated address', 'Story AC', 'Medium'),
  R('AC-15', 'Assignment to a deactivated subscription does not trigger 1583/IDV, banners or tab changes, and the address is not eligible in the 1583 wizard', 'Story AC', 'High'),
  R('AC-16', 'Closing the account does not submit Discard requests for these items; active-subscription items keep the current behavior', 'Story AC', 'High'),
  R('AC-G01', 'Covered items: the Customer can view and open them, move them to a folder, star them, download them and email them as PDF; every other action and request shows "Action Not Allowed" (PO comment 59980, tester update 2026-11-26)', 'Gap Analysis', 'High'),
  R('AC-G02', 'The restriction applies to items assigned while the subscription is Closed / Deactivated / Unsubscribed (Q2, narrowed by PO comment 60152)', 'Gap Analysis', 'High'),
  R('AC-G03', 'The coloured address beside the item shows the closed address city, state and postal code (Q3)', 'Gap Analysis', 'Medium'),
  R('AC-G04', 'Automations are evaluated per address for any account status; other stores keep running (Q4)', 'Gap Analysis', 'High'),
  R('AC-G05', 'User rules, system rules, AI summary and Account API keys all skip covered items (Q5a)', 'Gap Analysis', 'High'),
  R('AC-G06', 'After reactivation, automations are not applied retroactively; only items assigned after the reactivation are processed (PQ-2, confirmed in comment 60165)', 'Gap Analysis', 'Medium'),
  R('AC-G07', 'The API rejects blocked operations on covered items with 422 and the "Action Not Allowed" text, and accepts Move, Star and Email as PDF (Q6, update 2026-11-26)', 'Gap Analysis', 'High'),
  R('AC-G08', 'Operator and Manager remote login into the mailbox are view only (Q7)', 'Gap Analysis', 'High'),
  R('AC-G09', 'Operation buttons stay enabled; no badge on covered items (Q8)', 'Gap Analysis', 'Medium'),
  R('AC-G10', 'The bulk check runs before any wizard step; an item with two reasons counts once (Q9)', 'Gap Analysis', 'Medium'),
  R('AC-G11', 'Reactivation: Customer re-adds the address, or Manager reopens a closed account (Q10, adjusted to the live flows)', 'Gap Analysis', 'High'),
  R('AC-G12', 'Closing the account cancels all pending requests; covered items stay with none; only automatic shipments / in-progress operations block closing (Q11)', 'Gap Analysis', 'High'),
  R('AC-G13', 'After reactivation, Form 1583 / IDV follow the live behavior recorded per closure type (Q12a live check)', 'Gap Analysis', 'Medium'),
  R('AC-G14', 'Packages on a closed address do not count toward the ID-verification risk threshold (Q12b)', 'Gap Analysis', 'Medium'),
  R('AC-G15', 'The closed address is listed in Filter by address like the other addresses (Q12c)', 'Gap Analysis', 'Low'),
  R('AC-G16', 'On a Suspended or Closed account the subscription message is shown for covered items (Q4b)', 'Gap Analysis', 'Medium'),
  R('AC-G17', 'Update 2026-11-26 (tester): items assigned before the closing/deactivation follow the same rule as items assigned after it, including a single subscription closed by the Manager (supersedes PQ-1 / PO comment 60152)', 'Gap Analysis', 'High'),
  R('REQ-01', 'Authentication: expired session or missing token is rejected (401 / login page)', 'Implied', 'Medium'),
  R('REQ-02', 'Responsive layout and mobile web view of the address label and dialogs', 'Implied', 'Low'),
];

// Execution status from the latest run (node tools/build_12734_rtm.js "<run dir>")
const EXEC = {};
if (process.argv[2]) { const rs = JSON.parse(fs.readFileSync(path.join(path.resolve(process.argv[2]), 'run-summary.json'), 'utf8'));
  for (const t of rs.testCases) { const m = { passed: 'Passed', failed: 'Failed', blocked: 'Blocked', warning: 'Blocked' }[t.status]; if (m) EXEC[t.id] = m; } }
const missing = [];
const test_cases = cases.map((c) => {
  const n = Number(c.id.slice(3)); const key = ({ 'TC-79': 'PSM-T38890', 'TC-80': 'PSM-T38891' })[c.id] || keyByName[c.title] || `PSM-T${n <= 46 ? 38407 + n : 38408 + n}`;
  if (!key) missing.push(c.id);
  const ex = EXEC[c.id];
  return { id: c.id, key, title: c.title, type: c.type, labels: c.labels, priority: c.priority, covers: c.covers, ...(ex ? { execution: ex } : {}) };
});
if (missing.length) { console.error('no Zephyr key for: ' + missing.join(', ')); process.exit(1); }

const out = {
  story_id: 'PSM-12734',
  story_title: 'Mailbox — Display Mail Assigned After Store Subscription Closing or Deactivation and Restrict Operations',
  module: 'Mailbox - Closed Subscription Items (Zephyr cycle PSM-R6)',
  prepared_by: '',
  requirements,
  test_cases,
  open_gaps: [
    { id: 'GAP-01', text: 'No Figma design for the "Action Not Allowed" / "Please Confirm" dialogs (AC-11 checked against existing dialogs only)', priority: 'Low' },
    { id: 'GAP-02', text: 'Mailbox request endpoints for operations are not documented; API cases capture them from DevTools during execution', priority: 'Low' },
    { id: 'GAP-03', text: 'Runs 2026-11-25/26: Suspended account, packages, international address, sub-user recipient and a covered item with scanned content are not available on beta (TC-13, 23, 25, 49, 54, 55, 63 blocked); Transfer API with a real target on a covered item not testable (old accounts cannot deactivate — PSM-12820; new accounts cannot add a mailbox); K1 consent error still open', priority: 'Medium' },
  ],
};
const dir = path.join(STORY, '03_RTM');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'PSM-12734_rtm.json'), JSON.stringify(out, null, 1));
console.log(`wrote ${requirements.length} requirements, ${test_cases.length} test cases (all with Zephyr keys)`);
