# [PSM-12361][Mailbox][Zapier] Zap Details subtitle always says "Active Zaps" whatever the Status filter

> **Status (2026-10-15):** Fixed — Verified 2026-10-15: subtitle is now "Zaps Overview" for every filter


## Description
Above the Connected Zaps list the subtitle reads "Active Zaps — Your PostScan Mail events are powering these automations." even when the Status filter is "Disabled" or "All" and disabled Zaps are listed.

Story: PSM-12361 (Display Connected Zaps) · Severity: Low

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" in the left side menu
5. Scroll the settings side menu to the "Integrations" group and click "Zapier"
6. In the "Zapier Connections" table click "Details" on the "Abdelrhman Is Testing" row
7. Change "Status" to "Disabled", then to "All", and read the subtitle above the list

## Expected Results
The subtitle matches the filter (e.g. "Disabled Zaps", "All Zaps") or is neutral.

## Actual Results
It always reads "Active Zaps — Your PostScan Mail events are powering these automations."

## Attachments
- [ui-192437-774c-s47-details-all-text.png](../screenshots/ui-192437-774c-s47-details-all-text.png)
- [ui-192437-774c-s53-mobile-status-disabled.png](../screenshots/ui-192437-774c-s53-mobile-status-disabled.png)
- [ui-192437-774c-s47-details-all-text.log](../screenshots/ui-192437-774c-s47-details-all-text.log)

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Account Owner abdelrhman@softxpertdev.com; /settings/integrations/zapier/577211
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37
