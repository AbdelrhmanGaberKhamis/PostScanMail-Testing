# Run report — execu_2026-10-14_16-22-04

**Re-run — Operator remote login & Figma conformance** · Story PSM-12352 · Environment: beta · Mode: Parallel (2 sessions) · 2026-10-14T13:22:41.705Z → 2026-10-14T13:26:10.000Z

**2 pass / 1 fail / 0 blocked** + 1 pass with warning · 2 bug(s)

- **Full execution report (online) — all 58 cases, latest status:** https://claude.ai/artifact/4ANcZEA2npUhrfnK6H2qU8
- **Bug list:** [bugs/bug-list.md](./bugs/bug-list.md) · **Bug reports (template):** [bugs/reports/](./bugs/reports/)
- **Dashboard:** [extent-report.html](./extent-report.html) · **JSON:** [run-summary.json](./run-summary.json)

## Cases checked in this run
| Result | Case | Note |
|---|---|---|
| PASS | check that operator should see the Integrations section when remotely logged into a customer account | Integrations group shown in the remote session (Developer API). Re-evaluated under the 2026-10-14 rule: Operators must not access Zapier. |
| PASS | check that the system should remove operator access to Integrations when the remote login session ends | After logout the Zapier URL redirects to /login |
| PASS (warning) | check that the system should display the Zapier initial state page matching the Figma design | Page content matches frame "Zapier"; shell drift (banner, User Settings items, menu typography) |
| FAIL | check that the system should display the Integrations section matching the Figma design | Design lists only Zapier under Integrations; live shows Developer API + Zapier |

## Bugs
- **D1** (High) Remote Login (Manager and Operator) falls back to the Mailbox login page and can stay stuck there
- **D12** (Low) Integrations menu shows "Developer API", which the Figma design does not include
