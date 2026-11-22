# [PSM-12088][Prestage] Disabled "Add Mailbox" button has aria-hidden="true", hiding it and the not-eligible message from screen readers

> **Status (2026-10-21):** New on prestage (not filed)

## Description
Disabled "Add Mailbox" button has aria-hidden="true", hiding it and the not-eligible message from screen readers. Found in the prestage regression of PSM-12088.

Story: PSM-12088 · Severity: Low

## Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Account Settings → "Manage Mailboxes" (https://app-prestage.postscanmail.com/settings/manage-mailboxes)
3. Inspect the "Add Mailbox" button (F12 → Elements)

## Expected Results
A disabled button that assistive technology still exposes, with the not-eligible reason available.

## Actual Results
<button class="… disabledButton" disabled aria-hidden="true"> — removed from the accessibility tree; screen-reader users never hear "Sorry, the account is not eligible to add a new mailbox at this time."

## Attachments
- [eligibility-185358-8242-E1-notelig-add-mailbox-hover-tooltip.png](../screenshots/eligibility-185358-8242-E1-notelig-add-mailbox-hover-tooltip.png)
- [eligibility-185358-8242-E1-notelig-add-mailbox-dom.log](../screenshots/eligibility-185358-8242-E1-notelig-add-mailbox-dom.log)

## Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)
