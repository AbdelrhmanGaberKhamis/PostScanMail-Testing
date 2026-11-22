# [PSM-12361][Mailbox][Zapier] Created On and Last Triggered dates are not in MM/DD/YYYY HH:MM AM/PM format

> **Status (2026-10-15):** Accepted — Open

## Description
PSM-12361 requires Created On and Last Triggered in MM/DD/YYYY HH:MM AM/PM. The Zap Details list shows the month name, the day without zero padding and the time on a second line, e.g. "Oct 13, 2026" / "4:40 PM". None of the 26 Created On values and none of the 6 Last Triggered values match.

Story: PSM-12361 (Display Connected Zaps) · Severity: Medium

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" in the left side menu
5. Scroll the settings side menu to the "Integrations" group and click "Zapier"
6. In the "Zapier Connections" table click "Details" on the "Abdelrhman Is Testing" row
7. Set the "Status" dropdown to "All"
8. Read the "Created on" and "Last Triggered" cells of the first row ("Item Picked Up")

## Expected Results
Created on "10/13/2026 04:40 PM", Last Triggered "10/13/2026 05:20 PM" (MM/DD/YYYY HH:MM AM/PM).

## Actual Results
Created on "Oct 13, 2026" over "4:40 PM"; Last Triggered "Oct 13, 2026" over "5:20 PM". Format is MMM D, YYYY + h:mm AM/PM on two lines, no zero padding.

## Attachments
- [details-192437-774c-s24-created-on-format-dates-visible.png](../screenshots/details-192437-774c-s24-created-on-format-dates-visible.png)
- [details-192437-774c-s25-last-triggered-format-page1.png](../screenshots/details-192437-774c-s25-last-triggered-format-page1.png)
- [details-192437-774c-s24-created-on-format.log](../screenshots/details-192437-774c-s24-created-on-format.log)
- [details-192437-774c-s25-last-triggered-format.log](../screenshots/details-192437-774c-s25-last-triggered-format.log)

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Account Owner abdelrhman@softxpertdev.com (account 600811); /settings/integrations/zapier/577211
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37
