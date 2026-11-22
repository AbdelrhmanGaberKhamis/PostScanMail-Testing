# PSM-12534 – beta test data (prepared 2026-11-12)

All customers: password = beta default, Form 1583 = Accepted (Manager), registered via `tools/psm_register.js`.
Items: Bulk Upload (`tools/psm_bulk_upload.js`) → lock + complete-assign (`tools/psm_assign.js`). Requests via Mailbox API (`tools/psm_op.js user:<email>`).
Operation ids: 8 = Scan (pending status 1), 9 = Shred (13), 10 = Discard/Recycle ("Recycle Pending" 9), 5 = Shipment (17), 27 = assign (56 done).

## Operators
| Handle | Email | Store | Role | Close mode (setting 70) |
|---|---|---|---|---|
| OP-ADMIN | anaheim-admin@softxpertdev.com | Anaheim (instore 6, site 101) | Admin | 1 = direct |
| OP-ROLE | qa.psm12419.op@softxpertdev.com | Anaheim (site 101) | Operator | 1 = direct |
| OP-ABQ | albuquerque-admin@softxpertdev.com | Albuquerque (instore 920, site 1022) | Admin | 1 = direct |
| OP-ATL | atlanta-admin@softxpertdev.com | Atlanta (instore 1146, site 1248) | Admin | not set = close request |
| OP-DEMO | abdelrahman.gaber@softxpertdev.com | DEMO (instore 8, site 111, manual shipment) | Admin | not set = close request |
| MGR | helmy (Manager Super Admin) | – | – | confirms close requests |

OP-DEMO: default password fails (HTTP 500) → set it in Manager before TC-61/62. Do NOT use Rafik.mclad@ or any team member's account (user rule).

## Customers (env handles in environments/beta.json)
| Handle | Email | Account | Store / mailbox | Subscription | Items (item id : barcode) and pending requests | Used by |
|---|---|---|---|---|---|---|
| ta1 | qa.psm12534.a1@ | 814095 (user 806716) | Anaheim / 33885 | 467229 | 6182620:859245 Scan · 6182621:859246 Shred · 6182622:859247 Discard · **6182623:859248 automated Shipment** · 6182624–6182627 (859249–859252) none. NEVER closed (the shipment blocks it) | TC-06, 09, 41, 43, 47, 50–54 |
| ta4 | qa.psm12534.a4@ | 814102 (user 806723) | Anaheim / 29657 | 467237 | 6182320:859124 Scan · 6182327:859131 Shred · 6182328:859132 Discard · 6182321:859125, 6182329–6182331 (859133–859135) none | MAIN closure: TC-01–05, 08, 10, 11, 27, 29, 34, 36–38, 45, 49, 56, 58, 60, 65; later Discard Selected (TC-25) |
| ta7 | qa.psm12534.a7@ | 814105 (user 806726) | Anaheim / 35778 | 467240 | 6182332:859136 Scan (op 20814974 → lock it for TC-07) | TC-07 |
| ta2 | qa.psm12534.a2@ | 814099 (user 806720) | Anaheim / 68377 | 467233 | 6182628:859253 Scan · 6182629–6182631 none | TC-39 (mobile close), 26, 40, 22, 23 |
| ta3 | qa.psm12534.a3@ | 814097 (user 806718) | Anaheim / 23221 | 467231 | 6182632:859257 Scan · 6182633:859258 Discard · 6182634:859259 none | TC-63, 64 (Operator role) |
| ta5 | qa.psm12534.a5@ | 814104 (user 806725) | Anaheim / 17926 | 467239 | 6182322:859126, 6182323:859127 none | TC-32 (customer self-closure) |
| ta6 | qa.psm12534.a6@ | 814103 (user 806724) | Anaheim / 14913 | 467238 | 6182324:859128 Scan · 6182325:859129 Discard · 6182326:859130 none | TC-30, 31 (double click + reopen) |
| tam | qa.psm12534.m1@ | 814100 (user 806721) | Anaheim / 18182 + Albuquerque / 52 | 467234 (ANA), 467235 (ABQ) | ANA: 6182635:859260 Discard · 6182636–6182637 none. ABQ: 6182616:116487 Scan · 6182617–6182618 none | TC-19–21, 24, 44, 55; ANA items later in TC-25 |
| tat1 | qa.psm12534.t1@ | 814096 (user 806717) | Atlanta / 118 | 467230 | 6182606:124522 Scan · 6182607:124523 Shred · 6182608:124524 Discard · 6182609–6182610 none | TC-12–15, 18, 35, 57, 59 |
| tat2 | qa.psm12534.t2@ | 814098 (user 806719) | Atlanta / 128 | 467232 | 6182611:124527 Scan · 6182612:124528 Discard · 6182613–6182615 none | TC-16, 17, 46, 48 |
| tad | qa.psm12534.d1@ | 814101 (user 806722) | DEMO / 3629 | 467236 | no items (upload needs OP-DEMO) | TC-61, 62 |
| – | abdelrhman.gaber+222888@ | 814090 | Anaheim / 16680 | 467217 | Closed 2026-11-10 with the pre-release behaviour | TC-28, TC-49 (already closed) |

Spare pending Anaheim items for TC-11 (assign after closure): ops 20814953 (859263), 20814954 (859264).

## Notes
- Request mode is tested at Atlanta (user choice 2026-11-12); the cases' preconditions say "Anaheim setting 70 = 0".
- Closed Accounts report cases (TC-08, 09, 11, 18, 21, 37, 38, 40, 44, 56) are regression (REQ-08): the PO removed that AC on 2026-11-11.
