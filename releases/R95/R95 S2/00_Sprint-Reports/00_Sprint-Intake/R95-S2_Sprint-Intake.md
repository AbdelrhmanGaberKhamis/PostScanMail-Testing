# R95 S2 – Sprint intake (Phase 0)

Read from Jira on 2026-12-24. Scope: stories assigned to Abdelrhman Gaber, plus the carry-over PSM-12679.

| Item | Value |
|---|---|
| Jira sprint | "R95 S2 (Updates & Rescoping)" (id 11236), state **future**, 2026-12-24 → 2027-01-13, no sprint goal |
| Overlap | R95 S1 is still active until 2026-12-31 |
| Stories in the sprint | 4: PSM-13001, PSM-13010 (mine); PSM-12992, PSM-13019 (Mona Emara) |
| Release date in the stories | 2027-01-01 (OCR go-live and first historical run) |

## My work

| Key | Story | Jira sprint | Status | Readiness for QA |
|---|---|---|---|---|
| PSM-13001 | Deletion of extracted text | R95 S2 | To Do | Ready for gap analysis. Not testable yet: all 8 sub-tasks To Do and unassigned |
| PSM-13010 | Monthly processing of historical mail content | R95 S2 | To Do | Ready for gap analysis. Conflicts with PSM-12670, and depends on PSM-12917, which cannot be opened. All 8 sub-tasks To Do and unassigned |
| PSM-12679 | Download Scanned Mail PDFs with Searchable Text | R95 S1 (not moved in Jira) | In Testing | Re-execution (PSM-13028) is On-Hold; 2 High bugs not filed; 2 rules to re-confirm |

QA sub-tasks: PSM-13007 Writing, PSM-13008 Execution, PSM-13009 Bug Closing (13001) · PSM-13016 Writing, PSM-13017 Execution, PSM-13018 Bug Closing (13010) · PSM-13028 re-execution, PSM-12687 Bug Closing (12679).

Still open on me from R95 S1, not part of this sprint: PSM-12661 (To Do) and PSM-12670 (Ready for Testing).

## PSM-12679 – carry-over check

The story text has **not** changed since 2026-12-15. What changed is around it: the new R95 S2 stories.

### Open bugs

| Bug | Jira | Effect on this story |
|---|---|---|
| D81 Searchable PDF redraws the scanned text in another font | **Not filed** (High) | TC-10 (AC-1.4); reproduced 12-16 and 12-22 |
| D82 Arabic text wiped and replaced by garbled text | **Not filed** (High) | TC-17 (AC-1.3, 1.4); same root cause as D81 |
| PSM-12832 100-page / 40 MB limit not applied | To Do, High, Nada Rabea | TC-31 |
| PSM-12833 Arabic OCR garbled | To Do, Medium, Nada Rabea | TC-17 |
| PSM-12953 Images with no writing get dummy searchable letters | To Do, Low, Nada Rabea | Image downloads (TC-18 area) |
| PSM-12954 Content with a barcode not extracted properly | To Do, Medium, Nada Rabea | Text of the searchable PDF; not covered by a test case |

### What the new stories change

| # | Topic | PSM-12679 / earlier decision | New story | Test cases affected |
|---|---|---|---|---|
| 1 | HIPAA, remote login | Only **non-admin Managers** are blocked; admin Managers keep the download; Operators for their own store | PSM-12992: **all** Operator and Manager remote login is blocked from searching, seeing or opening matching pages of HIPAA mail, including Manager → Operator → Mailbox. It leaves HIPAA downloads to PSM-12679, whose text still says non-admin only | TC-48, 49, 50, 59 |
| 2 | When the searchable copy disappears | It may still download from Trash → Deleted Scans until "Delete Permanently" (decision 12-22) | PSM-13001: deleted once the Operator completes the customer's deletion request. Deleted Scans is not mentioned | TC-40, 58 |
| 3 | Ship / pickup / shred / discard without saving content | Not covered | PSM-13001: extracted text deleted. The table does not say whether the searchable PDF goes too | New cases needed |
| 4 | Return to store | Not covered | PSM-13001: extracted text and scanned PDF removed | New case needed |
| 5 | Rescan over the limit | TC-33 covers a normal rescan only | PSM-13001: previous extracted text deleted | New case needed |
| 6 | Account closed, data kept, then reopened | TC-58 covers closure with deletion only | PSM-13001: text kept, not searchable until reopened | New case needed |
| 7 | Historical items | TC-37..39 not run (out of scope 12-16) | PSM-13010 delivers the historical run | TC-37, 38, 39 become testable after it |

## PSM-13001 – first look

- **Deletion point:** "completed by the Operator" does not mention Deleted Scans, Restore or Delete Permanently, which exist in the app today. If the text goes when the Operator completes the request, what does Restore bring back?
- **Searchable copy missing from three rows:** the discard/ship/pickup, return-to-store and rescan rows name only the extracted text (plus the scanned PDF for return). The Background says the searchable copy and search records are always removed with it.
- **HIPAA deletion block:** Operator and Manager remote login cannot delete HIPAA mail. The story gives no expected behaviour (hidden, disabled or error), and does not say who completes a HIPAA customer's request.
- **Access removal:** the actions that count as "access to a PDF is removed" are not listed.
- **Limit not stated:** the story relies on the 100-page / 40 MB limit without giving it, and PSM-12832 shows the limit is not applied today.
- **Verification:** "search records deleted" needs read-only DB checks or developer evidence.

## PSM-13010 – first look

| # | Conflict or gap | PSM-12670 / other source | PSM-13010 |
|---|---|---|---|
| 1 | How it starts | Automatically at release, plus prompts for one account / all accounts | The Tech leader starts each month manually |
| 2 | Re-running a stopped month | – | Only through PSM-12917, which Jira returns as "does not exist or no permission" |
| 3 | Page/size limit | 100 pages / 40 MB per mail item | Not mentioned |
| 4 | PDFs scanned while the "New scans" switch is Off | Become historical and are processed (decision 12-13) | Anything scanned after 1/1/2027 is not processed by the run, so these may never be processed |
| 5 | System failure | Counts toward 3 attempts (PO, 12-15) | Follows PSM-13019: queue pauses, no attempt used. PSM-13019 is itself a **Draft** |
| 6 | Shredded / returned items | Eligible only if a digital copy is kept; returned items excluded | Any physical status if a copy is kept; returned items not mentioned |
| 7 | Reopened account | Queued when reopened | Queued, but not said in which month or whether it waits for the Tech leader |
| 8 | Boundary date | – | "After 1/1/2027": content scanned on 1 January, and the time zone, are undefined |

PSM-12670 test cases that need review if PSM-13010 replaces its start rules: TC-01 to 06, 18, 19, 32, 34, 45, 58. PSM-12670 is Ready for Testing now, so this should be settled before it is executed.

## Decisions (tester, 2026-12-24)

- **HIPAA (row 1):** keep the existing PSM-12679 rule: only non-admin Managers are blocked; Operators for their own store. TC-48 to 51 and 59 keep their rule.
- **Deletion (row 2):** content can be downloaded from Trash → Deleted Scans and from Scan Archive. More lifecycle, undo, consolidation, return, role, rescan-over-limit, search and DB cases requested; see the PSM-12679 title proposal.
- **D81 / D82:** left as drafts, not filed.
- **Next:** PSM-12679 case update and both gap analyses.

- **PSM-13001:** 103 test cases final (Draft in Zephyr), RTM built, rewritten for the deletion, undo, HIPAA and Access User rules; remaining assumptions are in the gap analysis.
- **PSM-13010:** monthly run replaces the PSM-12670 start rules; the story is on hold.

## Risks

- **High – time:** PSM-13010 says the first run starts on 1/1/2027, 8 days from now, and no sub-task has an owner. The sprint itself ends on 2027-01-13.
- **High – missing dependencies:** PSM-12917 and PSM-12688 cannot be opened (deleted, moved or no permission). PSM-12688 was the planned R95 S2 privacy story; its gap analysis is still in this sprint folder.
- **High – searchable PDF quality:** a historical run would create searchable PDFs for old mail with the D81/D82 defects.
- **Medium – different analysis versions:** PSM-12992 cites Feature Analysis v4.0, PSM-13001 and PSM-13010 v3.9, PSM-13019 v3.7.
- **Medium – shared beta:** a monthly run touches all beta accounts and needs approval per run.

## Suggested order

1. PSM-12679: settle D81/D82 and the HIPAA and deletion rules, then update the test cases.
2. PSM-13010: Phase 1 first of the two new stories, because of the 1/1/2027 date and its conflicts with PSM-12670.
3. PSM-13001: Phase 1.
4. PSM-12679 re-execution when PSM-13028 comes off hold and a fix is deployed.
