Target: https://operatorbeta.postscanmail.com/
Type: PSM-12773 — store 6 next-available matrix (ranges, gaps, several ranges, full range, revalidation, closed, release)
env: beta

Login as operator_admin (store 6). You OWN store 6 settings during this run. Run the TCs IN THIS ORDER (stateful). For every check record: the Your Address text (`document.querySelector('.your-address').innerText`), the GET /stores/6/next-mailbox-number response seen in the network (or via psm_op.js), and a screenshot. UI value must equal the API value AND the expected value below.

## TC-07 (PSM-T38942) — full range → first free above, not highest + 1
Baseline range 1–2. Expected Your Address "1950 W Corporate Way Anaheim 2 PMB 8" (1–7 held). Not 1/2, not 20, not 747474748. DB-confirm held 1..8.

## TC-10 (PSM-T38945) — stable on reload
Reload 5× and navigate My Account → back to Mailbox Settings: always "PMB 8".

## TC-01 (PSM-T38936) — next available with Hide unchecked
Sequential, range From 20 To 25, Save → "Mailbox Settings Saved Successfully." → Your Address "PMB 21" (20 held). Reload → still 21.

## TC-02 (PSM-T38937) — lowest free in range with gaps
Range 1–10 → Save → "PMB 8". Range 18–22 → Save → "PMB 18".

## TC-03 (PSM-T38938) — none assigned → first number
Range 8–19 → Save → "PMB 8" (first number of the range; DB-confirm 8..19 unused).

## TC-04 (PSM-T38939) — several ranges, none assigned → lowest From
Range 1: 33–38, Add range → Range 2: 8–15 → Save → "PMB 8". Record the saved order of the ranges.

## TC-05 (PSM-T38940) — lower range full → first free of next range
Ranges 1–7 + 21–28 → Save → "PMB 21" (NOT 8, which is above the first range but outside all ranges).

## TC-17 (PSM-T38952) — revalidated after Save without reload
Start from range 1–2 (Save) → "PMB 8". Change to 21–28 → Save (no reload) → "PMB 21" without reload. Change to 31–35 → Save → "PMB 31". Record that the next-mailbox-number call fires after each Save.

## TC-18 (PSM-T38953) — unsaved edit does not change the number
Range 1–2 saved ("PMB 8"). Type From 21 To 28 WITHOUT saving → Your Address still "PMB 8" (no next-mailbox-number call). Reload (leave) → range back to 1–2, "PMB 8".

## TC-38 (PSM-T38974) — closed, not released number is not offered
DB: 29 and 30 = closed subscriptions (record account closed_at), not in released_mailbox_numbers. Range 29–35 → Save. Expected by tester rule "PMB 31". If it shows 29 or 30 → QUESTION (6-month hypothesis in 00-common), with the closed_at dates.

## TC-15 (PSM-T38950) — existing customers keep their numbers
Before: DB `SELECT id, mailbox_number FROM psm_beta_db.account_instore_subscription WHERE instore_id=6 AND mailbox_number IN ('3','4','6')`. Also Operator → Customers → search 3, 4, 6 (record names/numbers; read-only). Range 100–200 → Save. After: same DB query + Customers search → identical ids/numbers. Then range 1–2 → Save.

## TC-06 (PSM-T38941) — released unassigned number below the first gap wins
Range 1–2 ("PMB 8"). In a second browser session (or tab) log in to Manager as manager_super_admin (https://managerbeta.postscanmail.com/) → Stores → "PostScan Mail" (store id 6, Anaheim) → "Release Mailbox #" → enter 5 (deactivated sub 467298) → Release → expect "Mailbox numbers released successfully." (If Manager refuses — "might already be released or assigned to an active account" — record it, try 29 instead and adapt: then expected stays 8 because 8 < 29 → record as user example 2.) DB: released_mailbox_numbers row instore_id=6 mailbox_number=5. Back in Operator reload → expected "PMB 5". Also GET next-mailbox-number = 5.

## TC-08 (PSM-T38943) — free in-range number beats a released number
With 5 released: range 21–28 → Save → "PMB 21" (not 5). Then range 1–2 → Save → "PMB 5" again.

## Restore (mandatory)
Sequential, single range 1–2, alias PMB, Hide unchecked → Save. Verify GET /stores/6?with_extra_details=1 (ranges [1–2], show_mailbox_number 1, alias 1) and next-mailbox-number (5 if released, else 8). Report the final state.

## Extra checks (record, any failure = defect)
- Console errors / failed calls during Save and next-mailbox-number.
- The next-mailbox-number call is not sent when Random is selected.
