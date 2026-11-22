Target: https://appbeta.postscanmail.com/login
Type: Zephyr PSM-12361 — Display Connected Zaps
env: beta
Source: zephyr/PSM-12361_Display_Connected_Zaps_Zephyr.csv (scenario names = Zephyr case names, keep them verbatim in the report)

> App facts (verified 2026-10-14): Mailbox login https://appbeta.postscanmail.com/login (Email + Password, "Log in"); after login an "Account Security" 2FA popup (click Cancel — never enable 2FA) and a "Share Your Feedback" popup (close with X) may appear. Zapier page: SETTINGS → Integrations → Zapier = https://appbeta.postscanmail.com/settings/integrations/zapier . Connected state shows counters (Total Zaps / Zapier Connections / Active Zaps / "Disable Zaps") and a "Zapier Connections" table (Mailboxes / Connected Zaps / Last Connected On / Details). "Details" opens /settings/integrations/zapier/{userId}: breadcrumb "Zapier / <name>", counters, a "Status" <select> filter (All / Active / Disabled, default Active), and a Connected Zaps list (Connected Zaps / Created on / Last Triggered / Status / Usage), 5 rows per page with numbered pages. Zap rows are NOT HTML <table> rows — read them from page text or by role. Data API: GET ml-api-beta.maillabs.com/api/v2/accounts/{accountId}/automation-trigger-subscriptions[...]/summary|users/{userId}.
> Accounts (all Mailbox passwords 12345678 — never print them): abdelrhman@softxpertdev.com = account 600811, user 577211, 1 Zapier user with 26 Zaps (5 Active / 21 Disabled). tj@softxpertdev.com = account 377 (owner): Zapier users listed = "testing zapier" testingmore@ (user 776684, 1 Zap), Molly Greene mollylgreene@ (user 155852, 2 Zaps), Thomas Ferguson tj@ (user 465, 1 Zap); totals 4 / 3 connections / 3 active / 1 disabled. Same account: connectwithno@ ("connect no zaps", a Zapier connection with NO Zaps), support@ (Regular Sub-user, no connection), testingmore1@ ("testing zapier1", mailbox Active = No). Manage Mailboxes page: SETTINGS → Account Settings → Manage Mailboxes.
> Known bugs already filed (if a scenario hits them, the verdict is still FAIL, but cite the key instead of raising a new defect): PSM-12489 (Details URL for a user outside the account renders a broken empty page instead of not-found), PSM-12490 ("Disable Zaps" label and "4 Usage" values), D1 (Remote Login sometimes stalls on the Mailbox login page — if it stalls, wait 30 s, then try Remote Login once more before calling it). Displayed times follow the account's time zone (not a defect by itself).
> Known console noise (record, do not raise): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, HelpScout Beacon init failure.
> SAFETY: read-only. Never click "Connect with Zapier", never sign in to Zapier, never turn Zaps on/off, never add/edit/delete mailboxes, users, roles or account settings, never close or reopen accounts.
> RETRY RUN after the beta API outage (16:39–~17:10 UTC). Keep traffic LIGHT: at least ~3 s between page loads, no polling loops, at most ~40 page loads in total. The outage may have been a rate-limit/IP block caused by heavy test traffic — if ml-api-beta stops answering again, stop immediately and report BLOCKED (do not retry in a loop).
> Developer dashboard: https://ml-api-beta.maillabs.com/developer-dashboard (dev_dashboard handle). Automation Trigger logs: https://ml-api-beta.maillabs.com/developer-dashboard/logs/automation-triggers (filter "Subscription Id" → Get; each row = one webhook delivery). Logs › Request › User Request / Api Request filter by user_id. Strictly read-only — NEVER touch "Delete All Logs" or any delete/resend control.
> Manager remote login: https://managerbeta.postscanmail.com/ (manager_super_admin) → Customers → search → click the customer name → green "Remote Login" (new tab). Never click Close / Close Account / Reopen Account.

## Scenario 15: check that the system should keep the deleted mailbox Zap and usage history in the developer dashboard
1. Known from the first attempt: the deleted mailbox is user 776685 in account 377 (missing from Manage Mailboxes; PSM API returns 404 "User deleted"). Dev dashboard User Request logs for user_id=776685 show activate → oauth authorize (15:57:56 UTC) → logout; Api Request logs show api/v2/webhooks/automation calls at 15:58:09 and 15:58:22 UTC.
2. In the dev dashboard open Logs › Request › Api Request for 2026-10-14 15:55–16:05 UTC and open the two api/v2/webhooks/automation entries; record the subscription id(s) created for user 776685.
3. In Automation Trigger logs filter by that subscription id; record whether any delivery/usage history exists.
4. Verdict: PASS if the deleted mailbox's Zap/usage history is still present in the dashboard; FAIL if it was removed; if the deleted mailbox never had any delivery, report BLOCKED with reason "test data: deleted mailbox never delivered a webhook" but include what history (subscription/request logs) IS retained.

## Scenario 44 (evidence retake): check that the system should show the Zapier connection as "Revoked" for a closed account
1. Manager remote-login into the closed account sp_ashworth@softxpert.com (customer 178) — banner "Closed Customer Account | Read-Only Access".
2. Open SETTINGS → Integrations → Zapier: screenshot the status badge next to the "Zapier" title (expected "Revoked").
3. Open Details for users 228 and 229: screenshot the header area where the connection badge appears.
4. Verdict per the observed badge (first attempt found a green "Connected" badge on the Zapier page and no badge on Details = FAIL).

## Scenario B (bug evidence, not a Zephyr case): Details page loses the mailbox identity on direct load
1. Log in as abdelrhman@softxpertdev.com. Open https://appbeta.postscanmail.com/settings/integrations/zapier, wait 5 s.
2. Enter https://appbeta.postscanmail.com/settings/integrations/zapier/577211 in the address bar (full load), wait 8 s. Record breadcrumb text, avatar text, name, email. Screenshot.
3. Repeat steps 1–2 two more times (3 attempts total) and record how many show "Zapier /" + avatar "57" + no name/email.

## Scenario C (bug evidence, not a Zephyr case): Usage column hidden at narrow desktop widths
1. On Details 577211 with Status "All", set the viewport to 1280x720, 1366x768 and 1440x900 in turn.
2. For each: screenshot and record whether the "Usage" header is inside the visible table area (compare its bounding box with .connections-table clientWidth / scrollWidth and overflow-x).
