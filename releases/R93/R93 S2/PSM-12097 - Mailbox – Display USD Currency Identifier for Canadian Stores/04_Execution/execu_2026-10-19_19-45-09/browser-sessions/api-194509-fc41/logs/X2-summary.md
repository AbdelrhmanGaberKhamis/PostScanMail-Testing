# X2 — Billing statements data unchanged (psm-notelig, account 600811)
Started 2026-10-19T16:47:09Z, ended ~2026-10-19T16:48:30Z. Verdict: PASS (with questions).

GET /billing-statements?account_id=600811&with_account_transaction=1&with_refunds=1&page=1 -> 200 (X2-1-billing-statements-600811-p1.log); page=2 -> 200 (X2-1-billing-statements-600811-p2.log). total=27, 2 pages. All rows account_id=600811.

Key rows:
| id | charge_date (UTC) | title | amount / total_amount / charged | multi | tx service / instore_id |
|---|---|---|---|---|---|
| 3124368 | 2026-10-19 16:34:50 | Canada, 21320 Forward Item | 236.35 | false | 304 / null  (NEW today, not in recon) |
| 3124367 | 2026-10-19 14:38:27 | Monthly Subscriptions & Additional Fees | 477.78 | true | 29 / null (mixed) |
| 3124366 | 2026-10-19 14:36:46 | Subscriptions | 542.70 | true | 29 / null (mixed) |
| **3124365** | 2026-10-19 14:32:13 | **Canada, 21320 Forward Item** | **1309.87** | false | 304 / null |
| **3123513** | 2026-10-18 19:49:46 | **Anaheim, CA 92801 Forward Item** | 5.12 | false | 304 / null |
| 3118383 | 2026-10-12 11:27:21 | Anaheim, CA 92801 Forward Package | 27.16 | false | 304 |
| 3117528 | 2026-10-11 12:36:43 | Anaheim, CA 92801 Forward Package | amount 0.00, total 24.10, refunded 24.10 | false | 304 |
| 3117523 | 2026-10-11 10:49:19 | Enterprise, 1110, AL 36330 Forward Item | 3.66 | false | 304 |
| 3093467 | 2026-09-09 21:52:35 | Canada, 21320 Forward Item | 466.22 | false | 304 |
| 3082850 | 2026-08-25 13:21:16 | Monthly Subscriptions | 29.95 | true | 29 |
(+ 17 more Anaheim / Enterprise forward rows, all plain decimal amounts; full list in the logs.)

- Amounts are plain decimal strings; no currency field, no "USD"/"CAD" anywhere in the payload.
- Canadian forward item 3124365 = 1309.87 (amount, total_amount, charged_billing_statement_amount, account_transaction.price/amount all 1309.87) — unchanged.
- Statement rows carry NO store id / store country: account_transaction.instore_id = null on every row, null_store_billing_statement = null. The only "Canada" signal is the free-text title (forward destination "Canada, 21320").
- Payment profile billing address on the card: country_code "US" (account_payment_profile).
