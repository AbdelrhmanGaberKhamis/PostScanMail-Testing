Target: BrowserStack App Automate — iOS app mailbox-ios-test-5.11-992 (PostScanMail TEST server)
Type: TC-43 (user decision 2026-12-22: execute on BrowserStack now)
Drivers: mobile (node tools/bs_ios.js), api (test server, read-only)

Environment: environments/test.json. BrowserStack Free plan (100 min shared) — keep the session short (≤ 15 min), ALWAYS `node tools/bs_ios.js stop` at the end, even after a failure.
Customer: Amr.Ibrahim.mohamed1997+demo1118@softxpertdev.com (account 593241, Daniel Carter), password typed with `type ... @PW` (never printed).

Driver: `node tools/bs_ios.js start "PSM-12679 TC-43" "TC-43 mobile download unchanged"` → then shot/src/tap/type/tapxy/back/status/stop. Right after start, get the session's browser_url from the BrowserStack sessions API (keys from .env inside a node script, never printed) and report it.
Popups: NEVER autoAcceptAlerts. On the update popup tap "Later" by coordinates (130,495); notifications → "Allow"; the update popup may come back after Allow. Login ids: login.email, login.password, then "LOG IN". After login: HomePageView (New / Opened / Saved tabs).

## TC-43 — [Mailbox][Mobile] check that the mobile app download should stay unchanged (original PDF) (AC-7.6)
1. Start the session, log in → Inbox (HomePageView) is displayed.
2. Find an item with scanned content (Opened tab, or any item with a content/PDF view). If none has content, report BLOCKED "no scanned item on the test server customer" (do not create data on the test server).
3. Open the item's content and use its Download / Share / Export PDF action: NO PDF version choice ("Searchable PDF (OCR)" / "Original") is shown — the flow is the same as before.
4. In the share sheet / file preview, record the file name: no "-searchable" / "_searchable" suffix. If the file can be previewed, note whether its text is selectable (informational only).
5. Check the other existing PDF actions on that item (view content, rescan request entry point — do NOT submit a paid request): they open as before, no new options related to the searchable PDF.
6. `bs_ios.js status passed|failed "<reason>"`, then `stop`.

Screenshots for every step into <SESSION_DIR>/screenshots (tc43-*.png). Report status, step results, the BrowserStack session URL and minutes used.
