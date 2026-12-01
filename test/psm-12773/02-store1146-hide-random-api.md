Target: https://operatorbeta.postscanmail.com/
Type: PSM-12773 — store 1146: Hide mailbox number, alias prefixes, Random (unchanged), Random→Sequential, invalid/overlapping ranges, API next/revalidation/no-reservation
env: beta

Login as operator_atlanta (store 1146; token-in-localStorage fallback if login hangs). You OWN store 1146 settings during this run. Baseline: Sequential 100–109 + 111–1000, length 4, alias #, **Hide CHECKED**. next = 132 now (expected number = GET /stores/1146/next-mailbox-number at that moment; it must also follow the rule — note the 6-month hypothesis in 00-common: 126/128/130 skipped → record as QUESTION, not FAIL). In the JSON cases the address/alias/numbers are store 6's — use store 1146's: "3060 Mercer University Dr Ste 110 <ALIAS> <n>" / "Atlanta, GA 30341". Run in this order.

## TC-22 (PSM-T38958) — Hide checked → no prefix, no number
On load (Hide checked): Your Address has no "# " and no number. Uncheck → "… Ste 110 # 132" appears immediately; check again → both gone immediately (no Save). Inspect `.your-address` text.

## TC-23 (PSM-T38959) — unchecking shows prefix + next available again
Uncheck Hide → "# 132" (the next available, not a random value). Toggle 3× → always 132.

## TC-24 (PSM-T38960) — hidden after Save + reload
Set Hide UNCHECKED → Save → reload → number shown, GET /stores/1146?with_extra_details=1 show_mailbox_number=1. Then Hide CHECKED → Save → reload → still hidden; API show_mailbox_number=0.

## TC-11 (PSM-T38946) — alias prefixes
Hide unchecked. Select each Default Address Type alias available (PMB, #, Suite, Unit — record which radios exist) and Save each: "PMB 132", "# 132", "Ste 132", "Unit 132". End with # selected.

## TC-25 (PSM-T38961) — Random display unchanged
Select Random, digits 4 → Save → Your Address "… # <n>" n has exactly 4 digits; reload 3× (value may change). No next-mailbox-number call while Random.

## TC-26 (PSM-T38962) — Random + Hide checked
Random (4) → check Hide → no prefix/number.

## TC-19 (PSM-T38954) — Random → Sequential after Save
From Random: select Sequential, ranges 100–109 + 111–1000 → Save → Your Address "# 132" (API next called after toggle and after Save). Record what shows right after toggling (before Save).

## TC-20 (PSM-T38955) — From > To
Range row 1 From 300 To 200 → "Invalid mailbox range." under the row; Save does nothing (no success, or disabled); Your Address unchanged; reload → ranges unchanged.

## TC-21 (PSM-T38957) — overlapping ranges
Rows 100–109 and 105–120 → "Mailbox range is overlapping."; Save does nothing; reload → unchanged.

## TC-31 (PSM-T38967) — API returns next available
GET /stores/1146/next-mailbox-number (operator_atlanta) → 200 {"status":1,"data":{"mailbox_number":132}}; verify with DB which numbers 100..140 are held (status, account closed_at) and explain 132 vs the tester rule (QUESTION if it differs).

## TC-32 (PSM-T38968) — revalidated after ranges updated
Via UI (Save) set ranges 2000–2010 (DB-check 2000..2010 unused first; pick another unused block if not) → API next = 2000 and UI shows "# 2000". Two ranges 3000–3005 + 2000–2010 (entered higher first) → next = 2000. Overlap via UI rejected (TC-21). Restore 100–109 + 111–1000 → next 132.

## TC-33 (PSM-T38969) — reading does not reserve anything
Call next-mailbox-number 5× → same value each time. DB before/after: `SELECT COUNT(*) FROM psm_beta_db.released_mailbox_numbers WHERE instore_id=1146`, ranges of 1146, subscription count of 1146 → unchanged.

## Restore (mandatory)
Sequential, ranges 100–109 + 111–1000, alias #, Hide CHECKED → Save; verify API (show_mailbox_number 0, alias 2, ranges) and next = 132.
