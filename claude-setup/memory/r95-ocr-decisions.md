---
name: r95-ocr-decisions
description: "R95 (Foxit OCR epic PSM-12697) tester/PO decisions from the 2026-12-13 gap analysis — switches, migration, HIPAA, languages, download cover rule"
metadata:
  node_type: memory
  type: project
  originSessionId: 71d991fb-a33b-484f-a5fc-b9cd8a219c71
  modified: 2026-12-13T16:54:07.321Z
---

R95 = Foxit OCR release. R95 S1: PSM-12643, 12652, 12661, 12670, 12679, 12901; R95 S2: PSM-12688. Gap analyses in `releases/R95/<sprint>/<KEY> - …/01_Gap-Analysis/`; decisions posted as Jira comments 62631–62637 on 2026-12-13.

Decisions the user gave on 2026-12-13 (PO clarifications + answers):
- OCR supports ALL languages (auto-detected, Arabic RTL, mixed pages). The old 17-Nov "English only, skip others" rule is dead; PSM-12833 remains only as "Arabic indexed as garbled text".
- Two switches in the **Developer Dashboard** (devs / Super Admin only), both **On** by default: "New scans & rescans" and "Historical items".
- Historical switch = STOP control, not a trigger: Off → the mail item being extracted finishes, no further item starts; On again → nothing resumes until the command/prompt is run again (it continues with the remaining items).
- Historical migration starts automatically once at release AND via two prompts: one customer account / all eligible historical content.
- PDFs scanned while "New scans & rescans" is Off become historical items.
- Searchable PDF is built from the 12643 extraction but implemented and tested in PSM-12679.
- Download dialog: when Searchable PDF is chosen, the cover-image option is disabled (no cover page). Mixed items → one download (searchable for processed PDFs + originals of the rest).
- HIPAA mailboxes: only **non-admin Managers** lose OCR features; admin Managers keep them; Operators (remote login) see OCR only for mail items of their own store.
- Search pages: all six (Inbox, All Mail Items, Scan Archive, Outgoing Mail, Trash, My Folders). Clicking the item expands it as today; clicking a search result opens the matching page.
- After Rescan (cover or content) or Undo, old OCR text must not appear or be searchable.
- "Grace period" = annual subscription after its first failed payment (included in historical OCR).
- OCR text must be encrypted in the DB (method still under discussion; user will report back).

Still open with PO on 12-13: Partial Match built at all?; cover-option look + final Figma proposal (12679); prompt-run file scope (12901); counters/failed-list ACs (12901); how QA verifies non-UI security ACs (PO + Mostafa Ahmed, developer).

**Why:** these answers override the story text where they conflict; Phase 2 titles and execution must follow them.
**How to apply:** use them for R95 test design/execution; check the story folder and Jira for newer PO answers first ([[multi-device-work]]). Toggling switches / running prompts on beta needs the user's OK per run ([[dev-dashboard-commands-need-approval]]).
