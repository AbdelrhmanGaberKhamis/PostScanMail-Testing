# [PSM-12352][UI / Design] Integrations menu shows "Developer API", which the Figma design does not include

## Description
In the Figma design for this story (frame "Zapier", node 9034:112265), the Integrations menu group contains only "Zapier". The app shows two items, "Developer API" and "Zapier". Developer API may be an existing feature that the frame does not include, so design should confirm which source is correct before this is fixed.

Severity: Low

## Steps To Reproduce
1. Open the Figma design: https://www.figma.com/design/u3jJviqKhCntT2uNoNXRJg/PostScan-Mail---Mailbox-Web?node-id=9034-112265
2. Look at the "Integrations" group in the left side menu of the frame
3. Open https://appbeta.postscanmail.com/login
4. Enter Email: tj@softxpertdev.com and the Account Owner password, then click "Log in"
5. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
6. Click "SETTINGS" at the bottom of the left side menu
7. In the settings side menu scroll down to the "Integrations" group
8. Click "Zapier" (page opens at https://appbeta.postscanmail.com/settings/integrations/zapier)
9. Compare the "Integrations" group items in the app with the Figma frame

## Expected Results
Design: Integrations has a single sub-item, Zapier (active)

## Actual Results
Live: Developer API and Zapier. The Figma frame may be outdated; confirm with design before filing.

## Attachments
- `bugs/screenshots/figma-162204-01a3-F2-ui-check-baseline.png`
- `bugs/screenshots/figma-162204-01a3-F2-ui-check-actual.png`

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** /settings/integrations/zapier (settings side menu)
- **User role:** Account Owner (tj@softxpertdev.com)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352
