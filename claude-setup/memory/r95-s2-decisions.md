---
name: r95-s2-decisions
description: "R95 S2 (Updates & Rescoping) — user's 2026-12-24 decisions on PSM-13001, PSM-13010 (on hold) and the PSM-12679 carry-over"
metadata:
  node_type: memory
  type: project
  originSessionId: 7e48a6a4-854b-4c07-b6a5-b5eec703c2c9
  modified: 2026-12-24T15:28:02.625Z
---

Own stories in R95 S2: PSM-13001 (deletion of extracted text), PSM-13010 (monthly historical processing); PSM-12679 carried over (its folder stays under R95 S1, the Jira sprint). Phase 0 = sprint intake file in `releases/R95/R95 S2/00_Sprint-Reports/00_Sprint-Intake/`.

User decisions 2026-12-24:
- HIPAA for PSM-12679 stays as is: only non-admin Managers blocked, Operators own store (even though PSM-12992 blocks all remote logins from search).
- Deleting scanned content ("Delete Scanned Copy") sends NO request to the Operator. Content in Scan Archive and Deleted Scans is still in the mailbox (searchable + downloadable); unavailable only after "Delete Permanently".
- Item returned to the mail room leaves the mailbox; after reassigning it must not have the old content.
- Fully deleted items must not be searchable; a rescan that makes the content too large deletes the extracted data (no download, no search).
- Deletion coverage must include consolidated inner items, all undo operations, all user/Manager/Operator roles, and UI + DB checks (DB explicitly requested for PSM-13001).
- Undo Discard / Undo Shred: blocked ONLY after "Delete Permanently" ("This action can't be taken as the scanned content is permanently deleted."); otherwise allowed, content restored and searchable, no re-OCR.
- Undo Rescan: keep current behaviour — beta 12-24: it does NOT restore the first scan, the item becomes Not Scanned. Cover-only rescan changes only the cover.
- HIPAA is per store subscription; blocked = non-admin Managers only (Operators + admin Managers NOT blocked: view, download AND content search results for HIPAA items, overriding PSM-12992): no Content tab, no download, NO content search results; if enabled after results are shown, they can't open/continue viewing/download.
- Deletion through remote login = existing scope, not tested in PSM-13001; remote login cases check only content view + original/searchable download.
- Pickup has no delete-content option (existing, keep): content stays in Scan Archive.
- Notary Manager role: no Remote Login (API 401 code 210), menu = Customers + SOP Activity Dashboard.
- Regular sub-users see only their own items (existing).
- Access Users (all roles: Admin, Manager, User) see, search and download ALL items of every mailbox in the account.
- PSM-13010: the monthly run replaces the PSM-12670 automatic start and both prompts; story ON HOLD ("leave processing now").
- D81/D82 stay unfiled for now.

**Why:** these answers override the story texts, which conflict with each other.
**How to apply:** PSM-13001 cases use assumptions for the unanswered Q-09..Q-14 (see its gap analysis); don't resume PSM-13010 or file D81/D82 until asked. Related: [[r95-ocr-decisions]], [[psm-12679-run-decisions]].

PSM-13001 cases FINAL 2026-12-24: 103 cases (TC-101..103 = Undo Scan cancel/fail/Manager remote, story ACs added later), RTM built, pushed to Zephyr folder "Stories/PSM-13001 OCR-Deletion" (PSM-T39513..PSM-T39615) + cycle "PSM-13001 - Deletion of extracted text". Deletion via remote login (AC-2.2/2.3) excluded by user.
