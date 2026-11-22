# [PSM-12485][Icon] Government Mail icon colour differs between Mailbox and Operator

> **Status (2026-10-18):** Not a bug — Operator colour #70BBFD matches the Operator Figma design sheet exactly; Mailbox #3A93CC matches the other Mailbox item icons

## Description
The story asks for the name and icon to be consistent wherever the classification appears. The Mailbox government icon is mid blue; the Operator icon (same drawing) is a lighter blue, also lighter than the Operator Service of Process icon.

Story: PSM-12485 · Severity: Low

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/assets/images/icons/items/government-mail.svg
2. Open https://operatorbeta.postscanmail.com/assets/img/icons/government-mail.svg
3. Compare the colours side by side

## Expected Results
Same colour in both apps (per design).

## Actual Results
Mailbox mid blue vs Operator light blue.

## Attachments
- [uicheck-202146-9db8-icon-mailbox-closed-8x-actual.png](../screenshots/uicheck-202146-9db8-icon-mailbox-closed-8x-actual.png)
- [uicheck-202146-9db8-icon-operator-closed-8x-actual.png](../screenshots/uicheck-202146-9db8-icon-operator-closed-8x-actual.png)

## Environments
- **Environment:** Beta — Mailbox https://appbeta.postscanmail.com, Operator https://operatorbeta.postscanmail.com
- **Context:** Mailbox and Operator icon assets
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated
- **OS:** Windows 11
- **Date found:** 2026-10-18 (UTC), run execu_2026-10-18_19-34-45 / ui-check execu_2026-10-18_20-21-46
