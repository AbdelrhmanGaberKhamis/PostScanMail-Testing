# [PSM-12485][Prestage] "Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px, with no tooltip

> **Status (2026-10-21):** Still present (accepted on beta, not filed)

## Description
"Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px, with no tooltip. Found in the prestage regression of PSM-12485.

Story: PSM-12485 · Severity: Low

## Steps To Reproduce
1. Open https://operator-prestage.postscanmail.com/ and log in as anaheim-admin@softxpertdev.com
2. Resize the browser window to 1024 × 768
3. Click "Quality Control" in the left menu (/mail/quality-control)
4. Look at the Item Type column for Mail ID 867049

## Expected Results
"Government Mail" is shown in full, or the full text appears on hover.

## Actual Results
"Government …" (text needs 106 px, column 99 px, ellipsis, no tooltip). "Service of Process" is cut to "Service of Pr…" too. Full label at 1440.

## Attachments


## Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)
