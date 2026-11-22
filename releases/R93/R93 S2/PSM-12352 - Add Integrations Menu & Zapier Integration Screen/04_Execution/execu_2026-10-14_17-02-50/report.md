# Run report — execu_2026-10-14_17-02-50

**Operator rule update — Zapier direct access** · Story PSM-12352 · Environment: beta · Mode: Sequential · 2026-10-14T14:03:10.000Z → 2026-10-14T14:04:14.000Z

**1 pass / 1 fail / 0 blocked** · 1 bug(s)

- **Full execution report (online) — all 58 cases, latest status:** https://claude.ai/artifact/4ANcZEA2npUhrfnK6H2qU8
- **Bug list:** [bugs/bug-list.md](./bugs/bug-list.md) · **Bug reports (template):** [bugs/reports/](./bugs/reports/)
- **Dashboard:** [extent-report.html](./extent-report.html) · **JSON:** [run-summary.json](./run-summary.json)

## Cases checked in this run
| Result | Case | Note |
|---|---|---|
| PASS | check that operator should not see Zapier under the Integrations section when remotely logged into a customer account | Integrations lists only Developer API (is_switched=1) |
| FAIL | check that the system should block operator from opening the Zapier page via direct URL when remotely logged into a customer account | Zapier page opens with an enabled Connect with Zapier button; automation-trigger-subscriptions APIs return 200 |

## Bugs
- **D13** (High) Operator can open the Zapier page via direct URL in a remote session (Operators must not access Zapier)
