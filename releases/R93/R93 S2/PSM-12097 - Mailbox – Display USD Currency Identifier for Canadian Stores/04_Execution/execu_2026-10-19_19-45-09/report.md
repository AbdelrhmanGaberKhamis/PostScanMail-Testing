# Run report — PSM-12097 (consolidated in execu_2026-10-19_19-45-09)

**PSM-12097 Mailbox – Display USD Currency Identifier for Canadian Stores** · beta · parallel (4 executors) + 2 re-checks · exploratory UI + API + PDF charters

**Full execution report (online):** https://claude.ai/artifact/Y9mRaPKnQqFpSFhCGbgGq3
- Bug list: [bugs/bug-list.md](./bugs/bug-list.md) · Dashboard: [extent-report.html](./extent-report.html) · JSON: [run-summary.json](./run-summary.json)

## Tally (latest status)
**19 pass / 3 fail / 2 blocked** (of 24)

## All charters
| Result | Charter | Note | Last run |
|---|---|---|---|
| PASS | Charter P1: check that the system should display USD after Canadian store prices in Add Address | Cards "$15 USD/month", "$25 USD/month", "$10 USD/month" (Vancouver x2, Montreal, Toronto); Toronto plans "$10.00 USD / mo", annual "$100.00 USD billed annually" | execu_2026-10-19_19-45-09 |
| PASS | Charter P2: check that non-Canadian store prices in Add Address should keep the existing identifier | CH, ES, GB, IE, MX, SG and US stores "$NN/month" / "$30.00 / mo" without USD; numbers equal API cheapest_plan | execu_2026-10-19_19-45-09 |
| PASS | Charter P3: check that operator should be able to add a Canadian address and see USD on its price | Toronto Starter added ("$10.00 USD / mo"); no immediate charge posted (billed on cycle) — receipt not available yet | execu_2026-10-19_19-45-09 |
| PASS | Charter P4: check that Plan Overview should show USD for Canadian subscriptions only | Toronto "$10.00 USD / mo"; Anaheim / Enterprise "$10.00 / mo"; "Canada, 21320" (Brunei store) "$25.00 / mo" — correct | execu_2026-10-19_19-45-09 |
| PASS | Charter P5: check that Change Plan should show USD for Canadian subscriptions and keep amounts | Toronto plans with USD (monthly + annual); Anaheim without; plan changed to Standard "$20.00 USD / mo" (no immediate charge) | execu_2026-10-19_19-45-09 |
| FAIL | Charter P6: check that USD prices should fit on mobile (375 / 768) | Add Address cards cut to "$15 USD/..." at 375 px — D36. Plan Overview fits at 375/768 | execu_2026-10-19_19-45-09 |
| PASS | Charter P7: check that USD should be real, accessible text next to the amount | <p class="store-address"> $10 USD/month </p>; <div class="plan-price-monthly-stacked"> $10.00 USD / mo </div>; no aria-hidden / pseudo-element | execu_2026-10-19_19-45-09 |
| PASS | Charter G1: check that registration while selecting an address should show USD for Canadian stores | Canadian "$15/$25/$10 USD/month"; others and California "$NN/month" | execu_2026-10-19_19-45-09 |
| PASS | Charter G2: check that registration after selecting an address should show USD on Canadian plan prices | Toronto plans monthly/annual with USD; Sacramento and Zurich without; US + Vancouver mix correct | execu_2026-10-19_19-45-09 |
| FAIL | Charter G3: check that a completed Canadian registration should show USD on plan, receipt and statement | Account qa.psm12097.reg1@ (809453, Toronto) charged $10.00 = displayed; Plan Overview with USD; receipt + invoice PDFs "$10.00" without USD — D35 | execu_2026-10-19_19-45-09 |
| FAIL | Charter G4: check that registration USD prices should fit on mobile | "$15 USD/m…" at 375/768, wraps "USD/m|onth" at 1280 — D36 | execu_2026-10-19_19-45-09 |
| PASS | Charter S1: check that the shipment total for a non-Canadian international store (Brunei "Canada, 21320") should keep "$" | "Shipping Cost: $234.07", charged $234.07 — correct: store 24181 is Brunei in Manager (user rule) | execu_2026-10-19_19-45-09 |
| PASS | Charter S2: check that the shipment total for a US store should keep "$" | "Shipping Cost: $3.47", charged $3.47 | execu_2026-10-19_19-45-09 |
| PASS | Charter S3: check that receipts for non-Canadian stores should keep "$" | Brunei "$1,309.87" / "$234.07" and Anaheim "$5.12" / "$3.47" receipts without USD — correct | execu_2026-10-19_19-45-09 |
| PASS | Charter S4: check that billing statement PDFs for non-Canadian stores should keep "$" | Brunei + Anaheim statements "$" only — correct. Mixed multi-store statements: out of scope (user) | execu_2026-10-19_19-45-09 |
| PASS | Charter S5: check that the shipment total should fit on mobile | "Shipping Cost: $234.07" visible at 375 px, no overflow | execu_2026-10-19_19-45-09 |
| PASS | Charter X1: check that the store API should keep prices numeric and expose the store country | Prices plain decimals, no currency field; country only in main_service_site.country_code (list endpoint) | execu_2026-10-19_19-45-09 |
| PASS | Charter X2: check that billing statement amounts should be unchanged at the API | 1309.87 etc. unchanged; rows carry no store/country field | execu_2026-10-19_19-45-09 |
| PASS | Charter X3: check that the system should refuse downloading another customer's statements and receipts | Other account / sub-user 403, no token 401, bad id 404, bad type 422 — no IDOR | execu_2026-10-19_19-45-09 |
| PASS | Charter X4: check that subscription data should be unchanged at the API | Numeric, no currency field; store 24181 country BN | execu_2026-10-19_19-45-09 |
| PASS | Charter V1: check that the Canadian store set should follow the Manager store Country field | Manager: 24181 "test" = Brunei Darussalam; 1533 Toronto, 668 Vancouver, 1299 Beavership = Canada | execu_2026-10-20_01-49-11 |
| PASS | Charter C1: check that a test mail item can be created in the Toronto (Canadian) store | Mail 100224 created in Toronto (store 1533, Manager Country = Canada) for abdelrhman@ via Manager → Operator remote login; status Needs QC | execu_2026-10-20_03-01-28 |
| BLOCKED | Charter C2: check that the shipment total for a Canadian store item should show USD | Beta outage: every Mailbox login fails — GET /users/actions/me returns 500 "Unknown error" (abdelrhman@ and tj@, still 500 at 00:09 UTC). Re-run when beta is back | execu_2026-10-20_03-01-28 |
| BLOCKED | Charter C3: check that the receipt and statement PDF of a Canadian shipment should show USD | Blocked by C2 (no shipment yet) | execu_2026-10-20_03-01-28 |

## Bugs
- **D35** (Medium) Receipt and billing-statement PDFs for a Canadian store show totals without "USD" — Open, not filed
- **D36** (Low) Canadian "Starting at $NN USD/month" store price is cut off on small screens (Add Address and registration) — filed as [PSM-12505](https://softxpert.atlassian.net/browse/PSM-12505) (nader.hany, R93 S2)

## Decisions (user)
- Format "$10.00 USD"; totals only; story screens only; Billing Statements page and mixed statements out of scope.
- Canadian = Manager store Country "Canada" (24181 "Canada, 21320" is Brunei → "$").
- Complete flows allowed (test card 4111…).

## Test data created
- Account qa.psm12097.reg1@softxpertdev.com (809453, Toronto, $10.00 charged).
- abdelrhman@: Toronto address added (subscription 462808, changed to Standard); shipments of mail 100012 (Brunei store, $234.07) and 858088 (Anaheim, $3.47); mail 100224 in Toronto store (Needs QC, unshipped).

## Observations
- Add address / change plan post no immediate charge on beta.
- Beta "Sign Up" links to production; registration needs ?store=&address=&plan=.
- Change-plan toast typo "sucessfully"; on-screen Billing Statements "$1309.87" vs PDF "$1,309.87".
