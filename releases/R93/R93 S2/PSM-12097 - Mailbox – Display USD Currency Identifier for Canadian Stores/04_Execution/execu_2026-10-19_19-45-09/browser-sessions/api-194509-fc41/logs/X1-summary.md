# X1 — Store data: country and prices at the API (psm-notelig, abdelrhman@ / account 600811)
Started 2026-10-19T16:46:01Z, ended 2026-10-19T16:46:34Z. Verdict: PASS (with observations).

## X1-1 GET /stores?...&state=non_us_states -> 200 (X1-1-list-nonus-stores.log), total 13
| id | business_name | city | state | main_service_site.country_code | cheapest_plan.price | license_fees |
|---|---|---|---|---|---|---|
| 668 | Phantom Couriers | Vancouver | BC | CA | "15.00" | "4.00" |
| 867 | Chasseurs Courrier | Montreal | QC | CA | "25.00" | "4.00" |
| 1533 | PostScan Mail | Toronto | ON | CA | "10.00" | "4.00" |
| 1595 | PostScan Mail | Vancouver | BC | CA | "10.00" | "4.00" |
| 1521 | ZEOH GmbH Baar | Baar | - | CH | "30.00" | "4.00" |
| 1529 | ZEOH GmbH Zurich | Zurich | - | CH | "30.00" | "4.00" |
| 1103 | Expat Hub | El Puig Santa Maria | Valencia | ES | "15.00" | "4.00" |
| 568 | Mailbox Group Ltd | London | - | GB | "10.00" | "4.00" |
| 651 | My Mailbox Services Ltd | Newry | Co Down | IE | "35.00" | "4.00" |
| 1397 | PostScan Mail | Cabo San Lucas | - | MX | "10.00" | "4.00" |
| 1416 | PostScan Mail | Ciudad de Mexico | DF | MX | "10.00" | "4.00" |
| 1608 | PostScan Mail | Guadalajara | Jalisco | MX | "10.00" | "4.00" |
| 747 | MYPOSTE by PLUS CONCEPT | Singapore | - | SG | "15.00" | "4.00" |
- Prices are plain decimal strings ("15.00"), no "USD"/"CAD"/"$" baked in. No currency field anywhere in the payload (no key matching /currenc/i).
- Country exposed: main_service_site.country_code and main_service_site.main_address.country_code ("CA" for Canadian stores). is_international=1 for all non-US stores (not Canada-specific).
- Recon matches: Vancouver(668)=15.00, Montreal(867)=25.00.

## X1-2 GET /stores/{id} -> 200 for 668, 1521, 24181 (X1-2-get-store-<id>.log)
- The detail endpoint does NOT include the store's own main_service_site/address; the only country_code in the payload is brand_store.main_service_site.main_address.country_code = "US" (brand store PostScan Mail, 1950 W Corporate Way, Anaheim CA, price "9.95") — identical for 668 (Canada), 1521 (Switzerland) and 24181 ("test").
- Store-level flags: is_international=1, measurement_unit_system=2, accept_international_customers=1 for all three. No currency field.
- So "Canada" is only knowable from the list endpoint (main_service_site.country_code=CA) or from the address (subscriptions with_address), not from GET /stores/{id}.

## X1-3 GET /stores (all US) page 1 -> 200 (X1-3-list-us-stores.log), total 99, 5 pages
- Sample: 167 Triad Office Solutions Jackson MS US 10.00; 288 Dilworth Packing Co Charlotte NC 15.00; 500 Gather Cincy LLC Cincinnati OH 30.00; 514 The Valley Annex Palmer AK 15.00; 496 PostScan Mail Sacramento CA 10.00.
- All country_code=US, is_international=0, plain decimal prices, no currency field.
