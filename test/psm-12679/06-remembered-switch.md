Target: https://appbeta.postscanmail.com/login
RATE LIMIT RULES (MANDATORY): max one API call every 3 s; poll settings/OCR every ≥20 s; one token per script; on a 429 pause 5 min, second 429 → stop and mark the rest BLOCKED "rate limit" (but ALWAYS turn the OCR switch back On first).
RE-RUN USER DECISION 12-22: TC-21 (and the same-account half of TC-60) = BLOCKED — sub-user qa.psm12679.sub@ cannot log in (404 User not found; old deleted invite row 660361); do not create another sub-user.
RE-RUN NOTE 12-22: spec 01 saw settings-general go from download_searchable_pdf 1 → 0 after downloading NX (no searchable version) at ~12:52Z — possible break of the fallback rule (12-16 TC-22 passed). In TC-22 capture the download POST body and every settings save request, and settings-general before/after.
Type: Functional — PSM-12679 remembered choice + OCR switch (WAVE 2: runs after every other spec finished)
Drivers: browser, api

RE-RUN: TC-03 uses qa.psm12679.fresh2@softxpertdev.com + item FR2 (never used the dialog) instead of qa12679_fresh/FR1; TC-29 scans OFF2 instead of OFF; TC-21/TC-60 use owner qa12661_main + sub-user qa.psm12679.sub@ (same account 663525). IDs in test-data "Re-run data 2026-12-22".
Accounts: qa12679_fresh (FR1 876692 / 6519630), qa12661_main (S1 6519566, PH 6519616, NX 876504 / 6515522), qa12661_multi (user B for TC-24, read-only), operator_admin, dev_dashboard. Steps/expected: TC-03, 19, 20, 21, 22, 23, 24, 60, 28, 29 in PSM-12679_cases.json. Read the remembered values with api GET /users/actions/settings-general (`download_searchable_pdf`, `include_cover_image_in_pdf`) before and after each change, and capture the save request the app sends after a download.

## TC-03 First use (qa12679_fresh, FR1)
FIRST action of this spec, before anything else on this user: settings-general (record), open the FR1 dialog: is any version preselected? Is "Download PDF" disabled while nothing is selected (open PO question; QA expects disabled)? Then choose Original and download.

## TC-19 Last completed download is preselected (qa12661_main)
Download S1 with searchable → open PH dialog: searchable preselected. Download PH original → log out/in → S1 dialog: original preselected. Check settings-general after each.

## TC-20 Cancel does not change it
Remembered = original: open S1, pick searchable, Cancel → reopen: still original; settings-general unchanged.

## TC-22 Fallback for an item without searchable
Remembered = searchable (download S1 searchable first). Open NX 876504 dialog: no version choice, original used; download it. settings-general still searchable; S1 dialog still preselects searchable.

## TC-23 Other browser (same user)
Remembered = searchable in this session. New isolated browser context (another playwright session / Edge) → login qa12661_main → S1 dialog preselects searchable (server-side). PASS/FAIL on evidence (the developers' answer on storage is pending; the code reads settings-general).

## TC-24 User B on the same browser
Log out of qa12661_main (remembered searchable) without clearing storage; log in as qa12661_multi; open AN 876695 dialog: preselection must equal multi's own settings-general value, not main's.

## TC-21 / TC-60 Per user, not per account
Needs two users in ONE account; a regular sub-user could not be created (403 on 12-15). Try once (Mailbox Settings → Users on qa12661_main); if impossible → BLOCKED. TC-60 API part: compare settings-general of main vs multi (different values possible) and try `PUT/POST` the settings endpoint captured from the app for another user id (if the call carries a user id) → expected 403.

## TC-28 / TC-29 OCR switch Off — APPROVED by the user for this run only
1. Developer Dashboard (dev_dashboard handle; https://ml-api-beta.maillabs.com/developer-dashboard): find the OCR switch "New scans & rescans" (may be named "Toggle Content OCR"); record its state; turn it OFF; record UTC time.
2. TC-28: S1 dialog still offers searchable; download searchable → text layer present.
3. TC-29: operator scans OFF 876639: `PW_CHANNEL=msedge node tools/psm_scan.js 329201 876639 "<PSM-12661 test-files>/SND_plain_1p.pdf" <SESSION_DIR>/screenshots`; wait 2 min; has_searchable_pdf must stay false; dialog shows only the original; download it.
4. ALWAYS turn the switch back ON (even if a step failed) and record the UTC time; verify it shows On.
