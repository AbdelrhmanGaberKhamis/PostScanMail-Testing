# Merge manifest – from the secondary PC (2026-11-18)

Approved by the tester on the secondary PC. The primary session places files only after the tester approves on the primary PC.

## Placement (paths relative to the primary project root)

| Bundle path | Action on the primary PC |
|---|---|
| `releases/R94/R94 S2/PSM-12725 - …/01_Gap-Analysis/PSM-12725_Gap-Analysis.md` | **Replace, keep a backup**: rename the existing file to `PSM-12725_Gap-Analysis_2026-11-10.md` first (tester's choice) |
| `…/PSM-12725 - …/02_Test-Cases/PSM-12725_cases.json` | New. Convert to this PC's cases.json schema if needed (`title`, `preconditions`, `steps[].action/data/expected`, `id`, `covers`, `type`, `priority`, `component`, `labels`; add `status` as this PC does). Keep `zephyrKey` if your schema allows, otherwise record keys in zephyr-log. Then build `PSM-12725_StorageFees_Zephyr.csv` with **this PC's** `tools/build_psm_csv.js`. **Do not push to Zephyr: the 47 cases are already there** |
| `…/02_Test-Cases/PSM-12725_Titles.md` | New (reference) |
| `…/03_RTM/PSM-12725_rtm.json` | New. Build `PSM-12725_RTM.xlsx` with this PC's RTM script (23/23 covered) |
| `…/04_Execution/*.md`, `…/04_Execution/api/*` | New: execution log ("Next steps" = where execution stopped), storage job notes, test data plan, API plan, role-matrix results, Postman collection |
| `…/05_Bugs/bug-list.md` | New: D-01 (confirmed, waiting for fix, not filed), F-01..F-04, N-01 |
| `releases/R94/R94 S2/PSM-12552 - …/04_Execution/*` | New: BrowserStack mobile checklist + note about the secondary-PC web run (not transferred) |
| `…/PSM-12552 - …/02_Test-Cases/PSM-12552_secondary-edits_vs_Zephyr.md` | New (for the tester's decision). **Do not change PSM-12552_cases.json**: this PC's copy matches Zephyr. The only differences were 56 credential redactions (passwords removed from test data in 29 cases); Zephyr still holds the shared test password and the dashboard login in plain text. The tester decides whether to apply the redactions and `update` Zephyr |
| `test/psm-12552/*.md` | New: 6 AgenTeX specs (a-owner-summary … f-api) |
| `handoff/from-secondary-2026-11-18/zephyr-log-additions.json` | Append these 3 entries to `zephyr/zephyr-log.json` (PSM-12725 push of 47 cases + cycle PSM-R7) |
| `handoff/from-secondary-2026-11-18/memory-notes/*` | Read only: tester preferences learned on the secondary PC; adopt only what is missing and only with the tester's OK |

## Not to change

CLAUDE.md, the skill, `tools/`, `integration/`, `environments/`, `.env`, memory: none of these are in the bundle and none should be changed by this merge.

## Already live in shared systems (do not repeat)

Zephyr: PSM-12725 folder, PSM-T38727..T38775, cycle PSM-R7 in new cycle folder "R94 S2 Team C". Beta: Store 6 operator passwords reset; new customer qa.invited.beta@softxpertdev.com (814118, Invited, no billing); account 814109 Store 6 unsubscribed 14:21:46 and resubscribed 14:57:43 UTC (Standard, plan 7663); one approved all-accounts Renew Storage run (uuid ec87b500-e34a-11f1-a2e9-dd4a204ffe99, 12:23:56 UTC).
