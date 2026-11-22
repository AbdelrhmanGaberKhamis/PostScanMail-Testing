# PSM-12725 – bug list (updated execu_20261118_2125_primary)

| ID | Severity | Status | Jira | Title |
|---|---|---|---|---|
| D59 | High | Withdrawn — not reproducible on 2026-11-18 21:55 UTC | not filed | [Operator][Upload By Customer] Upload & Assign to a recipient whose store subscription is Unsubscribed fails with "Unauthorized access" and leaves the item unassigned |
| D60 | Medium | Filed as live bug PSM-12768 (Medium, Amr Ibrahim mohamed) | PSM-12768 | [Mailbox][API] A regular (non-admin) sub-user can read the account's billing data through usage-details |
| D61 | Low | Filed as live bug PSM-12769 (Low, Amr Ibrahim mohamed) | PSM-12769 | [Mailbox][Responsiveness] Usage Details labels break in the middle of words at tablet and mobile widths |

## Notes / findings to confirm (not bugs)
- **F-02 (secondary PC):** Suspended account owner gets 400 code 9426 "This account store subscription is suspended." from usage-details (TC-19, TC-26). To confirm.
- **F-03 (secondary PC):** usage-details of an inactive foreign account returns 401 "Account inactive" instead of 403 (TC-35). Low.
- **F-04 (secondary PC):** usage-details for the large account 377 timed out once; retry 200 (TC-45).
- **N-01 (secondary PC):** Business-rule refusals return HTTP 401: code 9433 (deactivating the only store) and 9431 (cancel Discard while unsubscribed). 400/422 would fit better.
- **Q-TC37:** storage_started_at stays NULL for items assigned before the close/deactivation (C0, X0), and last_renewal_date equals assigned_at until the first storage run. The test case expected assigned_at / R + free days (inferred). Charges are correct either way.
- **Test-data incident:** My Operator call POST /items/actions/local-pick-up {"ids":[6184567],"account_id":814110,"pick-up_by":"QA12707 A2"} ignored ids and picked up all 5 eligible Store 6 items of account B at 22:42:43 (operation 25, status 36). Reverted at 22:45:42 with revert-pickup (200): items back to status 60, storage_started_at kept, last_renewal_date reset to 22:45:36, the older items' pending Discards removed. Wrong payload on my side, not a bug.
- **1583 after resubscribe:** The resubscribe created a new recipient-store row (542369) with Form 1583 status 0, so Discard/Shred were refused (403 code 123, uuid ff31b4e0-e3a0-11f1-b7ee-4989702891bf) until it was set to Accepted in Manager.
- **Data:** 325 items (6184236..6184560) were assigned to account A 16:02–16:07 UTC by stephanie@ — not from either QA session. The tester chose to keep using account A; all checks filter by item id.

---

## D59 — [Operator][Upload By Customer] Upload & Assign to a recipient whose store subscription is Unsubscribed fails with "Unauthorized access" and leaves the item unassigned

**Title:** [Operator][Upload By Customer] Upload & Assign to a recipient whose store subscription is Unsubscribed fails with "Unauthorized access" and leaves the item unassigned

**Description:** When a Customer has deactivated (Unsubscribed) a store subscription, an Operator of that store can no longer assign new mail to the subscription's recipient. The image uploads, but the assignment is refused, so the item stays in Assign Mail as pending. This blocks every PSM-12725 case that needs mail "assigned while deactivated".

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login
2. Log in with qa.psm12707.a3@softxpertdev.com and the shared beta test password
3. Click SETTINGS → Account Settings → Manage Addresses (https://appbeta.postscanmail.com/settings/addresses)
4. On "1950 W Corporate Way, Anaheim" (Store 6, PMB 30673) click "Deactivate this address" and confirm (account keeps its Albuquerque address)
5. Open https://operatorbeta.postscanmail.com/ and log in with stephanie@softxpertdev.com and the shared beta operator password
6. Click "Upload By Customer"
7. Search the recipient "QA12707 A3" (mailbox 30673) and select it
8. Choose Envelope, add one envelope image and click "Upload & Assign"

**Expected Results:** The item is uploaded and assigned to "QA12707 A3" on the Unsubscribed Store 6 subscription (PSM-12698), so it can later be counted from the reactivation date (PSM-12725).

**Actual Results:** Two toasts: "1 item was uploaded successfully." and "Unauthorized access – You are not authorized to perform this action. Please contact your administrator." The item (6184229 / barcode 859974) stays unassigned: assigned_user_alias_id NULL, assigned_at NULL, status 59; Assign Mail pending count 36 → 37.

**Attachments:** see Technical Details

**Environments:** Beta – Operator https://operatorbeta.postscanmail.com/ (Store 6 PostScan Mail - Anaheim), Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome; 2026-11-18 14:24:59 UTC

**Reproducibility:** Seen once on the secondary PC (14:24:59 UTC). Re-check on the primary PC 2026-11-18 21:55:27 UTC with account B 814110 (Store 6 Unsubscribed by the customer at 21:52:11): Upload & Assign succeeded — toast "Mail assigned to QA12707 A2 - 81475.", item 6184564 / 860309 assigned 21:55:26, POST /operations/actions/complete-assign → 200 (success, so no error uuid). Withdrawn.
**Severity:** High · **Priority:** High
**Related Test Case(s) / Requirement(s):** Blocks TC-01, 03–08, 10, 11, 13, 16, 18, 21, 22, 24–28, 31, 32, 37 (X1 part), 38, 39, 41, 47 · AC-01, AC-02, AC-G02 · relates to PSM-12698 (assign mail to recipients of deactivated subscriptions)
**Technical Details:** Item 6184229 / 859974, created 14:24:59 UTC, status 59. Store 6 subscription 467247 (account 814109) was subscription_status 6 (Unsubscribed, actor customer) from 14:21:46 to 14:57:43. Screenshot op_assign_PSM_12725_A_X1_while_unsubscribed_.png is on the secondary PC (not transferred).
**Status:** Withdrawn — not reproducible on 2026-11-18 21:55 UTC

---

## D60 — [Mailbox][API] A regular (non-admin) sub-user can read the account's billing data through usage-details

**Title:** [Mailbox][API] A regular (non-admin) sub-user can read the account's billing data through usage-details

**Description:** In the Mailbox UI a regular sub-user has no Billing & Subscription menu and the Usage Details URL redirects to the Inbox, but the API returns the whole account's usage and storage charges to the same user.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login
2. Log in with mollylgreene@softxpertdev.com (regular sub-user of account 377, Freedom Insurance Svcs) and the shared beta test password
3. Confirm SETTINGS has no "Billing & Subscription" entry
4. Open https://appbeta.postscanmail.com/settings/usage-details → you are sent to the Inbox
5. In DevTools → Application → Local Storage copy auth_token
6. Send GET https://ml-api-beta.maillabs.com/api/v2/accounts/377/usage-details with header Authorization: Bearer <that token>

**Expected Results:** The API refuses the call (401/403) for a regular sub-user, matching the UI rule that only the owner and admin sub-users see billing.

**Actual Results:** HTTP 200 with the account's usage-details (mail received, storage items and charges, next due charge) — the same payload the owner gets. The secondary PC also saw 200 on outstanding-fees and chargeable-storage-account-store-subscriptions.

**Attachments:** `04_Execution/execu_20261118_2125_primary/screenshots/TC-30_subuser_usage-details-direct-url.png`

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; 2026-11-18 21:40 UTC

**Reproducibility:** Always (2/2: secondary PC and this run)
**Severity:** Medium · **Priority:** Normal
**Related Test Case(s) / Requirement(s):** TC-30 (PSM-T38756) · REQ authorization (owner/admin only) · relates to TC-30 (PSM-T38756)
**Technical Details:** Re-run 2026-11-18T22:01:46Z: usage-details, outstanding-fees and chargeable-storage-account-store-subscriptions → 200 (success, so no error uuid). GET /accounts/377/usage-details → 200 for tj@ (owner), testingmore@ and connectwithno@ (admins) and mollylgreene@ (regular). See 04_Execution/api/PSM-12725_API_Role_Matrix_Results.md (F-01).
**Status:** Filed as live bug PSM-12768 (Medium, Amr Ibrahim mohamed)

---

## D61 — [Mailbox][Responsiveness] Usage Details labels break in the middle of words at tablet and mobile widths

**Title:** [Mailbox][Responsiveness] Usage Details labels break in the middle of words at tablet and mobile widths

**Description:** On Settings → Billing & Subscription → Usage Details the row labels wrap inside words at 768px and 390px, which makes "Mail items in storage" and the other lines hard to read.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login
2. Log in with qa.psm12707.a3@softxpertdev.com and the shared beta test password
3. Resize the browser to 768 × 1024 (DevTools device toolbar)
4. Click SETTINGS → Billing & Subscription → Usage Details
5. Look at the "Mail items in storage" card
6. Switch the viewport to 390 × 844 and look at all cards

**Expected Results:** Labels wrap between words ("Mail items in / storage") and stay readable; amounts on the same row.

**Actual Results:** 768px: "Mail item / s in storag / e", "opened & s / canned". 390px: every label breaks mid-word ("scanne / d", "Additiona / l recipient / s"). No horizontal scroll; amounts are visible.

**Attachments:** `04_Execution/execu_20261118_2125_primary/screenshots/TC-43_usage-details_390px.png`

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/settings/usage-details; Chromium (Playwright) 768×1024 and 390×844; 2026-11-18 21:39 UTC

**Reproducibility:** Always (2/2 widths)
**Severity:** Low · **Priority:** Low
**Related Test Case(s) / Requirement(s):** TC-42 (PSM-T38770), TC-43 (PSM-T38771) · relates to TC-42 (PSM-T38770), TC-43 (PSM-T38771)
**Technical Details:** Looks like word-break: break-all (or a fixed narrow label column) on the Usage Details labels. No console errors related to the page.
**Status:** Filed as live bug PSM-12769 (Low, Amr Ibrahim mohamed)
