Target: https://appbeta.postscanmail.com/login
Type: PSM-12734 — bulk validation dialogs (mixed / all restricted), eligible-only processing, other exclusion reasons, other subscription items
env: beta

Stateful — run in order in one session. Login as qa12734_multi.
Covered: 859270 (6182754), 859336 (6182926), 860340 (6185728), 860341 (6185729). Eligible Store A: 116485 (6182450), 116486 (6182451), 116517 (6185936). 116484 (6182449) already has a pending scan request (use it as the "existing exclusion reason" item for TC-34/TC-35).
Before each TC record item history of the items involved; after it, confirm which items got a request (GET /items/{id}/actions/history).

## TC-06 (PSM-T38413) — Please Confirm dialog, mixed selection
Select 859270 + 116485 → Open & Scan → expect "Please Confirm" with "1 of the selected mail items cannot be processed… These mail items belong to a closed or deactivated store subscription." Record verbatim. Cancel.

## TC-37 (PSM-T38444) — "1 of the selected mail items" wording when exactly one is restricted
Same selection as TC-06 (or Discard) — check the singular count text.

## TC-07 (PSM-T38414) — all selected restricted → Action Not Allowed bulk dialog
Select 859270 + 859336 → Open & Scan → "Action Not Allowed" "2 of the selected mail items…". Nothing processed.

## TC-33 (PSM-T38440) — nothing processed when all selected are restricted
Select all 4 covered → Discard → bulk Action Not Allowed with 4; no request on any.

## TC-32 (PSM-T38439) — cancel Please Confirm → nothing processed
Select 859270 + 116485 → Open & Scan → Cancel → no request on 116485.

## TC-31 (PSM-T38438) — confirm mixed → only eligible processed
Select 859270 + 116485 → Open & Scan → Confirm/Continue → 116485 gets an Open & Scan request; 859270 unchanged. If the API returns 403 code 123 and NOTHING is processed → FAIL — K1 (record).

## TC-34 (PSM-T38441) — existing exclusion reasons shown next to the subscription reason
Select 859270 + 116484 (pending scan) + 116486 → Open & Scan → dialog lists both reasons (subscription + "already has a pending request"-type reason) with counts.

## TC-35 (PSM-T38442) — item excluded for two reasons counted once
If possible, find a covered item that also has another exclusion reason (e.g. select 859123 in Trash with pending Discard together with a covered item; note 859123 is assigned BEFORE the deactivation so it is NOT covered — then the TC is a QUESTION). Record what the dialog counts.

## TC-36 (PSM-T38443) — subscription validation before the Forward wizard (mixed)
Select 859336 + 116486 → Forward → Please Confirm appears BEFORE any wizard step. Cancel the wizard (do not ship).

## TC-77 (PSM-T38485) — mixed old + new selection: only items assigned after the deactivation counted
Go to Trash, select 859123 (old) together with 859270? (if both cannot be selected in one view, use All Mail Items) → Open & Scan or Discard → dialog counts only the covered item; record.

## TC-14 (PSM-T38421) — Store A items keep all current operations
On 116517: star/unstar (favorite), move to folder "QA12734" and back, Open & Scan → works as today (request created, no subscription message). Record.
