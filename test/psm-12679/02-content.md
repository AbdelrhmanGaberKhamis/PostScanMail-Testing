Target: https://appbeta.postscanmail.com/login
Type: Functional — PSM-12679 downloaded file content and naming
Drivers: browser, api

Account: qa12661_main only. Steps/expected: TC-08…TC-18 in PSM-12679_cases.json. Download through the UI dialog (record the file name the browser saves and the network call POST /items/{id}/actions/download + its body), then inspect every file with `tools/pdf_text.py`. Keep downloaded files in SESSION_DIR/logs/files/.

## TC-08 Searchable download is the OCR'd PDF of S1 (876637, item 6519566)
Searchable selected → Download. Expected: name ends "_searchable.pdf"; 3 pages; text layer, ORCHIDVALE on page 2 (pdf_text.py); same pages as the source `S1_orchidvale_3p.pdf` (PSM-12661 test-files).

## TC-09 Search/select/copy
Open the searchable file in Edge's (and Chrome's if installed) PDF viewer through the browser (file:// URL): Ctrl+F ORCHIDVALE finds page 2; text is selectable. Adobe Reader is not available: note it. Record pdf_text.py output as the copy check.

## TC-10 Appearance (PH 876678, item 6519616, 8 p)
Download searchable and original; compare page count, page sizes (pdf_text.py) and visually (render page 1 and 5 of both to screenshots in the browser viewer). Expected identical apart from the invisible text layer.

## TC-11 No cover in searchable even after a cover download (S1)
Original + Include cover → Download (expect 4 pages, cover first). Then searchable → Download (expect 3 pages, no cover).

## TC-12 Original has no text layer (S1)
Original + Don't include → 3 pages, "<no text>" on every page; compare SHA256 (`certutil -hashfile <file> SHA256`) of two original downloads (stable).

## TC-13 Original with cover (S1)
Original + Include → 4 pages, page 1 = envelope image, no text.

## TC-14 File names without suggested filename (S1)
"Use Suggested Filename" unchecked: Original → preview + saved name `Envelope-876637.pdf`; Searchable → preview + saved name expected `Envelope-876637_searchable.pdf`. Also record Content-Disposition (api helper: `node tools/psm12679_dl.js qa.psm12661.main@softxpertdev.com 6519566 1 - <out>`).

## TC-15 Suggested filename (S1)
Check "Use Suggested Filename": record preview for original and for searchable; download searchable; expected suggested name + "_searchable". If the suggested name fails (is_ai_generated_file_name_failed) record it as BLOCKED for that part.

## TC-16 Downloads change nothing (S1)
Before/after both downloads: api GET /items/6519566 → status (last_status_id), page counts, folder, is_read; viewer still shows the original pages.

## TC-17 Arabic (AR 876679, item 6519617)
Searchable download: text layer present? Arabic text correct or garbled (known PSM-12833 → reference, not a new bug unless the PDF differs from the OCR text).

## TC-18 JPG content (IMG 876680, item 6519618)
Searchable option offered; download searchable; GREENLANTERN in the text layer; the image page looks like the JPG.
