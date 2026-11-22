# PSM-12437 — Bug list

Run: execu_2026-11-04_17-16-14 (beta, parallel). Filed: PSM-12630 (D53, verified fixed 2026-11-05), PSM-12631 (D51, live), PSM-12636 (D50, live). Template order: Title / Description / Steps To Reproduce / Expected Results / Actual Results / Attachments / Environments + extras.

| ID | Title | Severity | Priority | Scope | Related TC | Jira | Status |
|---|---|---|---|---|---|---|---|
| D49 | [Operator][Reports] "New Items After Closing" header wraps onto two lines at 1440 px and the gap between the lines is not clickable | Low | Low | Story | PSM-T38209 TC-06 | — | Withdrawn — all header columns in the system wrap the same way (user) |
| D52 | [Operator][Reports] Closed Accounts report loads slowly: accounts API up to 14 s (and 96–131 s under load), over the 5 s target | Medium | Medium | Story | PSM-T38262 TC-60 | — | Deferred — ignore for now (user) |
| D53 | [Operator][Reports] The 0 in "New Items After Closing" is darker than the Figma and system grey | Low | Low | Story | PSM-T38247 TC-44 | [PSM-12630](https://softxpert.atlassian.net/browse/PSM-12630) | Filed — verified FIXED on beta 2026-11-05 |
| D50 | [Operator][Reports] Closed Accounts search is not applied after clearing with the "×" button (the grid stays unfiltered) | Medium | Medium | Outside story | PSM-T38245 TC-42 | [PSM-12636](https://softxpert.atlassian.net/browse/PSM-12636) | Filed (live bug, Low) — Ctrl+V paste after × not applied |
| D51 | [Operator][API] Requests API exposes customers' 2FA secrets (created_by.two_fa_secret) to the Operator portal | High | High | Outside story | PSM-T38222 TC-19 | [PSM-12631](https://softxpert.atlassian.net/browse/PSM-12631) | Filed (live bug) |

**Known / not new (not drafted):** carrier logos ERR_BLOCKED_BY_ORB (= D43, withdrawn earlier), Reopen Account 422 for an invalid stored email (= D41, withdrawn earlier), invalid token → 404 (accepted on PSM-12088), WebSocket console error on logout (= D46). Observations: reopened suspended account stays Suspended (expected, user); 403 on plan-subscriptions when the reopened profile loads; empty search parameter → 422 at API level (the UI omits it); sort carets show ▼ for ascending (app-wide).

## D49 — [Operator][Reports] "New Items After Closing" header wraps onto two lines at 1440 px and the gap between the lines is not clickable

**Title:** [Operator][Reports] "New Items After Closing" header wraps onto two lines at 1440 px and the gap between the lines is not clickable

**Description:** In Reports → Closed Accounts the new column header does not fit its 140 px column at a 1440 px window, so it wraps ("New Items After / Closing"). Figma 1965-1010 shows the header on one line, and the Technical Document (PSM-12438) says to widen the count column if the new header wraps. A click between the two text lines hits the parent cell and does not sort.

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/ in a 1440 × 900 browser window
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Click "Reports" in the top menu, then "Closed Accounts" in the left menu (https://operatorbeta.postscanmail.com/reports/closed-accounts)
4. Look at the "New Items After Closing" header
5. Click in the middle of the header cell, between the two text lines

**Expected Results:** The header is on one line (as in Figma 1965-1010; tech doc: widen the column if it wraps) and clicking anywhere on it sorts the column.

**Actual Results:** The header shows on 2 lines (cell 140 px wide, 41 px high). A click at the cell middle (5 px gap between the lines) does nothing; only a click on the text sorts.

**Attachments:** [tc06-header-wraps-1440.png](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/ui-171614-ceae/screenshots/tc06-header-wraps-1440.png), [tc43-ui-check-actual.png](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/ui-171614-ceae/screenshots/tc43-ui-check-actual.png), [tc43-ui-check-baseline.png](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/ui-171614-ceae/screenshots/tc43-ui-check-baseline.png), [tc06-header.log](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/ui-171614-ceae/logs/tc06-header.log)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-04 UTC

**Reproducibility:** Always

**Severity:** Low

**Priority:** Low

**Related Test Case(s) / Requirement(s):** PSM-T38209 (TC-06) — REQ-03

**Technical Details:** Header cell 140 px, 2 line boxes (304–319 / 324–339 px); click hit-test lands on the parent div. Same wrap on mobile cards (375 px).

**Suggested Assignee / Caused By:** Nada Rabea (developer on PSM-12438 Technical Document / PSM-12439 Development) — confirm before filing.

---

## D52 — [Operator][Reports] Closed Accounts report loads slowly: accounts API up to 14 s (and 96–131 s under load), over the 5 s target

**Title:** [Operator][Reports] Closed Accounts report loads slowly: accounts API up to 14 s (and 96–131 s under load), over the 5 s target

**Description:** The Closed Accounts grid request (with the new new_items_after_closing_count and sort 183) is intermittently slow on beta. With no other test load the first load took 14.3 s; while several sessions used beta it took 96–131 s. The same request from a script took about 2.2 s a few minutes later, so the delay is intermittent (gap analysis risk R-02: the added count subquery on the shared accounts query). Target ≤ 5 s is an assumed target.

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Click "Customers" in the top menu, then "Reports" and "Closed Accounts" in the left menu (https://operatorbeta.postscanmail.com/reports/closed-accounts)
4. Open DevTools > Network and look at GET https://ml-api-beta.maillabs.com/api/v2/service-sites/101/accounts?…&with_items_count=1&sort_by=125…
5. Press F5 three times and note the request times
6. Click the "New Items After Closing" header text twice, then type "mona" in "Mailbox or Name"

**Expected Results:** The report and each sort/search show results within 5 s (assumed target).

**Actual Results:** First load 14.3 s (request 13.97 s, waiting for the first byte 13.8 s); F5 5.5 / 3.8 / 3.0 s; search "mona" with the sort 5.37 s. During the parallel run: 96 s, 101 s and 131 s for the first page. Customers list sort 5.02 s.

**Attachments:** [tc60-closed-accounts-loaded.png](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/perf-171614-ceae/screenshots/tc60-closed-accounts-loaded.png), [tc60-nav.log](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/perf-171614-ceae/logs/tc60-nav.log), [tc60-reload.log](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/perf-171614-ceae/logs/tc60-reload.log), [tc62-search.log](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/perf-171614-ceae/logs/tc62-search.log), [fu-tc61-ca-1.log](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/api-171614-ceae/logs/fu-tc61-ca-1.log)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-04 UTC

**Reproducibility:** Intermittent (4 of 7 loads over target) (candidate — confirm before filing)

**Severity:** Medium

**Priority:** Medium

**Related Test Case(s) / Requirement(s):** PSM-T38262 (TC-60) — REQ-05

**Technical Details:** GET /api/v2/service-sites/101/accounts?filter_account_statuses[]=0&filter_subscription_statuses[]=5&filter_item_last_statuses[]=60,4,8,70&with_items_count=1&with_latest_account_store_subscription=1&page=1&sort_by=125&sort_order=asc → 200 in 13,972 ms (TTFB 13,813 ms); API-only 2.1–2.5 s at 15:58 UTC.

**Suggested Assignee / Caused By:** Nada Rabea (developer on PSM-12438 Technical Document / PSM-12439 Development) — confirm before filing.

---

## D53 — [Operator][Reports] The 0 in "New Items After Closing" is darker than the Figma and system grey

**Title:** [Operator][Reports] The 0 in "New Items After Closing" is darker than the Figma and system grey

**Description:** A 0 count is drawn as the normal dark text (#212529) at 45% opacity, which shows as #9B9D9F. Figma 1965-1010 shows a lighter grey (~#BDC1C6), and the Operator app's existing neutral grey for empty values is #C5C5C5 (e.g. "N/A" in the Customers list ID Verification column).

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Click "Reports" in the top menu, then "Closed Accounts" in the left menu (https://operatorbeta.postscanmail.com/reports/closed-accounts)
4. Type 22446 in "Mailbox or Name" (row "Mina Kim", New Items After Closing = 0)
5. Compare the 0 with Figma 1965-1010 (https://www.figma.com/design/oyfuaFqDlZ72OASHFyjsXu/PSM-Operator-web?node-id=1965-1010) and with "N/A" in Customers (https://operatorbeta.postscanmail.com/customers)

**Expected Results:** The 0 uses the light grey from Figma / the system neutral grey (~#BDC1C6 / #C5C5C5).

**Actual Results:** The 0 shows as #9B9D9F (color rgb(33,37,41), opacity 0.45).

**Attachments:** [tc44-22446-zero-grey.png](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/ui-171614-ceae/screenshots/tc44-22446-zero-grey.png), [tc43-ui-check-baseline.png](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/ui-171614-ceae/screenshots/tc43-ui-check-baseline.png), [tc44-retest-customers.png](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/orchestrator-retest/screenshots/tc44-retest-customers.png), [tc44-grey-survey.log](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/orchestrator-retest/logs/tc44-grey-survey.log)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-04 UTC

**Reproducibility:** Always (candidate — confirm before filing)

**Severity:** Low

**Priority:** Low

**Related Test Case(s) / Requirement(s):** PSM-T38247 (TC-44) — REQ-04, AC-G08

**Technical Details:** Class new-items-after-closing-zero: color rgb(33,37,41), opacity 0.45 → effective #9B9D9F. System neutral: .id-verification-neutral rgb(197,197,197).

**Suggested Assignee / Caused By:** Nada Rabea (developer on PSM-12438 Technical Document / PSM-12439 Development) — confirm before filing.

---

## D50 — [Operator][Reports] Closed Accounts search is not applied after clearing with the "×" button (the grid stays unfiltered)

**Title:** [Operator][Reports] Closed Accounts search is not applied after clearing with the "×" button (the grid stays unfiltered)

**Description:** After the search box is cleared with its "×" button, the next search term is not sent to the server, so the grid keeps showing all closed accounts under a typed mailbox number. An operator could act on the wrong row. Reproduced by two sessions (same term typed again; a pasted term).

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Click "Reports" in the top menu, then "Closed Accounts" in the left menu (https://operatorbeta.postscanmail.com/reports/closed-accounts)
4. Type 20666 in "Mailbox or Name" → the grid shows only 20666
5. Click the "×" in the search box → the full list loads
6. Type 20666 again (or paste "Mina Kim")

**Expected Results:** A new request with filter_full_name_or_mailbox_number=20666 is sent and only 20666 is shown.

**Actual Results:** No request is sent; the grid stays unfiltered (20 rows, "1 - 20 of 76") while the box shows "20666". Typing a different term key by key works.

**Attachments:** [tc42-375-search-after-X-clear-not-applied.png](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/responsive-171614-ceae/screenshots/tc42-375-search-after-X-clear-not-applied.png), [tc42-375-search-20666-not-applied.png](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/responsive-171614-ceae/screenshots/tc42-375-search-20666-not-applied.png), [tc42-search-requests-timeline.log](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/responsive-171614-ceae/logs/tc42-search-requests-timeline.log), [defect-search-after-clear-not-applied-repro2.png](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/counts-171614-ceae/screenshots/defect-search-after-clear-not-applied-repro2.png), [defect-search-after-clear-requests.log](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/counts-171614-ceae/logs/defect-search-after-clear-requests.log)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-04 UTC

**Reproducibility:** 5/5 (two sessions)

**Severity:** Medium

**Priority:** Medium

**Related Test Case(s) / Requirement(s):** PSM-T38245 (TC-42) — REQ-03 — outside PSM-12437 scope

**Technical Details:** The × clear sets the model without going through the debounced distinct search stream, so the same next value is dropped (distinctUntilChanged). 2/2 + 3/3 reproductions.

**Suggested Assignee / Caused By:** not from this story — please choose (Operator Closed Accounts / API team) — confirm before filing.

---

## D51 — [Operator][API] Requests API exposes customers' 2FA secrets (created_by.two_fa_secret) to the Operator portal

**Title:** [Operator][API] Requests API exposes customers' 2FA secrets (created_by.two_fa_secret) to the Operator portal

**Description:** The operations list used by Mail → Requests returns the full customer user object in created_by, including two_fa_secret. Anyone with Operator access (or anyone who captures the response) can generate those customers' 2FA codes. Seen in the Discard and Open & Scan queues.

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. The Requests page opens (https://operatorbeta.postscanmail.com/mail/requests/all)
4. Open DevTools > Network and select GET https://ml-api-beta.maillabs.com/api/v2/service-sites/101/operations?…status_ids[]=9&status_ids[]=11 (Discard queue)
5. In the response look at data.data[].created_by

**Expected Results:** User objects sent to the Operator portal never include authentication secrets (two_fa_secret, password or token data).

**Actual Results:** Every created_by object contains two_fa_secret; 5 of 20 (re-check) and 10 of 20 / 24 on the queue pages had a real non-null secret next to enabled_2fa_types.

**Attachments:** [tc19-queue-60.json](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/discard-171614-ceae/logs/tc19-queue-60.json), [tc19-queue-61.json](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/discard-171614-ceae/logs/tc19-queue-61.json), [sec-2fa-secret-recheck.log](../04_Execution/execu_2026-11-04_17-16-14/db-checks/sec-2fa-secret-recheck.log), [tc19-discard-queue.png](../04_Execution/execu_2026-11-04_17-16-14/browser-sessions/discard-171614-ceae/screenshots/tc19-discard-queue.png)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-04 UTC

**Reproducibility:** Always

**Severity:** High

**Priority:** High

**Related Test Case(s) / Requirement(s):** PSM-T38222 (TC-19) — AC-G01, AC-16 — outside PSM-12437 scope

**Technical Details:** GET /api/v2/service-sites/{site}/operations — the created_by relation serializes the full user model (hide two_fa_secret). Secret values were redacted in the saved evidence.

**Suggested Assignee / Caused By:** not from this story — please choose (Operator Closed Accounts / API team) — confirm before filing.
