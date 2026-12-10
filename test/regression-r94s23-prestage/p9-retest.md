Target: https://operator-prestage.postscanmail.com/
Type: R94 PRESTAGE — retest after tester decisions (D77 with the 1583 option off; PSM-12534 TC-01 message after the setting update)
env: prestage

Prestage rules: see tools/r94reg_rules_prestage.md (URLs, PSM_API=https://ml-api-prestage.maillabs.com/api/v2 on every helper call, pma_pre.js SELECT only, password 12345678).

## Part A — D77 retest (PSM-12734), tester rule: "Require USPS Form 1583 for Mail Operations" must be UNCHECKED
1. Log in to the Operator as anaheim-admin@softxpertdev.com → Settings → Advanced Settings. Record whether "Require USPS Form 1583 for Mail Operations" is checked (screenshot). If it is checked, uncheck it and Save (record the request + response). Leave it unchecked at the end, and report its original state.
2. As customer qa.r94pre.v1@softxpertdev.com (covered Anaheim items 6483055, 6483056 = Envelopes; 6483063, 6483066 = Large Envelopes; folder QA12734 id 610537; shipment destination 99310) re-send each call and record status, body, errors[].uuid and UTC time:
   - R-DR-PSM-12810 Pickup: POST /items/actions/pickup {"comment":"","type":"0","appointment_date":"2026-12-09 10:00:00","is_new_pickup_requested_from_view":1,"time_zone":"America/Denver","ids":[6483055]}
   - R-DR-PSM-12814 Discard: POST /items/actions/recycle {"ids":[6483055],"ddc":0}
   - R-DR-PSM-12815 Open & Scan: POST /items/actions/open {"ids":[6483055]}
   - R-DR-PSM-12818 Shred: POST /items/actions/shred {"ids":[6483055],"ddc":0}
   - R-DR-PSM-12819 Forward: POST /items/actions/ship {"destination_id":99310,"is_insured":0,"method_id":106,"ddc":0,"insurance":0,"is_documents_only":0,"ids":[6483055]}. If it returns 200 or anything that would buy a label, record it; never pay.
   - R-DR-PSM-12834 Rescan: POST /items/actions/rescan {"rescan_items":[{"id":6483055,"rescan_type":1,"comment":"qa"}]}
   - R-TC-67 (PSM-T38475): the above plus Return {"ids":[6483055],"comment":"qa"} and Consolidate PATCH /items/actions/mark-for-consolidation {"ids":[6483063,6483066]}.
   - R-TC-15 (PSM-T38422): customer qa.r94pre.u1@softxpertdev.com, POST /items/actions/open {"ids":[6483057]}.
   - Expected for each: 422 code 9499 or 9501, the "closed or deactivated store subscription" message, and NO operation created (check the item afterwards with GET /items/actions/barcode as anaheim-admin). If any call returns 200 and creates an operation, that is a FAIL (the restriction is bypassed): record it and cancel the operation if the UI allows.

## Part B — PSM-12534 TC-01 (PSM-T38272) message after the tester's setting update
- Account qa.r94pre.r2@softxpertdev.com (account 610086?, check it): "QA R94PR2", Anaheim mailbox 87775, 1 item. Destructive closure approved for this account only.
- Operator (anaheim-admin@) → Customers → search 87775 → open "QA R94PR2" → Close Account → reason "QA TC-01 retest" → confirm. Record the exact message text (screenshot) and the POST …/account-store-subscriptions/actions/close status and body. Then reload: the status must be Closed.
- Expected: "Account [QA R94PR2 - 87775] has been closed." (not "Your request has been sent successfully.").

Verdict per line: PASS / FAIL / BLOCKED, with evidence.
