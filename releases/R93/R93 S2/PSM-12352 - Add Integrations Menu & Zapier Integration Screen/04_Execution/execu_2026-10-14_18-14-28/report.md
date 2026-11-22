# Run report — execu_2026-10-14_18-14-28

**Connected state — abdelrhman@ (already connected to Zapier)** · Story PSM-12352 · Environment: beta · Mode: Sequential · 2026-10-14T15:14:40.000Z → 2026-10-14T15:19:15.553Z

**4 pass / 0 fail / 1 blocked** · 2 bug(s)

- **Full execution report (online) — all 58 cases, latest status:** https://claude.ai/artifact/4ANcZEA2npUhrfnK6H2qU8
- **Bug list:** [bugs/bug-list.md](./bugs/bug-list.md) · **Bug reports (template):** [bugs/reports/](./bugs/reports/)
- **Dashboard:** [extent-report.html](./extent-report.html) · **JSON:** [run-summary.json](./run-summary.json)

## Cases checked in this run
| Result | Case | Note |
|---|---|---|
| PASS | check that the system should display the connected state instead of the initial state when a Zapier connection exists | Connected badge, totals (26/1/5/21) and Zapier Connections table shown for abdelrhman@ (account 600811) |
| PASS | check that the system should not display "Connect with Zapier" when a Zapier connection exists | No Connect with Zapier button in the connected state |
| PASS | check that the system should keep the connected state after logging out and logging in again | Still Connected after logout + login |
| PASS | check that the system should not display another customer account Zapier connection | tj@ (account 377) sees the initial state; abdelrhman Details URL returns 404 (no data leak) but the page renders a broken empty shell (D14) |
| BLOCKED | check that the system should display the Zapier connected state page matching the Figma design | Figma API rate limit (HTTP 429) at 15:20 UTC; connected design is in section Screens > Zapier (9053:117079). Retry later. |

## Bugs
- **D14** (Low) [PSM-12489](https://softxpert.atlassian.net/browse/PSM-12489) Zapier Details page for a user outside the account renders a broken empty page instead of a not-found message
- **D15** (Low) [PSM-12490](https://softxpert.atlassian.net/browse/PSM-12490) Zapier connected state labels: "Disable Zaps" should be "Disabled Zaps" (and "4 Usage" reads incorrectly)
