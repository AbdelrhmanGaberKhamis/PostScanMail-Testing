# X4 — Subscriptions data (psm-notelig, account 600811)
Started 2026-10-19T16:48:52Z, ended ~2026-10-19T16:49:20Z. Verdict: PASS (data numeric and unchanged) + QUESTION on store 24181 country.

GET /accounts/600811/account-store-subscriptions?with_address=1&with_account_address_subscriptions=1&with_store=1&with_active_subscriptions=1&per_page=20&page=1 -> 200 (X4-1-account-subscriptions-600811.log), total 3.

| sub id | instore_id / store | plan_id | mailbox # | address (id) | city / state / zip | address.country_code | address price | account_address_subscription (id, price) | store.is_international |
|---|---|---|---|---|---|---|---|---|---|
| 262048 | 6 PostScan Mail | 9716 | 32924 | 1950 W Corporate Way, Anaheim 2 (1004) | Anaheim / CA / 92801 | US | "9.95" | 593945, "9.95" | 0 |
| 262049 | 1174 Port & Parcel | 17527 | 3021 | 1110 Boll Weevil Cir Ste D (2263) | "Enterprise, 1110" / AL / 36330 | US | "0.00" | 593946, "0.00" | 0 |
| 307444 | 24181 test | 40334 | 2513 | "Canada1" (20457) | city "Canada" / state "" / zip 21320 | **BN** (Brunei) | "0.00" | 610755, "0.00" | 1 |

- All subscriptions active (subscription_status=1), next renewal 2026-10-25 13:21:13, credit_balance 0, outstanding_fees 0.
- Prices plain decimal strings; no currency field; no "USD"/"CAD" in payload. No plan object/plan price is returned by this endpoint (only plan_id).
- FINDING: the so-called "Canadian" subscription (store 24181 "test") has address country_code = "BN", not "CA". "Canada" appears only as the free-text city and street ("Canada1"). The billing statement title "Canada, 21320 Forward Item" (statements 3124365 / 3124368 / 3093467) is built from this city + zip. If the USD identifier is decided by the store country, store 24181 is NOT a Canadian store by data.
