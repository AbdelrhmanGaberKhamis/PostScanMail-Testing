# [PSM-12485][Operator layout] "Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px, with no tooltip

> **Status (2026-10-18):** Accepted — Open

## Description
The longer name no longer fits the Item Type column at tablet width. "Official Mail" (62 px) fitted the 84 px cell; "Government Mail" (91 px) is cut with an ellipsis and there is no tooltip to read it.

Story: PSM-12485 · Severity: Low

## Steps To Reproduce
1. Set the browser window to 1024 × 768
2. Open https://operatorbeta.postscanmail.com/
3. Log in as anaheim-admin@softxpertdev.com with the Operator password
4. Click "Mail" → "Quality Control"
5. Search 857571 (or 858248)
6. Look at the "Item Type" column and hover the cell

## Expected Results
The full label is visible, or a tooltip shows it.

## Actual Results
"Government …" with no tooltip.

## Attachments
- [operator-193445-61f2-s27-1024x768-qc-list-government-mail.png](../screenshots/operator-193445-61f2-s27-1024x768-qc-list-government-mail.png)
- [operator-193445-61f2-s27-1024x768-qc-list-hover-no-tooltip.png](../screenshots/operator-193445-61f2-s27-1024x768-qc-list-hover-no-tooltip.png)

## Environments
- **Environment:** Beta — Mailbox https://appbeta.postscanmail.com, Operator https://operatorbeta.postscanmail.com
- **Context:** Operator, 1024 × 768
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated
- **OS:** Windows 11
- **Date found:** 2026-10-18 (UTC), run execu_2026-10-18_19-34-45
