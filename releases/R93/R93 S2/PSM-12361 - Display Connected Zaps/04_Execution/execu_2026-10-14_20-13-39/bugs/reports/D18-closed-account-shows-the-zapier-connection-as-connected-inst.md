# [PSM-12361][Mailbox][Zapier] Closed account shows the Zapier connection as "Connected" instead of "Revoked"

> **Status (2026-10-15):** Accepted — Open


## Description
For a closed customer account the connection must show "Revoked". In a Manager remote session into a closed account, the Zapier page shows a green "Connected" badge and "Your PostScan Mail account is connected to Zapier." while all Zaps are Disabled, and the Details pages show no connection badge at all.

Story: PSM-12361 (Display Connected Zaps) · Severity: Medium

## Steps To Reproduce
1. Open https://managerbeta.postscanmail.com/ and log in as the Super Admin "helmy"
2. Click "Customers" (https://managerbeta.postscanmail.com/dashboard/customers)
3. In "Mailbox, Name or Email" type sp_ashworth@softxpert.com and press Enter
4. Click the name "stephen ashworth" (customer 178, status Closed); do not click "Reopen Account"
5. Click the green "Remote Login" button; a new tab opens the Mailbox with the banner "Closed Customer Account | Read-Only Access" (if it stalls on the login page, wait 30 s and click Remote Login again)
6. Click "SETTINGS" in the left side menu
7. Scroll the settings side menu to the "Integrations" group and click "Zapier"
8. Look at the badge next to the "Zapier" title
9. Click "Details" for "stephen ashworth" (/settings/integrations/zapier/228) and look at the header

## Expected Results
The connection status shows "Revoked" on the Zapier page and on the Details header.

## Actual Results
The Zapier page shows a green "Connected" badge (Active 0 / Disabled 3); Details 228 and 229 show no badge. "Revoked" appears nowhere.

## Attachments
- [retry-201339-5bac-s44-closed-account-zapier-page-connected-badge.png](../screenshots/retry-201339-5bac-s44-closed-account-zapier-page-connected-badge.png)
- [retry-201339-5bac-s44-closed-account-details-228-header.png](../screenshots/retry-201339-5bac-s44-closed-account-details-228-header.png)

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Manager Super Admin (helmy) remote session into closed account sp_ashworth@softxpert.com (customer 178)
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37 (re-checked in execu_2026-10-14_20-13-39)
