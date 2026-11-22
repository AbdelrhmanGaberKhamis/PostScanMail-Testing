# Test Run: PSM-12352, Integrations Menu & Zapier Integration Screen

- **Environment:** beta (Mailbox `appbeta`, Operator `operatorbeta`, Manager `managerbeta`)
- **Source:** [zephyr/PSM-12352_Integrations_Zapier_Zephyr.csv](../../zephyr/PSM-12352_Integrations_Zapier_Zephyr.csv), 58 cases (57 + 1 Operator direct-URL case added after the requirement update)
- **Mode:**
  - Case 1 ran sequentially (2026-10-14 12:02Z).
  - Most cases ran in parallel (9 executors, 12:17Z–12:28Z).
  - The Operator and Figma cases were re-run at 13:22Z–13:31Z ([execu_2026-10-14_16-22-04](../execu_2026-10-14_16-22-04/)), with their evidence merged here.
  - Operator direct-access check after the requirement update at 14:02Z–14:04Z ([execu_2026-10-14_17-02-50](../execu_2026-10-14_17-02-50/)), merged here.
  - Login mode: fresh.
- **Users (handles):** account_owner, admin_user, sub_user, operator_admin, manager_super_admin
- **Run summary (JSON):** [run-summary.json](./run-summary.json) · **Dashboard:** [extent-report.html](./extent-report.html) · **Full execution report (online):** https://claude.ai/artifact/4ANcZEA2npUhrfnK6H2qU8

## Tally
**37 pass / 5 fail / 13 blocked**, plus 1 pass with a warning and 2 descoped. FLAKY: 0. NEEDS-USER: 0.

| Area | Pass | Fail | Blocked |
|---|---|---|---|
| Access: Account Owner (case 1 + 01-owner) | 6 | 0 | 0 |
| Access: Admin (02) | 2 | 0 | 1 |
| Remote: Operator (03, re-run + rule update) | 3 | 1 | 0 |
| Remote: Manager (04) | 0 | 1 | 1 |
| Regular Sub-user authorization (05) | 5 | 0 | 0 |
| Initial state / Connect (06) | 5 | 1 | 0 |
| UI / text (07) | 5 | 1 | 0 |
| Figma (re-run) | 0 + 1 warning | 1 | 0 |
| Authentication / session (08) | 4 | 0 | 0 |
| Responsive / mobile (09) | 7 | 0 | 0 |
| Not executable (see below) | 0 | 0 | 11 |

## Acceptance criteria status
| AC | Status |
|---|---|
| Integrations available to Account Owner, Admin | ✅ A group in the SETTINGS side menu (Developer API, Zapier) |
| **Updated 2026-10-14:** Operators (remote session) must NOT access the Zapier page | ⚠️ Menu ✅ hides Zapier (only Developer API) · Direct URL ❌ still opens the full page with an active Connect button, and the Zapier APIs return 200 (D13) |
| Integrations available to a remotely logged-in Manager | ❌ Remote Login lands on the Mailbox login page (D1) |
| Integrations hidden from Regular Sub-users; no direct-URL access | ✅ Hidden; direct URLs redirect to the default page (blocked client-side) |
| Zapier listed and opens the Zapier page | ✅ |
| Initial state + "Connect with Zapier" when not connected | ✅ |
| Connect redirects to Zapier **to initiate the connection** | ⚠️ Opens the generic zapier.com home page (D2) |
| Opening the page creates no connection | ✅ PostScan Mail side · ⛔ Zapier side (no QA Zapier account) |
| Matches Figma | ⚠️ Page content matches; the menu adds Developer API, which the frame does not show (D12) |
| Initial state remains until a Zap is published; connected state when connected | ⛔ Needs a QA Zapier account |
| Each user sees and manages only their own connection | ⛔ Needs a QA Zapier account (lead: the subscriptions API is keyed by account `accounts/377`) |

## Defects
Full details are in [bugs/bug-list.md](./bugs/bug-list.md).

| # | Severity | Title |
|---|---|---|
| D1 | High | Remote Login (Manager and Operator) falls back to the Mailbox login page and can stay stuck there. Manager 1/1; Operator stuck 1/3. |
| D13 | High | Operator can open the Zapier page via direct URL in a remote session (Operators must not access Zapier) |
| D2 | Medium | "Connect with Zapier" opens the generic zapier.com home page instead of starting the connection process (needs product confirmation) |
| D3 | Medium | Clicking "Connect with Zapier" repeatedly opens multiple Zapier tabs |
| D4 | Low | Run-on bullet: "No custom development connect in minutes, no code required." |
| D6 | Low | Zapier tab opened without `noopener` |
| D7 | Low | Hard-coded `<br>` in the description leaves an orphan "about" line on tablet/mobile |
| D8 | Low | Console error "WebSocket is already in CLOSING or CLOSED state" on logout |
| D9 | Low | Console 404s on every page: store logo/favicon, item images, Zoho, HelpScout Beacon |
| D10 | Low | Login reCAPTCHA: "Invalid domain for site key" (outside the story) |
| D12 | Low | The Integrations menu shows "Developer API", which the Figma design does not include (the frame may be outdated) |

D5 and D11 are withdrawn. D11 is now expected behaviour under the Operator rule. See [bugs/bug-list.md](./bugs/bug-list.md).

**Bug reports (template):** [bugs/reports/](./bugs/reports/)

## Requirement update
On 2026-10-14 the user confirmed that Operator roles must not access the Zapier page. The Jira description of PSM-12352 still lists Operators under Integrations/Zapier access and needs updating. The Zephyr CSV was updated: the Operator "open the Zapier page" case is replaced by "should not see Zapier under Integrations" and "system should block operator via direct URL".

## Blocked: what unblocks it
| Cause | Cases | Fix |
|---|---|---|
| No QA Zapier account / no connected user | 12 | A Zapier account to create and publish a Zap with the PostScan Mail trigger (includes the connected-state Figma case) |
| Manager Remote Login failed | 1 | Confirm D1 by hand |
| Session timeout length unknown | 1 | The timeout value |
| Descoped: role changes (Admin ↔ Sub-user) | 2 | Run sequentially, on their own |

**Resolved on re-run:**
- **Operator:** the earlier "unreachable" block came from a typo in the configured URL (`operator-beta`). The correct host is `operatorbeta.postscanmail.com`. CLAUDE.md still has the old URL.
- **Figma:** the new token has the `file_content:read` scope, and the frame "Zapier" (9034:112265) was fetched live.

## Observations (not counted as defects)
- After logging in from a Zapier direct link, the user lands on `/mail/inbox`; the deep link is not kept.
- The Zapier menu item is text only, with no logo. This matches the Figma frame, so it is not an issue.
- Sub-user access to integration URLs is blocked client-side (redirect to /mail/inbox); the server-side permission check could not be exercised from the UI. `/settings/integrations` is Not Found for every role (D5 withdrawn).
- A Regular Sub-user's session calls `GET accounts/377/users` (200). Check whether a sub-user should get the account's user list.
- After login, the 2FA recommendation and "Share Your Feedback" modals block the menu until they are closed.
- Mobile: reaching Integrations takes two hamburger opens, because SETTINGS navigates away and closes the drawer.
- Figma shell drift on the Zapier page (informational): the announcement banner, different User Settings item names, Account Settings shown expanded, and smaller menu typography.

## Unstable results
None. One Operator remote login stuck on `/login` (1 of 3) is recorded as evidence for D1, not as a flaky scenario: the scenario verdicts did not depend on it.
