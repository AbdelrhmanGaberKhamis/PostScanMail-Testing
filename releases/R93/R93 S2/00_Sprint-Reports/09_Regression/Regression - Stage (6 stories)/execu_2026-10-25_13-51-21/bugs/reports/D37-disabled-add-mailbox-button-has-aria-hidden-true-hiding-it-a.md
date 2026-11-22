# [PSM-12088][Stage] Disabled "Add Mailbox" button has aria-hidden="true", hiding it and its reason from screen readers

> **Status (2026-10-25):** Still present (not filed)

## Description
Disabled "Add Mailbox" button has aria-hidden="true", hiding it and its reason from screen readers. Found in the stage regression.

Story: PSM-12088 · Severity: Low

## Steps To Reproduce
1. Open https://appstage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Account Settings → "Manage Mailboxes"
3. Inspect "Add Mailbox" (F12 → Elements)

## Expected Results
Disabled button still exposed to assistive technology with the reason.

## Actual Results
<button class="… disabledButton" disabled aria-hidden="true">.

## Attachments
- [eligibility-135121-8294-e1-add-mailbox-disabled-tooltip.png](../screenshots/eligibility-135121-8294-e1-add-mailbox-disabled-tooltip.png)
- [eligibility-135121-8294-e4-manager-remote-add-mailbox-blocked.png](../screenshots/eligibility-135121-8294-e4-manager-remote-add-mailbox-blocked.png)

## Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)
