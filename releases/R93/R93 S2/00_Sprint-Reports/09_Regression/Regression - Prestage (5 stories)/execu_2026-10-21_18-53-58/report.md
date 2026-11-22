# Run report — Prestage regression (5 stories)

Prestage · 2026-10-21 · 5 parallel executors · focused regression

**Full report (online):** https://claude.ai/artifact/6ph3zzTRWtXkGMpXCRv3cp
- Bug list: [bugs/bug-list.md](./bugs/bug-list.md) · Dashboard: [extent-report.html](./extent-report.html) · JSON: [run-summary.json](./run-summary.json)

## Tally
**16 pass / 6 fail / 1 blocked / 1 not run** (of 24)

## Checks
| Result | Check | Note |
|---|---|---|
| PASS | Setup: check that the regression accounts should be prepared on prestage (owner, sub-users, suspended owner, Operator) | tj@ (22850), support@, guyst.victor@ prepared (email @softxpertdev.com, password reset); anaheim-admin@ Operator password reset; Admin testing1@ was inactive → activated in E3. testingmore@ / connectwithno@ do not exist |
| FAIL | PSM-12352 R1.1: check that the Integrations menu and Zapier screen should render (owner) | Not-connected Zapier page OK; D4 and D7 fixed; D12 "Developer API" still in Integrations |
| FAIL | PSM-12352 R1.2: check that "Connect with Zapier" should start the PostScan Mail connection in one safe tab | Opens zapier.com home (D2), window.opener present (D6), double click → 2 tabs (D3) |
| NOT RUN | PSM-12361 R2.1: check that connected Zaps list and Details should render for a connected mailbox | NOT RUN — no Zapier-connected account on prestage (D15 main label, D16, D18–D23 not verifiable). Own empty Details card reads "Disabled Zaps" |
| PASS | PSM-12361 R2.2: check that the Details page of a user outside the account should not render | API 404 "User not found" → redirect to Zapier page — D14 (PSM-12489) fixed |
| PASS | PSM-12352 R3.1: check that operator should not access Zapier in a remote session (menu or direct URL) | Menu hides Zapier; direct URL redirects to /mail/inbox — D13 fixed; remote login landed logged in (D1 not reproduced) |
| PASS | PSM-12352 R3.2: check that a Manager remote session should open the Zapier page | Lands logged in (D1 not reproduced); Zapier page with Connect button |
| PASS | PSM-12352 R4.1: check that a logged-out user should be redirected to login from the Zapier URL | Redirect to /login |
| PASS | PSM-12352 R3.3: check that Admin and regular sub-users should see Zapier as on beta | Regular sub-user support@: no Integrations, Zapier URL → inbox (as beta); Admin testing1@ and owner tj@: Zapier visible, not connected |
| PASS | PSM-12352 R4.2: check that the API should require a valid token | me 200; no token 401; forged token 404 "Invalid token" (accepted out of scope by the user) |
| PASS | PSM-12485 G1: check that the Mailbox should show "Government Mail" and never "Official Mail" | Icon title, tooltip, details header/tab, Info sender = "Government Mail"; 0 "official" hits; 1024/768/375 OK (Info sender cut "Governm…" at 1024 — candidate) |
| FAIL | PSM-12485 G3: check that the Government Mail icon should match the Jira icon | Same drawing as beta (byte-identical), differs from the Jira image — D27 still present (accepted, design to confirm) |
| FAIL | PSM-12485 G2: check that the Operator should show "Government Mail" (dropdowns, tooltip, QC list, filters) | Dropdowns, filter, Search Mail = "Government Mail"; upload tooltip "a government document" (D28 / PSM-12499 fixed); 0 "official"; QC list cuts "Government …" at 1024 (D30 still present) |
| PASS | PSM-12485 G4: check that the stored type should be unchanged at the API | weighted_envelope_type = 2; no label field |
| PASS | PSM-12088 E1: check that a not-eligible account should not add a mailbox (UI) | Exact tooltip; button now natively disabled — D33 fixed; but aria-hidden="true" (D37) |
| PASS | PSM-12088 E2: check that the server should reject not-eligible, cross-account and unauthenticated creation | 403 own/cross-account, 401 no token |
| PASS | PSM-12088 E3: check that the eligible owner and Admin sub-user should add mailboxes and a regular sub-user should not | tj@ and testing1@ create (UI + API 200, Active = No); support@ 403 |
| PASS | PSM-12088 E4.1: check that a Manager remote session into a not-eligible customer should be blocked | UI disabled + tooltip; API 403 |
| FAIL | PSM-12088 E4.2: check that operator should not be able to add a mailbox from a remote session (API) | UI hides Manage Mailboxes, but Operator token → POST /accounts/377/users 200 (p7 created) — D34 / PSM-12504 still present |
| PASS | PSM-12097 U1: check that Add Address should show USD for Canadian stores only | Canadian "$25 USD/month", plan step "$10.00 USD / mo"; others "$"; D36 (PSM-12505) fixed at 375/768/1280 |
| FAIL | PSM-12097 U2: check that registration should show USD for Canadian stores and receipts should carry it | Screens OK; Toronto registration charged $10.00 = displayed; receipt + invoice PDFs "$10.00" without USD — D35 still present |
| PASS | PSM-12097 U3: check that Plan Overview and Change Plan should show USD for Canadian subscriptions only | Montreal/Toronto/Vancouver with USD; US without |
| BLOCKED | PSM-12097 U4: check that a Canadian shipment total and its PDFs should show USD | Toronto item created, Forward refused: "Identity Verification is required" (all Canadian stores; abdelrhman@ unverified; no address-book entry) |
| PASS | PSM-12097 U5: check that store prices should be unchanged at the API and receipts protected | Numeric prices, no currency field; receipt download without token 401 |

## Beta bugs re-verified
| Bug | Prestage |
|---|---|
| PSM-12352 D4 (PSM-12488) run-on bullet | Fixed |
| PSM-12352 D7 orphan "about" line | Fixed |
| PSM-12352 D13 Operator opens Zapier by URL | Fixed |
| PSM-12361 D14 (PSM-12489) outside-account Details | Fixed |
| PSM-12352 D1 remote login falls back to login | Not reproduced (Manager + Operator) |
| PSM-12361 D15 (PSM-12490) "Disable Zaps" | Details card fixed; main label / Usage not verifiable |
| PSM-12352 D2 / D3 / D6 / D12 | Still present |
| PSM-12361 D16, D18–D23 | Not verifiable — no Zapier-connected account on prestage |
| PSM-12352 D8 WebSocket console error | Still present (after logout/login in one tab) |
| PSM-12485 D27 icon drawing | Still present (accepted, design to confirm) |
| PSM-12485 D28 (PSM-12499) "an official mail" tooltip | Fixed |
| PSM-12485 D30 QC list truncation at 1024 | Still present |
| PSM-12088 D33 CSS-only disabled button | Fixed (native disabled) — new aria-hidden issue D37 |
| PSM-12088 D34 (PSM-12504) Operator token creates mailbox | Still present |
| PSM-12097 D36 (PSM-12505) USD price truncated | Fixed |
| PSM-12097 D35 PDFs without USD | Still present |

## Bugs
- **D34** (High, PSM-12088) Operator remote-login session can add a mailbox through the API (only Managers should) — Still present (filed on beta)
- **D35** (Medium, PSM-12097) Receipt and billing-statement PDFs for a Canadian store show totals without "USD" — Still present (not filed)
- **D2** (Medium, PSM-12352) "Connect with Zapier" opens the generic zapier.com home page instead of starting the PostScan Mail connection — Still present (not filed)
- **D27** (Medium, PSM-12485) Government Mail icon is not the attached government building icon (different drawing) — Still present (accepted on beta, design to confirm)
- **D3** (Low, PSM-12352) Double-clicking "Connect with Zapier" opens several Zapier tabs — Still present (not filed)
- **D6** (Low, PSM-12352) Zapier tab is opened without noopener (window.opener exposed to zapier.com) — Still present (not filed)
- **D12** (Low, PSM-12352) Integrations menu shows "Developer API", which the Figma design does not include — Still present (not filed)
- **D37** (Low, PSM-12088) Disabled "Add Mailbox" button has aria-hidden="true", hiding it and the not-eligible message from screen readers — New on prestage (not filed)
- **D30** (Low, PSM-12485) "Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px, with no tooltip — Still present (accepted on beta, not filed)
- **D8** (Low, PSM-12352) Console error "WebSocket is already in CLOSING or CLOSED state" after logging out and in again — Still present (not filed)

## Test data on prestage
- Accounts: tj@, support@, guyst.victor@ (email → @softxpertdev.com, password reset); testing1@ activated; anaheim-admin@ Operator password reset.
- Mailboxes on tj@ (377): qa.psm12088.p2/p3/p4/p7/p8@ (inactive).
- qa.psm12097.pre1@ registered (Toronto, $10.00); Toronto mail item 6256993 for abdelrhman@ (not shipped).

## Decisions (user, 2026-10-22)
- PSM-12361 connected-Zaps checks (D15–D23): leave not run on prestage (no Zapier-connected account).
- Jira: nothing filed for now (D34 comment, D35, D37 stay in the report).
- Observations only (not bugs): Mailbox Info tab "Sender: Governm…" at 1024 px; empty Zap Details page via own Details URL when not connected.
- Canadian shipment: identity verification approved + shipping address added on prestage → re-check run execu_2026-10-22_12-18-42.

## Re-check 2026-10-22 (execu_2026-10-22_12-18-42)
- Identity verification of abdelrhman@ approved in Manager (Persona Status = Approved), address-book entry "QA PSM12097" added.
- PASS — Toronto item forwarded: "Shipping Cost: $14.14 USD", charged $14.14 (statement 3187938). US control "$26.25" without USD.
- FAIL — Receipt # 160248769 and statement PDF show "$14.14" without USD → D35 still present.
