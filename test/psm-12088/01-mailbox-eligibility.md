Target: https://appbeta.postscanmail.com/login
Type: Exploratory charters — PSM-12088 Mailbox: Restrict mailbox creation based on active sub-mailboxes (no Zephyr cases, per user)
env: beta

> Story ACs: an account can create a new mailbox ONLY when it has at least one ACTIVE SUB-MAILBOX; new/existing accounts without one cannot; "Add Mailbox" is unavailable when not eligible; when trying to add while not eligible the message "Sorry, the account is not eligible to add a new mailbox at this time." is shown; the restriction affects only creation — existing mailboxes and their status stay unchanged; mobile/API must return the right message (story says "Un-authorised").
> DEFINITION (user, 2026-10-19): an "active sub-mailbox" = any mailbox in SETTINGS → Account Settings → Manage Mailboxes (https://appbeta.postscanmail.com/settings/manage-mailboxes) OTHER THAN THE ACCOUNT OWNER, with Active = Yes.
> Accounts (password 12345678 for all, never print): tj@softxpertdev.com (account 377, owner) — ELIGIBLE (active sub-mailboxes: connectwithno@, support@, mollylgreene@ (Admin), testingmore@; inactive: revoked@, testingmore1@). abdelrhman@softxpertdev.com (account 600811) — owner only → NOT eligible. guyst.victor@softxpertdev.com (account 596879, suspended) — owner only → NOT eligible. mollylgreene@softxpertdev.com = Admin sub-user of account 377.
> Recon 2026-10-19: on abdelrhman@ and guyst.victor@ the "Add Mailbox" button is VISIBLE and ENABLED; on tj@ the text "Add Mailbox" is in the page but Playwright did not see a visible button — investigate (hidden? disabled? different element?).
> WRITES ALLOWED (user): you may submit test mailboxes. Use names "QA PSM12088 <n>" and emails qa.psm12088.<n>@softxpertdev.com (n = 1, 2, …). After verifying, DEACTIVATE every mailbox you created (Active → No) — never delete, never change existing mailboxes. Record every created mailbox (account, email, final state).
> Capture the network for every add attempt (POST url, status code, response body) — needed for the mobile/API AC (401 vs 403, message).
> Known noise: 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront Zoho, HelpScout Beacon; login reCAPTCHA error. Keep traffic light (~3 s between page loads).

## Charter 1: eligible account (tj@) — Add Mailbox available and creation works
1. Log in as tj@softxpertdev.com, open Manage Mailboxes. Record the list (name, email, Administrator, Active) and the exact state of "Add Mailbox" (visible / enabled / element type / bounding box). Screenshot.
2. Click "Add Mailbox" (if not clickable, record why and try scrolling / the element found by text). Fill the form with qa.psm12088.1@softxpertdev.com / "QA PSM12088 1" and submit. Record the request + response.
3. Expected: mailbox created and listed as Active. Verify existing mailboxes are unchanged (same list/status as step 1 + the new one).
4. Deactivate the created mailbox (Active → No); verify only that one changed.

## Charter 2: not-eligible account (abdelrhman@) — Add Mailbox unavailable / blocked with the message
1. Log in as abdelrhman@softxpertdev.com, open Manage Mailboxes. Record the "Add Mailbox" state. Expected per AC: unavailable (hidden or disabled).
2. If it is available, click it, fill qa.psm12088.2@softxpertdev.com / "QA PSM12088 2", submit. Expected: rejected with "Sorry, the account is not eligible to add a new mailbox at this time." and no mailbox created. Record request/response (status code: AC says "Un-authorised"; note whether 401 or 403 and the body text).
3. If a mailbox WAS created, that is a defect: record it, then deactivate it.
4. Verify the owner mailbox and its status are unchanged.

## Charter 3: suspended account with no sub-mailbox (guyst.victor@)
1. Same as Charter 2 with qa.psm12088.3@softxpertdev.com. Record any suspension-specific message.

## Charter 4: Admin sub-user of an eligible account (mollylgreene@)
1. Log in as mollylgreene@softxpertdev.com (Admin of account 377). Open Manage Mailboxes (if accessible). Record whether Add Mailbox is available and whether creation works (qa.psm12088.4@softxpertdev.com), then deactivate what you created. Record as observation if Admins cannot manage mailboxes at all.

## Charter 5: boundary — an account whose only sub-mailboxes are INACTIVE
1. Using abdelrhman@ (owner only): if Charter 2 allowed creating qa.psm12088.2 (then deactivated), the account now has one INACTIVE sub-mailbox → re-check Add Mailbox: expected still NOT eligible.
2. If no sub-mailbox could be created on abdelrhman@, report BLOCKED "no account with only inactive sub-mailboxes available".

## Charter 6: direct API / form bypass for a not-eligible account
1. As abdelrhman@, from the network capture of Charter 2 (or of Charter 1's successful create request shape), note the create endpoint. Do NOT craft new requests by hand; only observe what the UI sends. Record whether the server (not only the UI) rejects creation for the not-eligible account, from the UI attempt's response.
