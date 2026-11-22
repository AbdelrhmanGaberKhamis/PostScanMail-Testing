# [PSM-12485][Stage] Government Mail icon is not the attached government building icon

> **Status (2026-10-25):** Still present (accepted, design to confirm)

## Description
Government Mail icon is not the attached government building icon. Found in the stage regression.

Story: PSM-12485 · Severity: Low

## Steps To Reproduce
1. Open https://appstage.postscanmail.com/assets/images/icons/items/government-mail.svg
2. Open https://operatorstage.postscanmail.com/assets/img/icons/government-mail.svg
3. Compare with the PSM-12485 attachment "image (102).png"

## Expected Results
Same drawing as the attachment.

## Actual Results
Outlined pediment with 3 columns (identical to beta), not the attachment's solid 4-column glyph.

## Attachments
- [govmail-135121-8294-g3-live-vs-baseline-D27.png](../screenshots/govmail-135121-8294-g3-live-vs-baseline-D27.png)
- [govmail-135121-8294-g3-baseline-jira-icon.png](../screenshots/govmail-135121-8294-g3-baseline-jira-icon.png)

## Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)
