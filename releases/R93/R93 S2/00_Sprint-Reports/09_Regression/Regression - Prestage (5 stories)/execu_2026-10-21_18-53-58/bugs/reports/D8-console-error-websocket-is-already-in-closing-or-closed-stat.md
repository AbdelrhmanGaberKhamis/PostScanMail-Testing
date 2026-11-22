# [PSM-12352][Prestage] Console error "WebSocket is already in CLOSING or CLOSED state" after logging out and in again

> **Status (2026-10-21):** Still present (not filed)

## Description
Console error "WebSocket is already in CLOSING or CLOSED state" after logging out and in again. Found in the prestage regression of PSM-12352.

Story: PSM-12352 · Severity: Low

## Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com, then log out
2. In the same tab log in as tj@softxpertdev.com
3. Click SETTINGS → Integrations → "Zapier" and open DevTools (F12) → Console

## Expected Results
No console errors beyond the known store logo/favicon 404s.

## Actual Results
[ERROR] WebSocket is already in CLOSING or CLOSED state. (672.ea7d918c0ddcb99f.js). Not seen on fresh logins.

## Attachments


## Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)
