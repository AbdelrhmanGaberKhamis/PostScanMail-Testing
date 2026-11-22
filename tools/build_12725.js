// PSM-12725 run builder: writes run-summary.json, report.md, bugs/bug-list.md + bugs/reports/*.md in the run folder,
// the story master list 05_Bugs/bug-list.md, and zephyr-results.json (for tools/zephyr.js results).
// node tools/build_12725.js "<run dir>"
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const STORY = path.join(ROOT, 'releases', 'R94', 'R94 S2', 'PSM-12725 - Mailbox - Storage Fees — Start Storage Counting After Store Subscription Reactivation');
const runDir = path.resolve(process.argv[2]);
const runName = path.basename(runDir);
const cases = JSON.parse(fs.readFileSync(path.join(STORY, '02_Test-Cases', 'PSM-12725_cases.json'), 'utf8'));
const SUMMARY = 'Mailbox - Storage Fees — Start Storage Counting After Store Subscription Reactivation';
const ARTIFACT = process.env.ARTIFACT_URL || '';

// ---- results (latest status per case) ----
const T = '2026-11-18T';
const R = {
  'TC-14': ['passed', '21:21', '21:31', 'Account A 814109 resubscribed 14:57:43 (secondary PC): subscription 467247 is Active again in place (same id, plan 7663, deactivated_at cleared). X0 (859973) and the older items 859142/859143/859144 were still "Discard Pending" after the resubscribe: Mailbox → Trash → Pending Discard/Shred listed 3 items (after TC-33 cancelled one), DB last_status_id 9, and their Discard operations (operation 10, created 14:21:46) were still pending (status 9) for the Operator. Item X1/X3 from the case were replaced by X0 and the older items because X1 could not be assigned (D59).', ['screenshots/TC-14_mailbox_trash_3-discard-pending_after-resubscribe.png', 'Mailbox Trash: 3 items Discard Pending after resubscribe']],
  'TC-15': ['passed', '21:25', '21:27', 'Approved Renew Storage run 1 for account 814109, date 2026-12-18T15:00 (uuid 9d5eec70-e396-11f1-a400-db0299ef9c90). The log has 325 storage lines (the 325 items assigned 16:02–16:07 by stephanie@, not part of this test) and NO line for X0 (item_mail 6163651) or the 3 older items while their Discard was pending. Usage Details: "Mail items in storage 325 – $276.25" (X0 and the pending-Discard items not counted).', ['screenshots/TC-15_usage-details_814109_after-run1.png', 'Usage Details after run 1: 325 items in storage']],
  'TC-40': ['passed', '21:26', '21:26', 'After run 1: account_item_mail_storage has no row for item_mail 6163651 (X0) or 6161761–6161763; last_status_id stays 9 (Discard pending); no storage cost line for them in run 9d5eec70.', null],
  'TC-33': ['passed', '21:28', '21:28', 'POST /api/v2/items/actions/cancel-recycle {"ids":[6182340]} with the owner token of qa.psm12707.a3@softxpertdev.com → 200 {"status":1,"data":[6182340]}; item_mail 6161763 status 9 → 60 (Assign Complete); the Discard operation 20818658 moved to status 10. (Step 1 endpoint capture: endpoint already recorded in the API plan, E6.)', null],
  'TC-20': ['passed', '21:31', '21:33', 'Approved run 2 for 814109, date 2026-12-20T15:00 (uuid 6bdfa1c0-e397-11f1-909d-3fd113494bc8). Item 859144 (assigned 2026-11-12, before the deactivation; Discard cancelled after the resubscribe): clock_source=assigned_at, effective_storage_start=2026-11-12, charged 25 days 2026-11-26..12-20 — counted from its assignment, not from the reactivation (11-18). X0 (assigned 11-18 14:21:39): clock_source=assigned_at, 19 days 12-02..12-20. DB: account_item_mail_storage 6161763 = 25, 6163651 = 19 (service 17). Usage Details then showed 327 items / $310.95 (= 325×19 + 19 + 25 days × $0.05).', null],
  'TC-16': ['blocked', '21:31', '21:33', 'Blocked by D59: no item could be assigned while the subscription was Unsubscribed (X1), so "counting from R after cancel" cannot be shown. Partial evidence: X0\'s Discard was cancelled in the Mailbox (Trash → Pending Discard/Shred → select → Cancel Request → toast "Discard has been canceled for 1 item."), and run 2 counted X0 and 859144 from their own assignment dates with no new free-day period at the cancel.', ['screenshots/TC-16_X0_discard-cancelled_toast.png', 'Cancel Request on X0 in Trash → "Discard has been canceled for 1 item."']],
  'TC-17': ['blocked', '21:28', '21:31', 'Customer part works: the Customer cancelled the Discard of X0 (UI) and 859144 (API) after resubscribing, and both Discard operations moved to status 10 (no longer in the Operator queue). Blocked part: no Operator "Closed Account" Discard item (X4, PSM-12707) exists on account A, so the Operator-created Discard cannot be checked.', null],
  'TC-09': ['passed', '21:34', '21:40', 'Account C 814105: C1 (item 6184563 / barcode 860308) assigned at 21:37:03 while the account was Closed by the Manager (closed 21:35:55). Manager reopen (AccountController@reopenAccount, admin 15) at 21:37:25 → item_mail.storage_started_at(C1) = 21:37:23. Approved run 3 for 814105, date 2026-12-04T22:00 (uuid 4c421850-e398-11f1-9f9a-1dc1b5ad6883): C1 clock_source=storage_started_at, effective_storage_start=2026-11-18 00:00:00 (reopen day), 3 charged days 12-02..12-04 after 14 free days. Note: C1, C0 and the reopen are on the same day, so the dates are equal; the clock_source proves the rule.', null],
  'TC-46': ['passed', '21:35', '21:40', 'Run 3: C0 (item 6184562 / 860307, assigned 21:35:25 while Active, before the close) clock_source=assigned_at; older item 859136 (assigned 2026-11-12) clock_source=assigned_at, effective_storage_start=2026-11-12, 9 days 11-26..12-04 — not restarted at the reopen. Only C1 uses storage_started_at.', null],
  'TC-12': ['passed', '21:38', '21:39', 'Executed on account C (account A has no X1/X3 because of D59). Store 6 Operator admin anaheim-admin@softxpertdev.com closed the account after the reopen (POST /accounts/814105/account-store-subscriptions/actions/close → 200, closed 21:38:33, actor 2). C0, C1 and 859136 kept status 60; no Discard request was created. (stephanie@ — Operator role — gets 403 code 15 for the same call, the known PSM-12534 rule.)', null],
  'TC-29': ['passed', '21:41', '21:42', 'Account 377: owner tj@softxpertdev.com and admin sub-user testingmore@softxpertdev.com both see Settings → Billing & Subscription → Usage Details with the same storage line ("Mail items in storage 0 – $1.65").', ['screenshots/TC-29_testingmore_usage-details.png', 'Admin sub-user sees the same Usage Details as the owner']],
  'TC-30': ['passed', '21:40', '21:41', 'UI: regular sub-user mollylgreene@softxpertdev.com has no "Billing & Subscription" in Settings, and https://appbeta.postscanmail.com/settings/usage-details redirects to /mail/inbox. API side fails: the same user gets 200 with the account\'s billing data from GET /accounts/377/usage-details (D60).', ['screenshots/TC-30_subuser_usage-details-direct-url.png', 'Direct URL redirects the regular sub-user to the Inbox']],
  'TC-42': ['failed', '21:39', '21:40', 'At 768×1024 there is no horizontal scroll and Billing Statements rows are readable, but on Usage Details the label wraps in the middle of words: "Mail item / s in storag / e", "opened & s / canned" (D61).', ['screenshots/TC-42_usage-details_768px.png', 'Usage Details at 768px: labels break mid-word']],
  'TC-43': ['failed', '21:39', '21:40', 'At 390×844 every Usage Details label breaks mid-word ("Mail item / s in storag / e", "scanne / d", "Additiona / l recipient / s"); amounts stay visible. Billing Statements cards are readable; no statement with a storage line exists yet (next billing 12/12/2026) (D61).', ['screenshots/TC-43_usage-details_390px.png', 'Usage Details at 390px: labels break mid-word']],
  'TC-37': ['warning', '21:37', '21:40', 'Executed on account C (X1 on account A is blocked by D59). Step 1 PASS: C1 storage_started_at 21:37:23 is later than assigned_at 21:37:03. Step 3 PASS: account_status_log reopen row 21:37:25 (AccountController@reopenAccount) matches within 2 s. Step 2 differs: for items assigned before the close (C0, X0) storage_started_at stays NULL, not equal to assigned_at (the job falls back to assigned_at, so the charge is the same). Step 4 differs: last_renewal_date of C1 was its assigned_at (21:37:03) until the first storage run, not R + free days. Both expected values came from inferred notes, so they are questions for the tester, not bugs.', null],
  'TC-34': ['passed', '14:49', '14:49', 'Secondary PC (2026-11-18 14:49:10 UTC): cancel-recycle for X0 while Store 6 was Unsubscribed → 401 code 9431 "Account store subscription is not active"; X0 stayed status 9.', null],
};
// Pass 2 (after D59 stopped reproducing): account B 814110 — Store 6 Unsubscribed by the customer 21:52:11, B1 860309 (21:55:26), B4 860310,
// B6 860311, B7 860312 (22:36) assigned while Unsubscribed, B2 116504 at Albuquerque (Active, 22:37:41); resubscribed R = 2026-11-18 22:39:46.
// Approved runs on 814110: S1 b1340fb0 @12-18 (before R), S2 6fe03100 @12-01, S3 7db6ba10 @12-02, S4 d498d790 @12-04, S5 26495c60 @12-06; renewal 5afbc770 @12-12.
// Account A 814109: Manager deactivated Store 6 22:51:43; X1 860313 assigned 22:52:49; S6 ce7f5540 @12-18.
const SB = ['screenshots/', ''];
Object.assign(R, {
  'TC-03': ['passed', '22:36', '22:39', 'Account B: Store 6 Unsubscribed (status 6, customer). B1 (860309), B4, B6, B7 assigned while Unsubscribed. Approved run S1 814110 @2026-12-18T22:00 (uuid b1340fb0-e3a0-11f1-998b-b1d359a061e3): no storage line and no cost for any of them; only B2 (116504, Albuquerque Active) was charged 17 days 12-02..12-18. Usage Details: 1 item in storage $0.85 (B2 only).', ['screenshots/TC-28_B_usage-details_while-unsubscribed.png', 'Account B Usage Details while Store 6 is Unsubscribed: only B2']],
  'TC-38': ['passed', '22:38', '22:39', 'After S1: account_item_mail_storage has 0 rows for B1/B4/B6/B7 (item_mail 6163987–6163990); only B2 (6163991) has 17 days. Subscription 467249 was status 6 (Unsubscribed by the customer) — the case says 5 (Deactivated); a Manager/customer deactivation on beta gives 6.', null],
  'TC-28': ['passed', '22:38', '22:39', 'While Store 6 was Unsubscribed, Usage Details showed "Mail items in storage 1 – $0.85" (B2 only); Quick Filter "Accruing Storage" listed only B2 (1 of 1); "Near Storage Limit" listed none of B1/B4/B6/B7.', ['screenshots/TC-28_B_usage-details_while-unsubscribed.png', 'Only B2 counted while Store 6 is Unsubscribed']],
  'TC-18': ['passed', '22:38', '22:48', 'S1: B2 on the Active Albuquerque subscription charged (clock_source=assigned_at, 17 days) while B1 on the Unsubscribed Store 6 had no cost. After the resubscribe (R 22:39:46): B1 restarted from R (storage_started_at), B2 kept its own clock — no reset and no extra days in S4/S5 (already renewed to 12-18).', null],
  'TC-41': ['passed', '22:39', '22:50', 'DB: B2 (item_mail 6163991) days_in_storage 17 after S1 and still 17 after S4/S5 (no gap, no reset); storage_started_at NULL; subscription 467250 (Albuquerque) stayed status 1 throughout.', null],
  'TC-04': ['passed', '22:39', '22:46', 'R = 2026-11-18 22:39:46 (customer resubscribe, POST /accounts/814110/actions/subscribe → 200). B1 storage_started_at = 22:39:46. Approved run S4 @2026-12-04T22:00 (uuid d498d790-e3a1-11f1-b024-6505a6bdbcae): clock_source=storage_started_at, effective_storage_start=2026-11-18 00:00:00, exactly 3 charged days 12-02..12-04; no day before R. Note: S2/S3 were not valid for B1 (it was briefly picked up by mistake, then reverted — see notes).', null],
  'TC-05': ['passed', '22:43', '22:44', 'Free-day boundary shown on B7 (860312, assigned while Unsubscribed, same R): S2 @2026-12-01 (day 14 = last free day) → 0 cost lines; S3 @2026-12-02 (day 15) → exactly one "storage cost is: 0.05 $" line. The case\'s dates are one day off: with the reactivation day as day 1, the last free day is R+N-1 (12-01) and the first charged day is R+N (12-02).', null],
  'TC-06': ['passed', '22:48', '22:50', 'S5 @2026-12-06T22:00 (uuid 26495c60-e3a2-11f1-9078-a7e993c053a9): B1 charged 12-05..12-06, total 5 days 12-02..12-06 at $0.05 (plan 9716). DB account_item_mail_storage 6163987 = 5, service 17. Usage Details: 7 items in storage $3.25 (B1 5×$0.05 included).', ['screenshots/TC-26_B_usage-details_after-S5.png', 'Account B Usage Details after S5: 7 items, $3.25']],
  'TC-26': ['passed', '22:49', '22:50', 'Usage Details "Mail items in storage 7 – $3.25" (= 65 charged days × $0.05, incl. B1\'s 5 days); Quick Filter "Accruing Storage" lists B1 (7 of 7).', ['screenshots/TC-26_B_accruing-storage-filter.png', 'Accruing Storage lists B1']],
  'TC-32': ['passed', '22:50', '22:50', 'GET /accounts/814110/usage-details (owner token) → 200; the storage list (service 119) has 7 items including B1 860309. GET /accounts/814110/outstanding-fees → 200 {"data":0}: nothing for days before R.', null],
  'TC-16': ['passed', '22:46', '22:49', 'B4 (860310, assigned while Unsubscribed): Discard requested after R and still pending during S4 → no line. Cancelled at 22:48:16 (cancel-recycle 200), then S5: clock_source=storage_started_at, effective start = R (11-18), charged 12-02..12-06 — counted from R with no new free period at the cancel. The simulated days 12-02..12-04 (pending only in the simulated timeline) were charged after the cancel.', null],
  'TC-24': ['blocked', '22:41', '22:49', 'Shred part PASS: B6 (860311) Shred requested at 22:41:32 and completed by the Operator (complete-shred 200, status 16) before the free days ended → no storage line in S2–S5. Pickup part not done: the Operator local-pick-up API call picked up all eligible Store 6 items of the account instead of B7 (reverted with revert-pickup); B7 stayed "Pickup Pending" and was charged as a normal item.', null],
  'TC-25': ['passed', '22:49', '22:51', 'Approved Renew Subscriptions 814110 @2026-12-12 (uuid 5afbc770-e3a2-11f1-8fb2-ebfd4847d8c5): new statement 3125378 dated 11/19/2026 $45.36 (CC 1111) contains "Store Letter (more than 30 days)" $2.40 (6 items, Anaheim) + $0.85 (1 item, Albuquerque) = the $3.25 shown in Usage Details before renewal. Afterwards Usage Details shows "Mail items in storage 7 – $0" and next billing 01/12/2027.', ['screenshots/TC-25_B_usage-details_after-renewal.png', 'Usage Details restarts after renewal']],
  'TC-27': ['passed', '22:51', '22:52', 'Billing Statements shows the new row 11/19/2026 "Monthly Subscriptions" $45.36; its summary (GET /billing-statements/3125378/summaries) has the storage lines (service 17) $2.40 and $0.85. The PDF itself was not opened.', ['screenshots/TC-27_B_billing-statements_after-renewal.png', 'New statement after renewal']],
  'TC-07': ['passed', '22:47', '22:59', 'Plan change Starter ($55, plan 9716) → Standard ($20, plan 7663) in Plan Overview: "Your request of choosing [Standard] plan was submitted sucessfully." (POST …/467249/actions/change-plan {"plan_id":7663}); a downgrade applies at the next renewal, so S5 still used 9716. After the approved renewal (12-12) the subscription is plan 7663. B resubscribed again 22:58:27, B1 Discard cancelled; approved run S7 814110 @2026-12-14T22:00 (uuid 971ffcc0-e3a3-11f1-895f-a306259bb3f0): every getStoredItemPrice line for B1 shows planId 7663 (Standard). Note: S7 also re-charged 12-02..12-06 for B1 (days_in_storage 18 = 5 + 13) because the second deactivation reset last_renewal_date to real time while the charged days were simulated in the future — a test-setup artifact, not reported as a bug.', ['screenshots/TC-07_B_plan-change-submitted.png', 'Plan change submitted (applies at renewal)']],
  'TC-13': ['passed', '22:51', '22:52', 'Account A 814109 (reactivated 14:57:43): Manager deactivated Store 6 (admin API close → 200; subscription 467247 status 6 by admin at 22:51:43). All 329 items kept their statuses (327 at 60, 2 at 9); no new Discard request.', null],
  'TC-01': ['passed', '22:52', '22:53', 'Account A: X1 (860313) assigned 22:52:49 while Store 6 was deactivated by the Manager. Approved run S6 814109 @2026-12-18T22:00 (uuid ce7f5540-e3a2-11f1-a1e6-43a7430d5962): no storage line for X1 (0 rows). Active-store charging was shown on account B (B2) in TC-03/TC-18. Status produced on beta was 6, not 5.', null],
  'TC-11': ['passed', '22:54', '22:54', 'Account B, after the reactivation: customer deactivated Store 6 again at 22:54:22 → automatic Discard requests (operation 10, status 9) for B1, B4, B7 and the 3 older items; B2 (Albuquerque) and shredded B6 untouched.', null],
  'TC-31': ['blocked', '22:53', '22:54', 'Blocked: a regular sub-user cannot be added to account B — "Add Mailbox" is disabled on Manage Mailboxes (plan mailbox limit, PSM-12088 rule) and POST /accounts/814110/users returns 403 code 15 (uuid e8929350-e3a2-11f1-8f51-819fa9c76789).', ['screenshots/TC-31_B_add-mailbox-disabled.png', 'Add Mailbox disabled for account B']],
  'TC-37': ['passed', '21:37', '22:40', 'Expected results updated by the tester\'s decision (2026-11-19): items assigned while closed/deactivated get storage_started_at = reactivation/reopen time (C1 21:37:23; B1/B4/B6/B7 22:39:46, later than assigned_at), matching the account_status_log / resubscribe time within seconds; items assigned before keep storage_started_at NULL (the job uses assigned_at); last_renewal_date is the assignment time until the first storage run.', null],
});
for (const id of ['TC-10', 'TC-39']) R[id] = ['blocked', null, null, 'Not runnable on beta as written: the second closure happens in real time (today) while the charged days only exist in simulated future dates, so "storage during the second closure" cannot be produced. Needs real elapsed days or a developer-set date.', null];
R['TC-22'] = ['blocked', null, null, 'Blocked: account I (809453) has a single international store subscription, which the customer cannot deactivate (401 code 9433), and no operator account for store 1533 is available.', null];
for (const id of ['TC-02', 'TC-19']) R[id] = ['blocked', null, null, 'Blocked: beta has no account S (Suspended account with a Closed subscription and a second Suspended subscription). Needs the tester/developers to prepare one.', null];
for (const id of ['TC-44', 'TC-45']) R[id] = ['na', null, null, 'Not run: performance cases run last, after the release is merged to master, with the tester\'s approval (baseline run ec87b500… recorded by the secondary PC).', null];
for (const c of cases) if (!R[c.id]) R[c.id] = ['na', null, null, 'Not run yet in this cycle.', null];

const testCases = cases.map((c) => {
  const [status, s, e, note, shot] = R[c.id];
  return { id: c.id, key: c.zephyrKey, name: `${c.id} ${c.title}`, spec: c.type, status,
    startedAt: s ? `${T}${s}:00Z` : null, endedAt: e ? `${T}${e}:00Z` : null,
    steps: [{ note }], screenshots: shot ? [{ path: shot[0], caption: shot[1] }] : [], lastUpdated: c.id === 'TC-34' ? 'secondary PC 2026-11-18' : (s ? runName : '—') };
});
const count = (st) => testCases.filter((c) => c.status === st).length;
const summary = { total: testCases.length, passed: count('passed'), failed: count('failed'), blocked: count('blocked'), warning: count('warning'), naDescoped: count('na') + count('warning') };

// ---- defects ----
const login = (url, email) => [`Open ${url}`, `Log in with ${email} and the shared beta test password`];
const defects = [
  { id: 59, severity: 'High', priority: 'High', story: 'PSM-12725', status: 'Withdrawn — not reproducible on 2026-11-18 21:55 UTC', jira: '', relates: 'PSM-12698 (assign mail to recipients of deactivated subscriptions)',
    title: '[Operator][Upload By Customer] Upload & Assign to a recipient whose store subscription is Unsubscribed fails with "Unauthorized access" and leaves the item unassigned',
    description: 'When a Customer has deactivated (Unsubscribed) a store subscription, an Operator of that store can no longer assign new mail to the subscription\'s recipient. The image uploads, but the assignment is refused, so the item stays in Assign Mail as pending. This blocks every PSM-12725 case that needs mail "assigned while deactivated".',
    steps: [...login('https://appbeta.postscanmail.com/login', 'qa.psm12707.a3@softxpertdev.com'),
      'Click SETTINGS → Account Settings → Manage Addresses (https://appbeta.postscanmail.com/settings/addresses)',
      'On "1950 W Corporate Way, Anaheim" (Store 6, PMB 30673) click "Deactivate this address" and confirm (account keeps its Albuquerque address)',
      'Open https://operatorbeta.postscanmail.com/ and log in with stephanie@softxpertdev.com and the shared beta operator password',
      'Click "Upload By Customer"', 'Search the recipient "QA12707 A3" (mailbox 30673) and select it',
      'Choose Envelope, add one envelope image and click "Upload & Assign"'],
    expected: 'The item is uploaded and assigned to "QA12707 A3" on the Unsubscribed Store 6 subscription (PSM-12698), so it can later be counted from the reactivation date (PSM-12725).',
    actual: 'Two toasts: "1 item was uploaded successfully." and "Unauthorized access – You are not authorized to perform this action. Please contact your administrator." The item (6184229 / barcode 859974) stays unassigned: assigned_user_alias_id NULL, assigned_at NULL, status 59; Assign Mail pending count 36 → 37.',
    environment: 'Beta – Operator https://operatorbeta.postscanmail.com/ (Store 6 PostScan Mail - Anaheim), Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome; 2026-11-18 14:24:59 UTC',
    reproducibility: 'Seen once on the secondary PC (14:24:59 UTC). Re-check on the primary PC 2026-11-18 21:55:27 UTC with account B 814110 (Store 6 Unsubscribed by the customer at 21:52:11): Upload & Assign succeeded — toast "Mail assigned to QA12707 A2 - 81475.", item 6184564 / 860309 assigned 21:55:26, POST /operations/actions/complete-assign → 200 (success, so no error uuid). Withdrawn.',
    tcs: 'Blocks TC-01, 03–08, 10, 11, 13, 16, 18, 21, 22, 24–28, 31, 32, 37 (X1 part), 38, 39, 41, 47 · AC-01, AC-02, AC-G02',
    tech: 'Item 6184229 / 859974, created 14:24:59 UTC, status 59. Store 6 subscription 467247 (account 814109) was subscription_status 6 (Unsubscribed, actor customer) from 14:21:46 to 14:57:43. Screenshot op_assign_PSM_12725_A_X1_while_unsubscribed_.png is on the secondary PC (not transferred).',
    shot: null },
  { id: 60, severity: 'Medium', priority: 'Normal', story: 'PSM-12725', status: 'Filed as live bug PSM-12768 (Medium, Amr Ibrahim mohamed)', jira: 'PSM-12768', relates: 'TC-30 (PSM-T38756)',
    title: '[Mailbox][API] A regular (non-admin) sub-user can read the account\'s billing data through usage-details',
    description: 'In the Mailbox UI a regular sub-user has no Billing & Subscription menu and the Usage Details URL redirects to the Inbox, but the API returns the whole account\'s usage and storage charges to the same user.',
    steps: [...login('https://appbeta.postscanmail.com/login', 'mollylgreene@softxpertdev.com (regular sub-user of account 377, Freedom Insurance Svcs)'),
      'Confirm SETTINGS has no "Billing & Subscription" entry', 'Open https://appbeta.postscanmail.com/settings/usage-details → you are sent to the Inbox',
      'In DevTools → Application → Local Storage copy auth_token', 'Send GET https://ml-api-beta.maillabs.com/api/v2/accounts/377/usage-details with header Authorization: Bearer <that token>'],
    expected: 'The API refuses the call (401/403) for a regular sub-user, matching the UI rule that only the owner and admin sub-users see billing.',
    actual: 'HTTP 200 with the account\'s usage-details (mail received, storage items and charges, next due charge) — the same payload the owner gets. The secondary PC also saw 200 on outstanding-fees and chargeable-storage-account-store-subscriptions.',
    environment: 'Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; 2026-11-18 21:40 UTC',
    reproducibility: 'Always (2/2: secondary PC and this run)',
    tcs: 'TC-30 (PSM-T38756) · REQ authorization (owner/admin only)',
    tech: 'Re-run 2026-11-18T22:01:46Z: usage-details, outstanding-fees and chargeable-storage-account-store-subscriptions → 200 (success, so no error uuid). GET /accounts/377/usage-details → 200 for tj@ (owner), testingmore@ and connectwithno@ (admins) and mollylgreene@ (regular). See 04_Execution/api/PSM-12725_API_Role_Matrix_Results.md (F-01).',
    shot: 'screenshots/TC-30_subuser_usage-details-direct-url.png' },
  { id: 61, severity: 'Low', priority: 'Low', story: 'PSM-12725', status: 'Filed as live bug PSM-12769 (Low, Amr Ibrahim mohamed)', jira: 'PSM-12769', relates: 'TC-42 (PSM-T38770), TC-43 (PSM-T38771)',
    title: '[Mailbox][Responsiveness] Usage Details labels break in the middle of words at tablet and mobile widths',
    description: 'On Settings → Billing & Subscription → Usage Details the row labels wrap inside words at 768px and 390px, which makes "Mail items in storage" and the other lines hard to read.',
    steps: [...login('https://appbeta.postscanmail.com/login', 'qa.psm12707.a3@softxpertdev.com'),
      'Resize the browser to 768 × 1024 (DevTools device toolbar)', 'Click SETTINGS → Billing & Subscription → Usage Details',
      'Look at the "Mail items in storage" card', 'Switch the viewport to 390 × 844 and look at all cards'],
    expected: 'Labels wrap between words ("Mail items in / storage") and stay readable; amounts on the same row.',
    actual: '768px: "Mail item / s in storag / e", "opened & s / canned". 390px: every label breaks mid-word ("scanne / d", "Additiona / l recipient / s"). No horizontal scroll; amounts are visible.',
    environment: 'Beta – Mailbox https://appbeta.postscanmail.com/settings/usage-details; Chromium (Playwright) 768×1024 and 390×844; 2026-11-18 21:39 UTC',
    reproducibility: 'Always (2/2 widths)', tcs: 'TC-42 (PSM-T38770), TC-43 (PSM-T38771)',
    tech: 'Looks like word-break: break-all (or a fixed narrow label column) on the Usage Details labels. No console errors related to the page.',
    shot: 'screenshots/TC-43_usage-details_390px.png' },
];
const notes = [
  ['F-02 (secondary PC)', 'Suspended account owner gets 400 code 9426 "This account store subscription is suspended." from usage-details (TC-19, TC-26). To confirm.'],
  ['F-03 (secondary PC)', 'usage-details of an inactive foreign account returns 401 "Account inactive" instead of 403 (TC-35). Low.'],
  ['F-04 (secondary PC)', 'usage-details for the large account 377 timed out once; retry 200 (TC-45).'],
  ['N-01 (secondary PC)', 'Business-rule refusals return HTTP 401: code 9433 (deactivating the only store) and 9431 (cancel Discard while unsubscribed). 400/422 would fit better.'],
  ['Q-TC37', 'storage_started_at stays NULL for items assigned before the close/deactivation (C0, X0), and last_renewal_date equals assigned_at until the first storage run. The test case expected assigned_at / R + free days (inferred). Charges are correct either way.'],
  ['Test-data incident', 'My Operator call POST /items/actions/local-pick-up {"ids":[6184567],"account_id":814110,"pick-up_by":"QA12707 A2"} ignored ids and picked up all 5 eligible Store 6 items of account B at 22:42:43 (operation 25, status 36). Reverted at 22:45:42 with revert-pickup (200): items back to status 60, storage_started_at kept, last_renewal_date reset to 22:45:36, the older items\' pending Discards removed. Wrong payload on my side, not a bug.'],
  ['1583 after resubscribe', 'The resubscribe created a new recipient-store row (542369) with Form 1583 status 0, so Discard/Shred were refused (403 code 123, uuid ff31b4e0-e3a0-11f1-b7ee-4989702891bf) until it was set to Accepted in Manager.'],
  ['Data', '325 items (6184236..6184560) were assigned to account A 16:02–16:07 UTC by stephanie@ — not from either QA session. The tester chose to keep using account A; all checks filter by item id.'],
];

// ---- write files ----
const W = (rel, s) => { const f = path.join(runDir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const story = {
  key: 'PSM-12725', title: SUMMARY, pageTitle: 'PSM-12725 execution report',
  lede: 'Beta execution of the 47 PSM-12725 cases (Zephyr cycle PSM-R7), continued on the primary PC from the secondary PC\'s log. Storage is checked through approved account-scoped Renew Storage runs, the Storage Renewal log, the DB and the Mailbox.',
  verdictNotes: [
    'Storage start rules work for what can be tested today: items with a pending Discard accrue nothing; a cancelled Discard resumes from the item\'s own start with no free-day reset; items assigned while the account was Closed restart from the Manager reopen (clock_source=storage_started_at); items assigned before the close keep their assignment date.',
    'D59 no longer reproduces, so the "assigned while the subscription was deactivated" cases ran on account B: such items get storage_started_at = the resubscribe time, accrue nothing while deactivated, get the full free period from the reactivation day, are billed with the next renewal, and get automatic Discard requests on a second customer deactivation. Live bugs filed: PSM-12768 (regular sub-user reads billing through the API) and PSM-12769 (Usage Details labels break mid-word).',
  ],
  acsTitle: 'Approved storage runs',
  acs: [['ok', 'Run 1 · 814109 @ 2026-12-18T15:00', 'uuid 9d5eec70-e396-11f1-a400-db0299ef9c90 — 325 items, none of the pending-Discard items'],
    ['ok', 'Run 2 · 814109 @ 2026-12-20T15:00', 'uuid 6bdfa1c0-e397-11f1-909d-3fd113494bc8 — X0 19 days, 859144 25 days from 11-26'],
    ['ok', 'Run 3 · 814105 @ 2026-12-04T22:00', 'uuid 4c421850-e398-11f1-9f9a-1dc1b5ad6883 — C1 from reopen (storage_started_at), C0/859136 from assigned_at']],
  bugLede: 'Bug ids continue the global sequence (D59 = D-01 from the secondary PC, now withdrawn). D60 = PSM-12768 and D61 = PSM-12769 are filed as live bugs.',
  blockers: [['Simulated dates', 'TC-10, TC-39', 'The second closure happens in real time before the simulated charged days', 'Real elapsed days or a developer-set date'],
    ['Account limits', 'TC-31, TC-22', 'Add Mailbox disabled for account B; the international account has one store', 'An account with a free mailbox slot / two stores'],
    ['Pickup completion', 'TC-24 (pickup part)', 'The Operator pickup API picks up all account items', 'Use the Operator UI Local Pickup flow'],
    ['No account S', 'TC-02, TC-19', 'Suspended account with a Closed subscription does not exist on beta', 'Developers or the tester prepare one'],
    ['No Operator Closed-Account Discard', 'TC-17 (X4 part)', 'Needs a PSM-12707 Discard on account A while deactivated', 'Re-run after D59'],
    ['After merge to master', 'TC-44, TC-45', 'Performance comparison', 'Tester approval after the merge']],
  areaRules: [['Functional', 'Functional'], ['DB', 'DB'], ['API', 'API'], ['Authorization', 'Authorization'], ['UI', 'UI'], ['Responsiveness|Mobile', 'Responsive / Mobile'], ['Performance', 'Performance']],
  areaOrder: ['Functional', 'DB', 'API', 'Authorization', 'UI', 'Responsive / Mobile', 'Performance'],
};
const runSummary = { title: `PSM-12725 – ${SUMMARY}`, date: '2026-11-18', run: { environment: 'beta', mode: 'sequential (primary PC, continued from the secondary PC)', targetUrl: 'https://appbeta.postscanmail.com/', history: [{ dir: runName }], story }, summary, testCases, defects };
W('run-summary.json', JSON.stringify(runSummary, null, 1));

const bugMd = (d) => `## D${d.id} — ${d.title}

**Title:** ${d.title}

**Description:** ${d.description}

**Steps To Reproduce:**
${d.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

**Expected Results:** ${d.expected}

**Actual Results:** ${d.actual}

**Attachments:** ${d.shot ? `\`${d.shot}\`` : 'see Technical Details'}

**Environments:** ${d.environment}

**Reproducibility:** ${d.reproducibility}
**Severity:** ${d.severity} · **Priority:** ${d.priority}
**Related Test Case(s) / Requirement(s):** ${d.tcs} · relates to ${d.relates}
**Technical Details:** ${d.tech}
**Status:** ${d.status}
`;
const list = `# PSM-12725 – bug list (updated ${runName})

| ID | Severity | Status | Jira | Title |
|---|---|---|---|---|
${defects.map((d) => `| D${d.id} | ${d.severity} | ${d.status} | ${d.jira || 'not filed'} | ${d.title} |`).join('\n')}

## Notes / findings to confirm (not bugs)
${notes.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}

---

${defects.map(bugMd).join('\n---\n\n')}`;
W('bugs/bug-list.md', list);
for (const d of defects) W(`bugs/reports/D${d.id}.md`, bugMd(d));
fs.mkdirSync(path.join(STORY, '05_Bugs'), { recursive: true });
fs.writeFileSync(path.join(STORY, '05_Bugs', 'bug-list.md'), list.replace(/`screenshots\//g, `\`04_Execution/${runName}/screenshots/`));

const row = (c) => `| ${c.id} | ${c.key} | ${({ passed: 'Pass', failed: 'Fail', blocked: 'Blocked', warning: 'Needs decision', na: 'Not run' })[c.status]} | ${c.lastUpdated} | ${c.steps[0].note.replace(/\|/g, '/')} |`;
W('report.md', `# PSM-12725 execution – ${runName}

Online report: ${ARTIFACT || '(published after this build)'}
Zephyr cycle: PSM-R7 · Environment: beta · Run: primary PC, continued from the secondary PC log (04_Execution/PSM-12725_Execution_Log.md)

**Totals:** ${summary.total} cases · ${summary.passed} Pass · ${summary.failed} Fail · ${summary.blocked} Blocked · ${summary.warning} needs decision · ${count('na')} Not run · bugs D59–D61 (none filed)

| TC | Zephyr | Status | Last updated | Evidence / note |
|---|---|---|---|---|
${testCases.map(row).join('\n')}

Bug list: bugs/bug-list.md
`);

// Zephyr results for this run's executed cases (TC-37 waits for the tester's decision; not-run cases untouched).
const zr = testCases.filter((c) => ['passed', 'failed', 'blocked'].includes(c.status)).map((c) => ({ key: c.key, status: ({ passed: 'Pass', failed: 'Fail', blocked: 'Blocked' })[c.status],
  comment: `${c.status === 'blocked' && /D59/.test(c.steps[0].note) && !/^Blocked by D59/.test(c.steps[0].note) ? 'Blocked by D59 (not filed). ' : ''}${c.status === 'failed' ? 'D61 = PSM-12769. ' : ''}${c.steps[0].note}`.slice(0, 1900) }));
W('zephyr-results.json', JSON.stringify(zr, null, 1));
console.log(JSON.stringify(summary), '| zephyr results:', zr.length);
