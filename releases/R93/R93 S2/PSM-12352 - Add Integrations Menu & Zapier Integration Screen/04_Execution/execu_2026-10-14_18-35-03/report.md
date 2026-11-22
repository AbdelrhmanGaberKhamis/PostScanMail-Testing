# Run report — execu_2026-10-14_18-35-03

**D15 re-check before Jira filing** · Story PSM-12352 · Environment: beta · Mode: Sequential · 2026-10-14T15:35:21.485Z → 2026-10-14T15:35:39.768Z

**0 pass / 0 fail / 0 blocked** + 1 pass with warning · 1 bug(s)

- **Full execution report (online) — all 58 cases, latest status:** https://claude.ai/artifact/4ANcZEA2npUhrfnK6H2qU8
- **Bug list:** [bugs/bug-list.md](./bugs/bug-list.md) · **Bug reports (template):** [bugs/reports/](./bugs/reports/)
- **Dashboard:** [extent-report.html](./extent-report.html) · **JSON:** [run-summary.json](./run-summary.json)

## Cases checked in this run
| Result | Case | Note |
|---|---|---|
| PASS (warning) | check that the system should display the Zapier connected state UI elements correctly | Re-checked 15:35 UTC: layout and data correct; "Disable Zaps" and "N Usage" still wrong (D15, PSM-12490) |

## Bugs
- **D15** (Low) [PSM-12490](https://softxpert.atlassian.net/browse/PSM-12490) Zapier connected state labels: "Disable Zaps" should be "Disabled Zaps" (and "4 Usage" reads incorrectly)
