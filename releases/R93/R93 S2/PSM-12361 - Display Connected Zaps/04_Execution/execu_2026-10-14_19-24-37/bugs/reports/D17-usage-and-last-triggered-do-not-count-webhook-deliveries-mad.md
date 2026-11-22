# [PSM-12361][Mailbox][Zapier] Usage and Last Triggered do not count webhook deliveries made before about Oct 5, 2026

> **Status (2026-10-15):** Not a bug — Usage counting was deployed after those deliveries; new Zaps are counted correctly (confirmed 2026-10-15: Oct 15 Zaps show usage 2)

## Description
Usage should equal the webhook deliveries of each Zap. For 5 of 26 Zaps the developer dashboard shows successful deliveries that PostScan Mail does not count: deliveries up to Oct 4, 2026 12:17 UTC are missing, deliveries from Oct 5, 2026 14:53 UTC on are counted. The API itself returns usage_count 0/1 and last_dispatched_at null for these Zaps, so the data is short, not just the display.

Story: PSM-12361 (Display Connected Zaps) · Severity: Medium

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" in the left side menu
5. Scroll the settings side menu to the "Integrations" group and click "Zapier"
6. In the "Zapier Connections" table click "Details" on the "Abdelrhman Is Testing" row
7. Set "Status" to "All" and go to page 3: "Shred Mail Requested" (Created Sep 30, 2026 4:08 PM) shows Usage "N/A" and Last Triggered "N/A"
8. Open https://ml-api-beta.maillabs.com/developer-dashboard and log in (developer dashboard admin account)
9. Hover the left sidebar → Logs → "Automation Trigger" (https://ml-api-beta.maillabs.com/developer-dashboard/logs/automation-triggers)
10. Type 449 in "Subscription Id" and click "Get"; count the rows across pages
11. Repeat with Subscription Id 451, 450, 446 and 443

## Expected Results
Usage equals the delivery count: 449 → 28, 451 → 21, 450 → 6, 446 → 5, 443 → 4; Last Triggered equals the latest delivery.

## Actual Results
PostScan Mail shows N/A, N/A, N/A, N/A and "1 Usage"; Last Triggered is N/A for the first four. All dashboard rows are HTTP 200 "success".

## Attachments
- [devdash-192437-774c-s27-mailbox-details-all-p3.png](../screenshots/devdash-192437-774c-s27-mailbox-details-all-p3.png)
- [devdash-192437-774c-s27-devdash-sub-449.png](../screenshots/devdash-192437-774c-s27-devdash-sub-449.png)
- [devdash-192437-774c-s27-devdash-sub-451.png](../screenshots/devdash-192437-774c-s27-devdash-sub-451.png)
- [devdash-192437-774c-s27-devdash-deliveries-per-sub.log](../screenshots/devdash-192437-774c-s27-devdash-deliveries-per-sub.log)

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Account Owner abdelrhman@softxpertdev.com (account 600811); developer dashboard Automation Trigger logs
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37
