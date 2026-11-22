# [PSM-12361][Mailbox][Zapier] Inconsistent capitalisation: "Created on" vs "Last Connected On" / "Last Triggered"

> **Status (2026-10-15):** Fixed — Verified 2026-10-15: header reads "Created On"


## Description
The Details list header (and mobile card label) reads "Created on" with a lowercase "on", while the other date headers use Title Case ("Last Connected On", "Last Triggered").

Story: PSM-12361 (Display Connected Zaps) · Severity: Low

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" in the left side menu
5. Scroll the settings side menu to the "Integrations" group and click "Zapier"
6. Read the table headers ("Last Connected On")
7. Click "Details" on the "Abdelrhman Is Testing" row and read the list headers

## Expected Results
Consistent Title Case: "Created On", "Last Connected On", "Last Triggered".

## Actual Results
"Created on" next to "Last Connected On" and "Last Triggered".

## Attachments
- [ui-192437-774c-s47-details-all-text.png](../screenshots/ui-192437-774c-s47-details-all-text.png)
- [ui-192437-774c-s47-connected-zaps-text.png](../screenshots/ui-192437-774c-s47-connected-zaps-text.png)

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Account Owner abdelrhman@softxpertdev.com
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37
