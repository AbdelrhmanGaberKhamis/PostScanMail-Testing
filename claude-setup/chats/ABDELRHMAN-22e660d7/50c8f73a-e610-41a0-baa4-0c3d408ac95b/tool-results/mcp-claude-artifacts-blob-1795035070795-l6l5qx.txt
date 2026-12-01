---
name: dev-dashboard-commands-need-approval
description: "Never run a beta developer-dashboard command (e.g. Renew Storage), especially for all accounts, without telling the user first and getting explicit approval for that run"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 95f069d6-95fb-426f-b052-923bd4b36c61
  modified: 2026-11-18T12:07:26.865Z
---

Before running any developer dashboard command (https://ml-api-beta.maillabs.com/developer-dashboard/commands/...), such as **Renew Storage**, I tell the user exactly what I'll run (command, account_id or "all accounts", date) and wait for their explicit approval of **that run**. Running it for all accounts (no account_id) needs this most. Reading the dashboard pages to learn the form is fine.

**Why:** On 2026-11-18 the user asked me to time Renew Storage across all accounts. While I was preparing, they wrote: "do not run storage on all accounts without telling me first … approval from me". The command charges storage on shared beta data.

**How to apply:** Show the planned run as a short plan (command, params, expected effect), then ask a multiple-choice approval question ([[questions-as-multiple-choice]]). One approval covers one run; reruns need a new OK.

Related: [[psm-qa-cycle-rebuild]]
