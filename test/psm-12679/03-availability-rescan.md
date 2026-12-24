Target: https://appbeta.postscanmail.com/login
Type: Functional + API — PSM-12679 availability, mixed items, rescan, bulk (stateful — run in order, in one session)
Drivers: browser, api, db

Accounts: qa12661_main (customer) and operator_admin (anaheim-admin@). Items reserved for this spec: MX 876681, NF 876682, M2 876683, RSB, R2B, LG 876690, BK, PN2, S1 876637 (read-only). RE-RUN: use PN2 instead of PN, RSB instead of RS, R2B instead of R2 (IDs in the test-data "Re-run data 2026-12-22" section); TC-36 uses LG + BK per the 00-common override (not a multi-item selection); TC-35 per the override. Steps/expected: TC-25, 26, 27, 30, 31, 32, 33, 34, 35, 36 and TC-57 in PSM-12679_cases.json. Do NOT touch the Developer Dashboard switches.

## TC-25 Mixed item (MX 876681, item 6519619: PDF 4 p COPPERFIELD + blank PDF 2 p)
Dialog shows the version choice? Download searchable → one file? pages = 4 + 2 = 6 in viewer order; COPPERFIELD in the text layer; blank pages present. db: SELECT o.id,o.item_id,o.processing_status_id,COUNT(p.id) FROM item_content_ocr o LEFT JOIN item_content_ocr_page p ON p.item_content_ocr_id=o.id WHERE o.item_id=6519619 GROUP BY o.id.

## TC-26 Item with no extracted text (NF 876682, item 6519620: blank 2 p)
Expected (AC-2.2 "hidden when the mail item doesn't have extracted text"): no searchable option. Pre-check: API says has_searchable_pdf = true and OCR has 0 text pages. Record what the dialog shows and what the searchable download contains. A Foxit-failed file could not be made on beta (encrypted PDFs are rejected at upload: "Pdf info error"): note it.

## TC-27 Pending OCR (PN 876638, item 6519567)
1. Scan PN: `PW_CHANNEL=msedge node tools/psm_scan.js 329201 876638 "<PSM-12661 test-files>/M1_blueharbor_6p.pdf" <SESSION_DIR>/screenshots`.
2. Immediately (within seconds) poll api GET /items/6519567/actions/download-file-name every 3 s and open the dialog: record when has_searchable_pdf turns true and whether only the original is offered before that. If OCR finishes before you can look, record the timing (PASS by API evidence).

## TC-30 Download starts no OCR / AI Summary
db before/after: SELECT COUNT(*), MAX(updated_at) FROM item_content_ocr WHERE item_id IN (6519566,6519620). Download S1 searchable and NF original (API helper). Expected: no new rows/updates; item AI summary state unchanged (GET /items/{id}).

## TC-31 Large item (LG 876690, item 6519628, 100 pages)
Story/12643: 100 pages or more → excluded, only original. Observed pre-check: OCR'd (100 text pages) and has_searchable_pdf = true. Record the dialog; download original (100 pages). If searchable is offered → FAIL referencing known PSM-12832 (limit not applied on the first Open & Scan).

## TC-32 Multi-PDF (M2 876683, item 6519621: PDF 3 p plain + PDF 5 p SILVERMAPLE)
Searchable → one file 8 pages in viewer order, SILVERMAPLE text in pages 4–8, no pages of other items.

## TC-36 Bulk download keeps originals (S1, PH, S2)
Tick the three → Digital & Scan Settings ▾ → Download (or the bulk download action). Record whether the version choice appears and the files/zip produced; every file must be original (no text layer, no "_searchable").

## TC-33 + TC-57 Rescan removes the old searchable (RS 876684, item 6519622) — in order
1. Download RS searchable via API helper and save the exact request; confirm OLDWILLOW text.
2. Customer requests a content Rescan of RS in the Mailbox UI (record the request). Operator completes it on https://operatorbeta.postscanmail.com/mail/requests/329201 → Rescan tab → upload `RS_new_4p.pdf` (PSM-12661 test-files) → upload. Capture the network calls.
3. Right after: dialog for RS — searchable offered? API download searchable_pdf=true → must not return OLDWILLOW content (TC-57: replay the step-1 request).
4. Original download → the new 4 pages.

## TC-34 Searchable returns after OCR (RS)
Poll has_searchable_pdf until true (max 10 min); searchable download = 4 pages, WILLOWBROOK p4 present, OLDWILLOW absent.

## TC-35 Rescan of one PDF leaves the other (R2 876685, item 6519623)
If the Rescan flow lets you replace only PDF 2, do it with `RS2_rescan_1p.pdf`; otherwise record that the rescan replaces all content (then TC-35 = BLOCKED: not supported). After OCR: KESTRELPOINT still searchable, MOSSRIDGE gone, HAZELCOURT present.
