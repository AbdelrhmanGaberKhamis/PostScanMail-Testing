# [PSM-12485][Prestage] Government Mail icon is not the attached government building icon (different drawing)

> **Status (2026-10-21):** Still present (accepted on beta, design to confirm)

## Description
Government Mail icon is not the attached government building icon (different drawing). Found in the prestage regression of PSM-12485.

Story: PSM-12485 · Severity: Medium

## Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Open Inbox and look at the icon of mail 867049 (Government Mail)
3. Compare with the icon attached to PSM-12485

## Expected Results
The attached government building icon (thin columns, single rounded base).

## Actual Results
Live icon: 3 classical columns with capitals and a two-step base (identical files to beta, Mailbox and Operator).

## Attachments
- [govmail-185358-8242-g3-ui-check-actual.png](../screenshots/govmail-185358-8242-g3-ui-check-actual.png)
- [govmail-185358-8242-g1-inbox-icon-crop.png](../screenshots/govmail-185358-8242-g1-inbox-icon-crop.png)
- [govmail-185358-8242-g3-icon-asset-hashes.log](../screenshots/govmail-185358-8242-g3-icon-asset-hashes.log)

## Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)
