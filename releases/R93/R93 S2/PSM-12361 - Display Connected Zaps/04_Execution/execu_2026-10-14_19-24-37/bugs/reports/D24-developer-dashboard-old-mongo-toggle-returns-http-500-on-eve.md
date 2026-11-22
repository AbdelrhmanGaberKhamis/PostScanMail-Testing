# [PSM-12361][Mailbox][Zapier] Developer dashboard "Old Mongo" toggle returns HTTP 500 on every log page

> **Status (2026-10-15):** Out of scope — Developer dashboard is outside PSM-12361 (user decision)

## Description
In the internal developer dashboard, switching a log page to "Old Mongo" (?source=old) returns "500 Server Error", so deliveries older than Sep 30, 2026 cannot be checked. Seen on automation-triggers, webhooks and exception logs.

Story: PSM-12361 (Display Connected Zaps) · Severity: Low

## Steps To Reproduce
1. Open https://ml-api-beta.maillabs.com/developer-dashboard and log in (developer dashboard admin account)
2. Hover the left sidebar → Logs → "Automation Trigger"
3. Click "Old Mongo" at the top right

## Expected Results
Logs from the old cluster are listed.

## Actual Results
500 Server Error (also on /logs/webhooks?source=old and /logs/exception?source=old).

## Attachments
- [devdash-192437-774c-s27-devdash-old-mongo.png](../screenshots/devdash-192437-774c-s27-devdash-old-mongo.png)
- [devdash-192437-774c-s27-devdash-old-mongo-status.log](../screenshots/devdash-192437-774c-s27-devdash-old-mongo-status.log)

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Developer dashboard (internal tool), beta
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37
