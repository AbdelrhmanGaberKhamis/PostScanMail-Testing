Target: https://appbeta.postscanmail.com/login
Type: UI / Figma / Responsiveness / Mobile view — PSM-12679 Download PDF dialog
Drivers: browser, ui-check, api

Account: qa12661_main only. Items: S1 (876637), NX (876504, no searchable), SA (876686), FD (876687), TR2 (RE-RUN: replaces TR 876688 — see test-data "Re-run data 2026-12-22"). TC-40: download from Trash IS expected (00-common override). Steps and expected results: TC-01, 02, 04, 05, 06, 07, 40, 41, 42 in PSM-12679_cases.json (replace handles with the items here). Do NOT download anything in this spec except where a TC says so (other specs check file content).

## TC-01 Dialog structure (S1)
1. Log in as qa12661_main, open Inbox, tick S1 (Mail ID 876637) → "Digital & Scan Settings ▾" → "Download".
2. Record every text, section order, option labels, descriptions, checkboxes, filename preview and buttons; screenshot. Expected per TC-01 (story labels "Download searchable PDF" / "Download original"; "1 PDF version" above "2 Cover image").
3. Cancel → nothing downloaded.

## TC-02 Figma comparison
1. With the dialog open on S1, select the searchable option; screenshot.
2. ui-check: compare the Download PDF dialog with Figma node 12864-117373 (reference mode: order, step badges 1/2, radio styles, disabled cover state ≈40% opacity, buttons). Label text deviation that follows the story is allowed; any other deviation fails.
3. Select the original option; screenshot and compare the cover section.

## TC-04 / TC-05 / TC-06 Cover rules (S1, stateful — in order)
1. Original selected → click "Include mail item cover image" then "Don't include…": both selectable (TC-05).
2. Original + Include → switch to the searchable option: record whether the cover section is disabled (greyed, Don't include selected — expected) or hidden; try to click Include (TC-04).
3. Switch back to the original option: record which cover option is selected (TC-06 expects the last choice, Include). Cancel.

## TC-07 Item without searchable version (NX 876504)
1. Open the dialog for NX: expected no version choice, only original + cover options; download it and record the saved file name; check it with tools/pdf_text.py (no text layer). api: GET /items/6515522/actions/download-file-name?use_ai_generated_filename=0 → has_searchable_pdf false.

## TC-40 Entry points
1. Same dialog from Inbox (S1), All Mail Items (S1), Scan Archive (SA 876686), My Folders → QA-12661 (FD 876687).
2. Move TR (876688) to Trash through the UI (Move To ▾ → Trash or the delete/trash action), then open the Download dialog from Trash (record if download is offered there at all).
3. Open S1 in the PDF viewer / inline preview and use its Download action → same dialog? Record each page's result (screenshots).

## TC-41 Responsiveness / TC-42 Mobile view (S1)
1. Dialog at 1366, 1024, 768 px widths (searchable selected): no overlap/cut text; screenshot each.
2. Mobile view 390×844: dialog usable, no horizontal scroll; choose searchable and click Download; record the saved file name.
