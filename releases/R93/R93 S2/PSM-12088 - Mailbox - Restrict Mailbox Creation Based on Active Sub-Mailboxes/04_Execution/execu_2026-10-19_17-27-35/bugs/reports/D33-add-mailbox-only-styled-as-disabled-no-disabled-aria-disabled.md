# [PSM-12088][Mailbox][Accessibility] "Add Mailbox" for a not-eligible account is only styled as disabled (no disabled / aria-disabled)

> **Status (2026-10-19):** Open — Not filed in Jira (user, 2026-10-19)

## Description
For an account that is not eligible to add a mailbox, "Add Mailbox" on Manage Mailboxes is greyed out and blocks the action correctly, but it is disabled only visually (CSS class disabledButton). It has no disabled attribute and no aria-disabled, so it still takes keyboard focus and is announced as an enabled button; the reason is only in a hover tooltip.

Story: PSM-12088 · Severity: Low

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. Click "SETTINGS" → "Account Settings" → "Manage Mailboxes" (https://appbeta.postscanmail.com/settings/manage-mailboxes)
4. Press Tab until the "Add Mailbox" button is focused, or inspect it with DevTools (F12 → Elements)

## Expected Results
The unavailable button exposes a disabled state (disabled attribute or aria-disabled="true") so keyboard / screen-reader users and automation know it is unavailable; the reason is available to them too.

## Actual Results
<button class="... btn-blue disabledButton"> with disabled=false and no aria-disabled; greyed out only by CSS (opacity 0.4, cursor not-allowed). It still takes focus and is announced as enabled; the reason is only in a hover tooltip. Click / Enter / Space correctly do nothing. Same on guyst.victor@softxpertdev.com.

## Attachments
- [mailbox-172735-70f1-c2-abdelrhman-manage-mailboxes.png](../screenshots/mailbox-172735-70f1-c2-abdelrhman-manage-mailboxes.png)
- [mailbox-172735-70f1-c2-abdelrhman-keyboard-enter.png](../screenshots/mailbox-172735-70f1-c2-abdelrhman-keyboard-enter.png)
- [mailbox-172735-70f1-c2-abdelrhman-add-button-state.log](../screenshots/mailbox-172735-70f1-c2-abdelrhman-add-button-state.log)
- [mailbox-172735-70f1-c3-guyst-add-button-state.log](../screenshots/mailbox-172735-70f1-c3-guyst-add-button-state.log)

## Environments
- **Environment:** Beta — Mailbox web app (https://appbeta.postscanmail.com)
- **User role:** Account Owner of a not-eligible account (abdelrhman@softxpertdev.com; also guyst.victor@softxpertdev.com)
- **Browser / client:** Chromium (Playwright, headless) 1440 × 900
- **OS:** Windows 11
- **Date found:** 2026-10-19 (UTC), run execu_2026-10-19_17-27-35
