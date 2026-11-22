# [PSM-12485][Stage] "Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px

> **Status (2026-10-25):** Still present (accepted, not filed)

## Description
"Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px. Found in the stage regression.

Story: PSM-12485 · Severity: Low

## Steps To Reproduce
1. Set the browser window to 1024 × 768
2. Open https://operatorstage.postscanmail.com/ and log in as anaheim-admin@softxpertdev.com
3. Click "Quality Control" (https://operatorstage.postscanmail.com/mail/quality-control)
4. Find Mail ID 867241

## Expected Results
Full "Government Mail", or a tooltip.

## Actual Results
"Government …" (106 px text in a 99 px cell), no tooltip; fits at 1440.

## Attachments
- [govmail-135121-8294-g2-qc-list-1024-D30.png](../screenshots/govmail-135121-8294-g2-qc-list-1024-D30.png)
- [govmail-135121-8294-g2-qc-list-1440.png](../screenshots/govmail-135121-8294-g2-qc-list-1440.png)

## Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)
