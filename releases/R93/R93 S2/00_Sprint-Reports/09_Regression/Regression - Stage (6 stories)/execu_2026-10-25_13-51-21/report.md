# Run report — Stage regression (6 stories)

Stage · 2026-10-25 · 6 parallel executors + Admin add-on

**Full report (online):** https://claude.ai/artifact/XdeK3Fzq81qRSLmdEz4rL7
- Bug list: [bugs/bug-list.md](./bugs/bug-list.md) · Dashboard: [extent-report.html](./extent-report.html)

## Tally
**21 pass / 7 fail / 0 blocked / 1 not run** (of 29)

| Result | Check | Note |
|---|---|---|
| PASS | Setup: check that the regression accounts should be prepared on stage | tj@ (377 / 22850), support@, mollylgreene@, guyst.victor@ (suspended) — email @softxpertdev.com, password reset; Operator anaheim-admin@ already worked. No Admin sub-user existed → created in S1 |
| PASS | PSM-12352 R1.1: check that the Integrations menu and Zapier screen should render (owner) | Developer API + Zapier (D12 expected per PSM-12484); not-connected page; D4 and D7 fixed |
| FAIL | PSM-12352 R1.2: check that "Connect with Zapier" should start the connection in one safe tab | Opens zapier.com home (D2), window.opener set (D6), double click → 2 tabs (D3) |
| NOT RUN | PSM-12361 R2.1: check that connected Zaps list and Details should render for a connected mailbox | NOT RUN — no Zapier-connected account on stage |
| PASS | PSM-12361 R2.2: check that the Details page of a user outside the account should not render | API 404 → redirect to Zapier page (D14 fixed); own Details renders, default filter Active |
| PASS | PSM-12352 R3.1: check that operator should not see Zapier in a remote session (menu / URL) | Only Developer API; Zapier URLs redirect to inbox; lands logged in (D1 fixed); D13 fixed in UI |
| FAIL | PSM-12484 R5.2: check that the Zapier API should refuse an Operator remote-login token | Operator remote token (original_provider "operators") → 200 on summary + connections; sub-user control → 403 (D38, same as beta) |
| PASS | PSM-12352 R3.2: check that a Manager remote session should open the Zapier page | Lands logged in; Developer API + Zapier; Connect visible (re-run after the outage) |
| PASS | PSM-12352 R3.3: check that a regular sub-user should not see Integrations | support@: no Integrations; Zapier / Developer API URLs redirect; Zapier API 403 |
| PASS | PSM-12352 R4: check that logged-out access and API auth should be refused | Logged-out URL → /login; me 200, no token 401; forged token 404 (accepted out of scope) |
| PASS | PSM-12485 G1: check that the Mailbox should show "Government Mail" and never "Official Mail" | Item 867241: icon title, sender fallback, details header/tab, Info sender; 0 "official"; 1024/768/375 render |
| FAIL | PSM-12485 G2: check that the Operator should show "Government Mail" (upload, tooltip, QC, filters, Search Mail, edit) | All labels "Government Mail"; tooltip "a government document" (D28 fixed); QC list "Government …" at 1024 (D30) |
| FAIL | PSM-12485 G3: check that the Government Mail icon should match the Jira icon | Same drawing as beta, differs from the Jira image (D27, design to confirm) |
| PASS | PSM-12485 G4: check that the stored type should be unchanged at the API | weighted_envelope_type = 2 for 867241 (browser + runner) |
| PASS | PSM-12088 E1: check that a not-eligible account should not add a mailbox (UI) | Exact tooltip; native disabled (D33 fixed); aria-hidden="true" still (D37) |
| PASS | PSM-12088 E2: check that the server should reject not-eligible, cross-account and unauthenticated creation | 403 own / cross-account, 401 no token |
| PASS | PSM-12088 E3: check that the eligible owner can add a mailbox and a regular sub-user cannot | tj@ created s4 (Active = No); support@ API 403 |
| PASS | PSM-12088 E4.1: check that a Manager remote session into a not-eligible customer should be blocked | UI disabled + tooltip; API 403 |
| FAIL | PSM-12088 E4.2: check that operator should not add a mailbox from a remote session (API) | UI hides Manage Mailboxes, but Operator token → POST /accounts/377/users 200 (s3 created) — D34 / PSM-12504 still present |
| PASS | PSM-12097 U6: check that a Canadian store item can be prepared and shipped (identity, address, upload) | Toronto 1533 (Country Canada) added "$10 USD/month", plans with USD; identity approved; address book; item 100481 uploaded |
| PASS | PSM-12097 U4: check that a Canadian shipment total should show USD | "Shipping Cost: $14.18 USD", charged $14.18. US control blocked: Anaheim needs USPS Form 1583 |
| FAIL | PSM-12097 U4b: check that the receipt and statement PDF of a Canadian charge should show USD | Receipt + invoice # 160331222 "$14.18" without USD — D35 still present |
| PASS | PSM-12097 U1: check that Add Address should show USD for Canadian stores only | Montreal $25 / Toronto $10 / Vancouver $10 USD/month; 9 other non-US + US without USD; Toronto plans with USD; D36 (PSM-12505) fixed at 375/768 |
| FAIL | PSM-12097 U2: check that registration should show USD for Canadian stores and its PDFs should carry it | Screens OK (Toronto USD, Jackson/Baar without); qa.psm12097.stg1@ charged $10.00 = displayed; receipt + invoice # 160331243 "$10.00" without USD (D35) |
| PASS | PSM-12097 U3: check that Plan Overview and Change Plan should show USD for Canadian subscriptions only | Toronto "$10.00 USD / mo"; Anaheim without USD; Change Plan both correct |
| PASS | PSM-12097 U5: check that store prices should be unchanged at the API and receipts protected | Numeric prices, no currency field; no-token download 401; cross-account 403 |
| PASS | Setup S1: check that an Admin sub-user should be created and activated under tj@ | qa.stage.admin@ (583193) added by owner (Admin=Yes, Active=No), password set in Manager, activated via /activate-user → is_admin 1, active 1 |
| PASS | PSM-12088 E3b: check that the Admin sub-user should be able to add a mailbox | UI s7 (583194) and API s8 (583195) created, Active = No |
| PASS | PSM-12352 R3.3b: check that the Admin sub-user should see Developer API and Zapier | Integrations: Developer API + Zapier; both screens open |

## Beta bugs re-verified
- PSM-12352 D1 remote login falls back to login: Fixed (Operator + Manager)
- PSM-12352 D4 / D7 / D14 / D20 / D22 / D23: Fixed
- PSM-12352 D13 Operator opens Zapier by URL: Fixed in the UI
- PSM-12484 Operator remote token reads Zapier API (D38): Still present (200)
- PSM-12352 D2 / D3 / D6 Connect button: Still present
- PSM-12352 D12 Developer API in Integrations: Expected now (PSM-12484)
- PSM-12361 D15 "Disabled Zaps" label: Label fixed; usage not verifiable
- PSM-12361 D16, D18, D19, D21: Not verifiable — no connected mailbox
- PSM-12485 D28 (PSM-12499) tooltip: Fixed
- PSM-12485 D27 icon / D30 QC label: Still present
- PSM-12088 D33 CSS-only disabled: Fixed
- PSM-12088 D34 (PSM-12504) / D37 aria-hidden: Still present
- PSM-12097 D36 (PSM-12505) truncated USD price: Fixed
- PSM-12097 D35 PDFs without USD: Still present

## Bugs
- **D34** (High, PSM-12088) Operator remote-login session can add a mailbox through the API (only Managers should) — Still present (filed on beta)
- **D38** (Medium, PSM-12484) Operator remote-login token can read the customer's Zapier data through the API — Found on beta and stage (not filed)
- **D35** (Medium, PSM-12097) Receipt and billing-statement PDFs for a Canadian store show totals without "USD" — Still present (not filed)
- **D2** (Medium, PSM-12352) "Connect with Zapier" opens the generic zapier.com home page — Still present (not filed)
- **D3** (Low, PSM-12352) Double-clicking "Connect with Zapier" opens several Zapier tabs — Still present (not filed)
- **D6** (Low, PSM-12352) Zapier tab is opened without noopener (window.opener exposed to zapier.com) — Still present (not filed)
- **D27** (Low, PSM-12485) Government Mail icon is not the attached government building icon — Still present (accepted, design to confirm)
- **D30** (Low, PSM-12485) "Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px — Still present (accepted, not filed)
- **D37** (Low, PSM-12088) Disabled "Add Mailbox" button has aria-hidden="true", hiding it and its reason from screen readers — Still present (not filed)

## Test data on stage
- Accounts: tj@, support@, mollylgreene@, guyst.victor@ (email → @softxpertdev.com, password reset).
- Mailboxes on tj@ (377): qa.psm12088.s3@ (Operator token, D34), s4@ (owner UI).
- abdelrhman@ (605699): Toronto address (Starter), identity approved, address book "QA PSM12097", Government Mail 867241, Toronto item 100481 shipped ($14.18).

## Observations
- Stage API outage 11:03–11:33 UTC (connect timeouts; beta fine).
- Mailbox UI login blocked by reCAPTCHA in headless browsers; API token injection used.
- Forged token → 404 (accepted out of scope).
