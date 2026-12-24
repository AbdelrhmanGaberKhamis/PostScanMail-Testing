Target: https://appbeta.postscanmail.com/login
Type: Leftovers of the 12-22 re-run blocked by the beta API rate-limit block (12:55–13:45 UTC)
Drivers: browser, api, db

RATE LIMIT RULES (MANDATORY — beta blocked our IP after 429 at 12:54 UTC):
- At most ONE API call every 3 s across all your scripts; poll OCR / status every 20 s (never faster); reuse one token per node script (do not log in per call); no loops of more than 30 polls.
- On ANY 429: stop all API and browser activity for 5 minutes, then continue once. A second 429 → stop the spec, mark the rest BLOCKED "rate limit", and return.
- Browser: no rapid reloads; wait for pages instead of re-navigating.

Read first: 00-common.md (last section wins; D80 closed — hyphen "-searchable" accepted), test-data "Re-run data 2026-12-22", and the 12-22 partial results below. Run in this order:

## A. Rescan (from 03-availability-rescan.md) — RSB 876752 / item 6555543, R2B 876753 / 6555544
- TC-33 + TC-57: baseline searchable of RSB already saved (OLDWILLOW p1) at browser-sessions/availability-rescan-133425-75b0/dl/rsb_old_s.pdf. Request a content Rescan of RSB in the Mailbox UI (the earlier attempt got 429 and never reached the server — check the item state first), operator completes it with RS_new_4p.pdf (Operator → https://operatorbeta.postscanmail.com/mail/requests/329201 → Rescan tab). Then: dialog for RSB, replay searchable download (TC-57) → no OLDWILLOW content; original → new 4 pages.
- TC-34: poll has_searchable_pdf every 20 s (max 10 min) → searchable 4 pages, WILLOWBROOK p4, no OLDWILLOW.
- TC-35: content Rescan of R2B with RS2_rescan_1p.pdf → after OCR the searchable and original contain only the new content (HAZELCOURT?) and no KESTRELPOINT / MOSSRIDGE (baseline at availability-rescan-133425-75b0/dl/r2b_old_s.pdf).

## B. Dialog leftovers (from 01-dialog-ui.md), qa12661_main
- TC-40: TR2 876754 / 6555545 was discarded (copy kept) at ~12:55 — check where it is now (Trash? Scan Archive?). If it is not in Trash, use Mailbox's way to move it to Trash. In Trash open the Download dialog and download (EXPECTED to work for an opened+scanned item with content — FAIL if impossible). Then open S1 in the inline viewer and use its Download icon → same dialog.
- TC-41: dialog at 1366 / 1024 / 768 px; TC-42: 390×844 mobile view, choose searchable, download, record the saved name (hyphen accepted).
- TC-02: Figma ui-check — try node 12864-117373, then parent 12864-117261 ONCE each (Figma API 429'd before; if still rate-limited → BLOCKED).

## C. Authz leftovers (from 05-authz-api.md)
- TC-50: Operator anaheim-admin@ → Customers → qa.psm12661.multi@ → remote login → AN 876695: searchable offered and downloads (Albuquerque half BLOCKED: no Albuquerque item).
- TC-58: DD2 876755 / 6555546 and CL2 876758 / 6555549 baselines are done (200). Mailbox: Discard DD2 WITH "Delete Scanned Content(s)"; operator completes the discard (Operator → requests/329201 → Discard tab → tick DD2 → "Discard 1 item"). Replay both versions (UI if visible + API helper) → expected failure (403/404/410); 200 = FAIL (defect; user rule: deleted content must be permanently deleted). Then close account qa.psm12679.close2@ (handle qa12679_close2; Manager customer 729984 → close; choose data deletion if offered) and replay CL2 with an old token (keep it inside one script) and a fresh login → expected failure.
- TC-62: open the S1 dialog, log out in a second tab, click Download → no file, redirect to login.

## D. TC-47 step 3 — Add Automation (beta, then prestage)
- Beta (qa12661_main): Settings → Mail Automations → Add Automation: is there an "Automation Operation" section (Scan)? 12-22 11:4x it was missing.
- Prestage: no QA customer can log in (prestage re-seeded). Per the user's saved rule (memory prestage-env.md): in prestage Manager find a non-team test customer, set its email to an @softxpertdev.com address if needed and password 12345678 (tools/psm_mgr_pw.js with MGR_URL=prestage Manager), then check the same Add Automation dialog (do not save a rule). Report same/different vs beta.
