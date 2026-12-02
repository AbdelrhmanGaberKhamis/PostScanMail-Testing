# PSM-12561 – bug list (execu_2026-12-01_15-54-42)

No defects found in this run (19/19 executed checks pass; TC-15–17 mobile not run).

Observations (not bugs, tester decisions 2026-12-01): no copy action on Email (by design); silent token refresh after removing auth_token (by design); invalid bearer token → 404 code 12 "Invalid token" (accepted, API-wide); with_brand_store=true → 422 (note only); Registered Agent row toggle switches the subscription off with one click and no confirmation (side effect ignored).
