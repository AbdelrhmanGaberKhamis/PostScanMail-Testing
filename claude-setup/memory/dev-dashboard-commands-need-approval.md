---
name: dev-dashboard-commands-need-approval
description: "Never run a beta developer-dashboard command (e.g. Renew Storage), especially for all accounts, without telling the user first and getting explicit approval for that run"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 50c8f73a-e610-41a0-baa4-0c3d408ac95b
  modified: 2026-11-18T20:56:17.989Z
---

Before running any developer dashboard command (https://ml-api-beta.maillabs.com/developer-dashboard/commands/...), such as **Renew Storage**, tell the user exactly what will run (command, account_id or "all accounts", date) and wait for explicit approval of **that run**. Running it for all accounts (no account_id) needs this most. Reading the dashboard pages to learn the form is fine.

**Why:** On 2026-11-18 (secondary PC, PSM-12725) the user wrote: "do not run storage on all accounts without telling me first … approval from me". The command charges storage on shared beta data.

**How to apply:** Show the planned run as a short plan (command, params, expected effect), then ask a multiple-choice approval question ([[choosable-questions]]). One approval covers one run; reruns need a new OK. Related: [[postscanmail-beta-env-facts]].
