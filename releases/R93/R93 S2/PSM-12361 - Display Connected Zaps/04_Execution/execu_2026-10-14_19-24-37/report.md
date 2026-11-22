# Run report — execu_2026-10-14_19-24-37

**PSM-12361 Display Connected Zaps** · Environment: beta · Login: fresh

**Full execution report (online) — all 53 cases, latest status:** https://claude.ai/artifact/QZKvGCvLjwPgeWQST5Eyyr
- Mode: parallel, 6 executors (16:24–17:19 UTC); retry run execu_2026-10-14_20-13-39 for the outage-hit cases.
- Bug list: [bugs/bug-list.md](./bugs/bug-list.md) · Bug reports: [bugs/reports/](./bugs/reports/) · Dashboard: [extent-report.html](./extent-report.html) · JSON: [run-summary.json](./run-summary.json)


## Tally
**40 pass / 6 fail / 6 blocked**, 1 descoped (of 53) — updated 2026-10-15 after the fix re-test. FLAKY: 0. NEEDS-USER: 0.

## All cases (latest status)
| # | Result | Case | Note |
|---|---|---|---|
| 1 | PASS | check that user should view the Connected Zaps section when the customer account is active and authenticated | tj@ (account 377): Connected state, counters 4/3/3/1 and table visible |
| 2 | PASS | check that user should view the Connected Zaps section when the customer account is suspended | Suspended account guyst.victor@: Zapier Connections and Details visible |
| 3 | PASS | check that the system should redirect an unauthenticated user to login when opening a Zapier Details URL | Logged out: Details URL redirects to /login, no Zap API call |
| 4 | DESCOPED | check that the system should log the user out after session timeout on the Zap Details page | Descoped: session timeout not required (user, 2026-10-14) |
| 5 | PASS | check that the system should block a Regular Sub-user from opening a Zap Details URL | Regular Sub-user support@ is redirected to /mail/inbox; no Zap data (client-side guard, no 401) |
| 6 | PASS | check that the system should display only sub-users who have at least one published Zap | Only testingmore@ (1), Molly Greene (2), tj@ (1) listed |
| 7 | PASS | check that the system should not display sub-users who have no Zapier connection | support@ (no connection) not listed |
| 8 | PASS | check that the system should display each sub-user with a published Zap in a separate row | One row per user |
| 9 | PASS | check that the system should display the name, email, Connected Zaps count and Details for each listed sub-user | Name, email, count, Details shown (plus Last Connected On; 4th column header empty) |
| 10 | PASS | check that the system should show a Connected Zaps count that includes only the Zaps of that sub-user | Row count = Details Total = listed Zaps; 1+2+1 = 4 |
| 11 | BLOCKED | check that the system should still display a sub-user with published Zaps after their Zapier connection is revoked | Test data: no sub-user with published Zaps whose connection is revoked (revoked@ has 0 Zaps) |
| 12 | PASS | check that user should open the sub-user Zap details when clicking "Details" | Details opens /zapier/155852 with Molly Greene header |
| 13 | PASS | check that the system should not display an incorrect Connected Zaps count when a connection exists with no Zaps | connectwithno@ (connection, no Zaps) not listed; counters unaffected |
| 14 | PASS | check that the system should not display a deleted mailbox or its Zaps in the Zapier integration | Deleted user 776685 not listed (API 404 "User deleted") |
| 15 | BLOCKED | check that the system should keep the deleted mailbox Zap and usage history in the developer dashboard | Deleted mailbox 776685 (subscription 1231) never delivered a webhook — nothing to verify; creation request logs are retained |
| 16 | PASS | check that the system should display all Zaps connected to the selected user Zapier connection | 26 Zaps across 6 pages = Total Zaps |
| 17 | PASS | check that the system should display multiple Zaps from the same connection as separate rows | 7 "New Mail Received" rows listed separately |
| 18 | PASS | check that the system should show a Total Zaps count equal to all Zaps of the selected user | Total 26 = listed = row count |
| 19 | PASS | check that the system should include Active and Disabled Zaps in the Total Zaps count | 26 = 5 Active + 21 Disabled |
| 20 | PASS | check that the system should not display Zaps belonging to other PostScan Mail users | Each Zap id belongs to exactly one user |
| 21 | FAIL | check that the system should not expose another account user Zap details via the Details URL | API 404, no leak; page renders a broken empty shell — known PSM-12489 |
| 22 | FAIL | check that the system should not expose another user details when the user ID in the Details URL is changed within the same account | Random IDs: API 404, broken empty shell — known PSM-12489 |
| 23 | PASS | check that the system should display the Zap name or trigger name for each Connected Zap | All 26 rows show the trigger name |
| 24 | FAIL | check that the system should display Created On in MM/DD/YYYY HH:MM AM/PM format | Shows "Oct 13, 2026 / 4:40 PM", not MM/DD/YYYY HH:MM AM/PM (D16) |
| 25 | FAIL | check that the system should display Last Triggered in MM/DD/YYYY HH:MM AM/PM format | Same format problem on all 6 triggered values (D16) |
| 26 | PASS | check that the system should display a clear empty value for Last Triggered when a Zap was never triggered | 20 never-triggered Zaps show "N/A" |
| 27 | FAIL | check that the system should display the Usage value as the number of webhook deliveries for each Zap | 21 of 26 match; 5 Zaps miss deliveries before ~Oct 5 (D17) |
| 28 | PASS | check that the system should sort Zaps from newest to oldest | Newest to oldest across 6 pages |
| 29 | PASS | check that user should filter Zaps by "All" status | All: 26 across 6 pages |
| 30 | PASS | check that user should filter Zaps by "Active" status | Active: 5 |
| 31 | PASS | check that user should filter Zaps by "Disabled" status | Disabled: 21 across 5 pages |
| 32 | PASS | check that user should navigate between pages of the Zap list | Next/Previous: no duplicates or skips |
| 33 | PASS | check that user should return to the Zapier page using the breadcrumb on the Details page | Breadcrumb returns to the Zapier page |
| 34 | PASS | check that the system should keep the user on the Zap Details page after refreshing the browser | Reload keeps the page and data (identity issue on direct URL load: D20) |
| 35 | PASS | check that the system should display "Active" for a Zap that is turned on in Zapier | Active label + green icon |
| 36 | BLOCKED | check that the system should display "Disabled" when the Zap is turned off or unsubscribed in Zapier | Needs Zapier sign-in to turn a Zap off (pending from the user) |
| 37 | BLOCKED | check that the system should not change other Zaps status when one Zap on the same connection is disabled | Needs Zapier sign-in to turn a Zap off (pending from the user) |
| 38 | PASS | check that manager should view the Connected Zaps of the customer account when remotely logged in | Manager remote: customer Zaps visible |
| 39 | PASS | check that the system should keep the Connected Zaps associated with the accessed customer account during manager remote login | Data = customer account 600811 (26/1/5/21) |
| 40 | PASS | check that operator should not see Zapier or Connected Zaps when remotely logged into a customer account | Operator: Integrations shows only Developer API |
| 41 | PASS | check that the system should block operator from opening the Zapier page and Zap Details URLs when remotely logged in | Operator: Zapier page and Details URLs redirect to inbox; no Zap API call |
| 42 | PASS | check that manager should still see the mailboxes that had Zaps when remotely logged into a closed account | Closed account: 2 mailboxes with Zaps listed |
| 43 | PASS | check that the system should show all Zaps of a closed account as "Disabled" | Closed account: all 3 Zaps Disabled |
| 44 | FAIL | check that the system should show the Zapier connection as "Revoked" for a closed account | Closed account shows green "Connected", Details no badge (D18) |
| 45 | PASS | check that the system should display the Connected Zaps section UI correctly | Layout aligned, no overlaps |
| 46 | PASS | check that the system should display the Zap Details page UI correctly | Layout aligned; status icons match |
| 47 | FAIL | check that the system should display correct English text on the Connected Zaps and Zap Details pages | PSM-12490 labels; subtitle always "Active Zaps" (D22); "Created on" capitalisation (D23) |
| 48 | BLOCKED | check that the system should display the Connected Zaps section matching the Figma design | Figma API rate-limited (HTTP 429, Retry-After ~4.4 days) |
| 49 | BLOCKED | check that the system should display the Zap Details page matching the Figma design | Figma API rate-limited (HTTP 429, Retry-After ~4.4 days) |
| 50 | FAIL | check that the system should display the Connected Zaps and Zap Details pages responsively on desktop resolutions | Zapier page OK; Details list clipped at 1366/1280, Usage hidden (D19) |
| 51 | FAIL | check that the system should display the Connected Zaps and Zap Details pages responsively on tablet | Tablet layout adapts; "Zapier Connections" label overflows its card at 1024 (D21) |
| 52 | PASS | check that the system should display the Zap Details table correctly in mobile view | Mobile Details fits, no page scroll (re-run after the outage) |
| 53 | PASS | check that user should use the status filter in mobile view | Mobile filter Active/Disabled/All works |

## Bugs (status 2026-10-15)
- **D16** (Medium) Created On and Last Triggered dates are not in MM/DD/YYYY HH:MM AM/PM format — **Accepted**
- **D17** (Medium) Usage and Last Triggered do not count webhook deliveries made before about Oct 5, 2026 — **Not a bug**
- **D18** (Medium) Closed account shows the Zapier connection as "Connected" instead of "Revoked" — **Accepted**
- **D19** (Medium) Zap Details list is cut off at 1280 and 1366 px: the Usage column is hidden and cannot be scrolled to — **Fixed**
- **D20** (Medium) Zap Details page opened by URL loses the mailbox name, email and avatar — **Fixed**
- **D21** (Low) "Zapier Connections" counter label overflows its card at 1024 px — **Accepted**
- **D22** (Low) Zap Details subtitle always says "Active Zaps" whatever the Status filter — **Fixed**
- **D23** (Low) Inconsistent capitalisation: "Created on" vs "Last Connected On" / "Last Triggered" — **Fixed**
- **D24** (Low) Developer dashboard "Old Mongo" toggle returns HTTP 500 on every log page — **Out of scope**
- Already filed: PSM-12489 still hit (21, 22); PSM-12490 looks fixed

## Environment
- Beta API ml-api-beta.maillabs.com unreachable from this machine 16:39–~17:10 UTC (possibly rate-limit after heavy dashboard traffic); affected cases re-run in execu_2026-10-14_20-13-39.
- Figma API HTTP 429 with Retry-After ≈ 4.4 days.

## Observations (not counted)
- Zap list API sends each Zap's Zapier webhook URL (hooks.zapier.com/…) to the browser — security review suggested.
- Developer dashboard Api Request log shows full Bearer JWTs in plain text (internal tool) — security review suggested.
- 14 of 21 "Disabled" Zaps are deleted in Zapier (deleted_at set) but still listed/counted — product to confirm.
- No empty-state message when a filter returns 0 Zaps; 4th column of "Zapier Connections" has no header.
- During the API outage the connected account's Zapier page showed the not-connected "Connect with Zapier" screen with an error toast — unconfirmed, could prompt needless reconnects.
- D13 (PSM-12352, Operator opens Zapier by direct URL) did NOT reproduce in case 41 — may be fixed; re-check on PSM-12352.
