// PSM-12679 Download Scanned Mail PDFs with Searchable Text — Phase 2 test cases (source for CSV + RTM).
// Usage: node tools/build_12679_cases.js  → writes <story>/02_Test-Cases/PSM-12679_cases.json
const fs = require('fs');
const path = require('path');

const STORY = path.join(__dirname, '..', 'releases', 'R95', 'R95 S1', 'PSM-12679 - Download Scanned Mail PDFs with Searchable Text', '02_Test-Cases');
const MB = 'https://appbeta.postscanmail.com/mail/inbox';
const OP = 'https://operatorbeta.postscanmail.com/';
const MG = 'https://managerbeta.postscanmail.com/';
const API = 'https://ml-api-beta.maillabs.com';
const CUST = 'abdelrhman@softxpertdev.com';
const SRCH = '"Download searchable PDF"';
const ORIG = '"Download original"';
const INC = '"Include mail item cover image"';
const EXC = '"Don\'t include mail item cover image"';

const BASE = 'Beta with PSM-12643 (extraction) and PSM-12679 deployed; Developer Dashboard switches "New scans & rescans" and "Historical items" = On. Test items from 02_Test-Cases/PSM-12679_test-data.md are prepared (Dashboard OCR log shows the stated result per file).';

const login = (email = CUST, url = MB) => [
  { action: 'Open the Mailbox web app', data: `URL: ${url}`, expected: 'The Mailbox login page is displayed with Email and Password fields and the Log In button' },
  { action: 'Log in as the customer', data: `email: ${email}, password: 12345678`, expected: `Login succeeds and the Inbox is displayed; close the 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups if shown` },
];
const opLogin = () => [
  { action: 'Open the Operator web app', data: `URL: ${OP}`, expected: 'The Operator login page is displayed' },
  { action: 'Log in as the operator', data: 'username: anaheim-admin@softxpertdev.com, password: 12345678', expected: 'Login succeeds and the Operator dashboard of store Anaheim is displayed' },
];
const mgLogin = (user = 'helmy', pw = '1234') => [
  { action: 'Open the Manager web app', data: `URL: ${MG}`, expected: 'The Manager login page is displayed' },
  { action: 'Log in to Manager', data: `username: ${user}, password: ${pw}`, expected: 'Login succeeds and the Manager dashboard is displayed' },
];
const openDlg = (item, where = 'Inbox') => ({
  action: `In ${where} tick item ${item} → "Digital & Scan Settings ▾" → "Download"`,
  data: `item: ${item}`,
  expected: 'The "Download PDF" dialog opens',
});
const pick = (opt) => ({ action: `Select ${opt} under "1 PDF version"`, data: 'N/A', expected: `${opt} is selected` });
const dl = (exp) => ({ action: 'Click "Download PDF"', data: 'N/A', expected: exp });
const reader = (file, exp) => ({ action: 'Open the downloaded file in Adobe Acrobat Reader', data: `file: ${file}`, expected: exp });

const C = [];
let n = 0;
const tc = (type, title, covers, priority, labels, pre, steps, extra = {}) => {
  n += 1;
  C.push({ id: `TC-${String(n).padStart(2, '0')}`, covers, type, title, preconditions: pre ? `${BASE} ${pre}` : BASE, priority, status: 'Draft', component: 'Download PDF', labels, steps, ...extra });
};

// ---------------- UI / Figma ----------------
tc('UI', '[Mailbox][UI] check that user should see the Download PDF dialog with "1 PDF version" (Download searchable PDF / Download original) above "2 Cover image" for an item with a searchable PDF',
  ['AC-1.1', 'AC-N2', 'AC-G07', 'AC-G08'], 'High', 'UI, Positive', 'Item S1 (1 content PDF, 3 pages, cover image) has a searchable version (OCR Completed).', [
    ...login(), openDlg('S1'),
    { action: 'Check the dialog sections from top to bottom', data: 'N/A', expected: 'Title "Download PDF"; section "1 PDF version" with sub-text "Choose which file you download."; options "Download searchable PDF" and "Download original" (story labels, not "Searchable PDF (OCR)" / "Original PDF (not scanned)"); then section "2 Cover image" with "Include mail item cover image" and "Don\'t include mail item cover image"' },
    { action: 'Check the rest of the dialog', data: 'N/A', expected: '"Use Suggested Filename" checkbox, "Filename preview" and the buttons "Download PDF" and "Cancel" are shown' },
    { action: 'Click "Cancel"', data: 'N/A', expected: 'The dialog closes; nothing is downloaded' },
  ]);
tc('Figma', '[Mailbox][Figma] check that the Download PDF dialog should match Figma node 12864-117373 (texts, order, radios, disabled cover state)',
  ['AC-G08'], 'Medium', 'Figma, Positive', 'Figma file u3jJviqKhCntT2uNoNXRJg, node 12864-117373 (Download PDF dialog in the "AI Summary" frame). FIGMA_TOKEN in .env.', [
    ...login(), openDlg('S1'), pick(SRCH),
    { action: 'Compare the dialog with the Figma frame', data: 'Figma node: 12864-117373', expected: 'Same order (cloud icon + title, "1 PDF version", "2 Cover image", checkboxes, filename preview, buttons), step badges "1"/"2", radio style, spacing and colours match; disabled cover option is greyed (≈40% opacity). Only deviation allowed: option labels follow the story ("Download searchable PDF" / "Download original")' },
    pick(ORIG),
    { action: 'Compare the cover section with Figma in the Original state', data: 'N/A', expected: 'Both cover options are fully opaque and clickable; descriptions "Adds the exterior/front image as the first page, followed by scanned content." and "Downloads only the existing scanned content PDF." match Figma' },
  ]);
tc('UI', '[Mailbox][UI] check that user should see no PDF version selected the first time the dialog is opened',
  ['AC-N1'], 'High', 'UI, Positive', 'User qa.psm12679.fresh@softxpertdev.com has never used the new dialog (no remembered choice) and owns item FR1 with a searchable version. Open PO question (Jira): Download button state with no version selected — expected here: disabled.', [
    ...login('qa.psm12679.fresh@softxpertdev.com'), openDlg('FR1'),
    { action: 'Check the "1 PDF version" options', data: 'N/A', expected: 'Neither "Download searchable PDF" nor "Download original" is selected' },
    { action: 'Check the "Download PDF" button', data: 'N/A', expected: 'The button is disabled until a version is selected (pending PO confirmation)' },
    pick(ORIG),
    { action: 'Check the "Download PDF" button again', data: 'N/A', expected: 'The button is enabled' },
  ]);
tc('Functional', `[Mailbox][Functional] check that user should see the cover options disabled with "Don't include mail item cover image" selected when "Download searchable PDF" is selected`,
  ['AC-G02', 'AC-N2'], 'High', 'Functional, Positive', 'Item S1 has a searchable version and a cover image.', [
    ...login(), openDlg('S1'), pick(ORIG),
    { action: `Select ${INC}`, data: 'N/A', expected: `${INC} is selected` },
    pick(SRCH),
    { action: 'Check the "2 Cover image" section', data: 'N/A', expected: `${EXC} is selected automatically; ${INC} is greyed out and disabled` },
    { action: `Try to click ${INC}`, data: 'N/A', expected: 'Nothing changes; the option cannot be selected' },
  ]);
tc('Functional', '[Mailbox][Functional] check that user should be able to choose to include or not include the cover when "Download original" is selected',
  ['AC-N2'], 'High', 'Functional, Positive', 'Item S1 has a searchable version and a cover image.', [
    ...login(), openDlg('S1'), pick(ORIG),
    { action: `Click ${INC}`, data: 'N/A', expected: `${INC} is selected and enabled` },
    { action: `Click ${EXC}`, data: 'N/A', expected: `${EXC} is selected; the previous option is cleared` },
    { action: 'Click "Cancel"', data: 'N/A', expected: 'The dialog closes; nothing is downloaded' },
  ]);
tc('Functional', '[Mailbox][Functional] check that user should get the last cover choice back when switching from "Download searchable PDF" to "Download original"',
  ['AC-G02'], 'Medium', 'Functional, Edge', 'Item S1 has a searchable version and a cover image. Assumption: Q-09 recommended answer (last cover choice returns).', [
    ...login(), openDlg('S1'), pick(ORIG),
    { action: `Select ${INC}`, data: 'N/A', expected: `${INC} is selected` },
    pick(SRCH),
    { action: 'Check the cover section', data: 'N/A', expected: `Cover options disabled, ${EXC} shown selected` },
    pick(ORIG),
    { action: 'Check the cover section', data: 'N/A', expected: `Cover options enabled again and ${INC} is selected (the last choice)` },
  ]);
tc('UI', '[Mailbox][UI] check that user should see only the original download (no PDF version choice) for an item without a searchable PDF',
  ['AC-2.1', 'AC-2.2', 'AC-2.5'], 'High', 'UI, Negative', 'Item NX was scanned before release and has no searchable version and no extracted text.', [
    ...login(), openDlg('NX'),
    { action: 'Check the dialog', data: 'N/A', expected: '"Download searchable PDF" is not shown; only the original download with the cover options is available (as before the release)' },
    dl('The original PDF of NX downloads with the existing file name (no "_searchable" suffix)'),
    reader('<NX file>.pdf', 'Same pages as in the viewer; Ctrl+F finds no text (no text layer)'),
  ]);

// ---------------- Download content / naming ----------------
tc('Functional', '[Mailbox][Functional] check that user should download the OCR-processed PDF with "Download searchable PDF"',
  ['AC-1.2', 'AC-G01'], 'High', 'Functional, Positive', 'Item S1: content PDF S1_orchidvale_3p.pdf (3 pages, "ORCHIDVALE" on page 2), OCR Completed.', [
    ...login(), openDlg('S1'), pick(SRCH),
    dl('One PDF downloads; the file name ends with "_searchable.pdf"'),
    reader('<S1 name>_searchable.pdf', 'The file opens with 3 pages; Ctrl+F "ORCHIDVALE" finds 1 match on page 2'),
    { action: 'Compare with S1_orchidvale_3p.pdf', data: 'file: S1_orchidvale_3p.pdf', expected: 'Same document (same 3 pages, same content) — not another item\'s PDF' },
  ]);
tc('Functional', '[Mailbox][Functional] check that user should search, select and copy text in the downloaded searchable PDF in Acrobat, Chrome and Edge',
  ['AC-1.3'], 'High', 'Functional, Positive', 'Searchable file of item S1 downloaded (see TC-08).', [
    ...login(), openDlg('S1'), pick(SRCH), dl('<S1 name>_searchable.pdf downloads'),
    reader('<S1 name>_searchable.pdf', 'Ctrl+F "ORCHIDVALE" finds the word on page 2'),
    { action: 'Select the line containing ORCHIDVALE, copy it and paste into Notepad', data: 'N/A', expected: 'The pasted text equals the printed line, words in the right order' },
    { action: 'Repeat the search and copy in Chrome and in Edge built-in PDF viewers', data: 'browsers: Chrome, Edge', expected: 'Search finds the word and copy/paste gives the same text in both' },
  ]);
tc('Functional', "[Mailbox][Functional] check that the searchable PDF should keep the original's appearance, images, page order, page count and quality",
  ['AC-1.4'], 'High', 'Functional, Positive', 'Item PH: 5-page PDF with photos, a table and a stamp, OCR Completed.', [
    ...login(), openDlg('PH'), pick(SRCH), dl('<PH name>_searchable.pdf downloads'),
    pick(ORIG), dl('The original PDF of PH downloads (open the dialog again first)'),
    { action: 'Open both files side by side at 100 % and 200 % zoom', data: 'files: <PH name>.pdf, <PH name>_searchable.pdf', expected: 'Same page count (5) and order; images, table, stamp and colours identical; no visible OCR text drawn over the page; no blur or lower resolution' },
    { action: 'Compare page sizes in Document Properties', data: 'N/A', expected: 'Page size and orientation are identical for every page' },
  ]);
tc('Functional', '[Mailbox][Functional] check that the searchable PDF should contain no cover page even when the cover was included in the previous download',
  ['AC-G02'], 'High', 'Functional, Edge', 'Item S1 has a cover image and a searchable version.', [
    ...login(), openDlg('S1'), pick(ORIG),
    { action: `Select ${INC} and click "Download PDF"`, data: 'N/A', expected: 'The original PDF downloads with the cover image as page 1 (4 pages)' },
    openDlg('S1'), pick(SRCH),
    dl('<S1 name>_searchable.pdf downloads'),
    reader('<S1 name>_searchable.pdf', '3 pages; page 1 is content page 1 (no cover image page)'),
  ]);
tc('Functional', '[Mailbox][Functional] check that user should download the scanned PDF without a text layer with "Download original"',
  ['AC-1.7'], 'High', 'Functional, Positive', 'Item S1 has a searchable version.', [
    ...login(), openDlg('S1'), pick(ORIG),
    { action: `Select ${EXC} and click "Download PDF"`, data: 'N/A', expected: 'One PDF downloads with the existing name (no "_searchable" suffix)' },
    reader('<S1 name>.pdf', '3 pages identical to S1_orchidvale_3p.pdf; Ctrl+F "ORCHIDVALE" finds nothing; text cannot be selected'),
    { action: 'Compare the file size and checksum with the original uploaded file', data: 'command: certutil -hashfile <file> SHA256', expected: 'Same as the original PDF stored before OCR (file unchanged)' },
  ]);
tc('Functional', '[Mailbox][Functional] check that user should download the original PDF with the cover image as page 1 when "Include mail item cover image" is chosen',
  ['AC-N2', 'AC-7.6'], 'Medium', 'Functional, Positive', 'Item S1 has a cover image and a searchable version.', [
    ...login(), openDlg('S1'), pick(ORIG),
    { action: `Select ${INC}`, data: 'N/A', expected: `${INC} is selected` },
    dl('The PDF downloads without the "_searchable" suffix'),
    reader('<S1 name>.pdf', '4 pages: page 1 = cover (exterior) image, pages 2–4 = the 3 content pages; no text layer'),
  ]);
tc('Functional', '[Mailbox][Functional] check that the system should add the "_searchable" suffix to the searchable file name and keep the existing name for the original',
  ['AC-1.6', 'AC-G06'], 'High', 'Functional, Positive', 'Item S1 has a searchable version. "Use Suggested Filename" unchecked. Note the existing file name of S1 downloads before release (e.g. Envelope-<Mail ID>.pdf).', [
    ...login(), openDlg('S1'),
    { action: 'Uncheck "Use Suggested Filename", select "Download original" and check "Filename preview"', data: 'N/A', expected: 'Preview shows the existing name, e.g. "Envelope-<Mail ID>.pdf"' },
    dl('The file is saved as "Envelope-<Mail ID>.pdf" (same as before the release)'),
    openDlg('S1'), pick(SRCH),
    { action: 'Check "Filename preview" and click "Download PDF"', data: 'N/A', expected: 'Preview and saved file are "Envelope-<Mail ID>_searchable.pdf" (suffix before .pdf, nothing else changed)' },
  ]);
tc('Functional', '[Mailbox][Functional] check that the system should add the "_searchable" suffix to the suggested filename when "Use Suggested Filename" is checked',
  ['AC-1.6', 'AC-G06'], 'Medium', 'Functional, Positive', 'Item S1 has a searchable version and AI scan results (suggested name available).', [
    ...login(), openDlg('S1'), pick(ORIG),
    { action: 'Check "Use Suggested Filename" and read "Filename preview"', data: 'N/A', expected: 'Preview shows the suggested descriptive name (e.g. "<Sender>-<date>.pdf"), no suffix' },
    pick(SRCH),
    { action: 'Read "Filename preview" and click "Download PDF"', data: 'N/A', expected: 'Preview and saved file = the same suggested name + "_searchable" before ".pdf"' },
  ]);
tc('Functional', "[Mailbox][Functional] check that downloading either version should not change the original PDF or the mail item's information",
  ['AC-1.5'], 'High', 'Functional, Positive', 'Item S1 is read, not starred, in Inbox, has a searchable version.', [
    ...login(),
    { action: 'Open item S1 details and note status, page count, dates, folder, read state and the PDF in the viewer', data: 'item: S1', expected: 'Values recorded (e.g. status "Scanned", 3 pages)' },
    openDlg('S1'), pick(SRCH), dl('Searchable file downloads'),
    openDlg('S1'), pick(ORIG), dl('Original file downloads'),
    { action: 'Refresh the page and open item S1 again', data: 'N/A', expected: 'Status, page count, dates, folder and read state unchanged; the viewer still shows the original PDF; no new entry in the item history except the existing download log (if any)' },
  ]);
tc('Functional', '[Mailbox][Functional] check that user should copy Arabic and mixed Arabic/English text in the right order from a searchable PDF',
  ['AC-1.3'], 'Medium', 'Functional, Edge', 'Item AR: 2-page PDF — page 1 Arabic "مستند اختبار التحميل", page 2 mixed "Invoice رقم 4521 للعميل", OCR Completed.', [
    ...login(), openDlg('AR'), pick(SRCH), dl('<AR name>_searchable.pdf downloads'),
    reader('<AR name>_searchable.pdf', 'Ctrl+F "اختبار" finds the word on page 1'),
    { action: 'Copy the page-1 line and the page-2 line and paste into Notepad', data: 'N/A', expected: 'Arabic text is pasted right-to-left in the correct word order; mixed line reads "Invoice رقم 4521 للعميل" (not reversed or garbled)' },
  ]);
tc('Functional', '[Mailbox][Functional] check that user should download a searchable PDF for scanned image (JPG) content',
  ['AC-G01'], 'Medium', 'Functional, Positive', 'Item IMG: content uploaded as JPG with the text "GREENLANTERN", OCR Completed.', [
    ...login(), openDlg('IMG'),
    { action: 'Check the "1 PDF version" options', data: 'N/A', expected: '"Download searchable PDF" is offered' },
    pick(SRCH), dl('<IMG name>_searchable.pdf downloads'),
    reader('<IMG name>_searchable.pdf', 'The image page looks the same as the uploaded JPG; Ctrl+F "GREENLANTERN" finds it'),
  ]);

// ---------------- Remembered choice ----------------
tc('Functional', '[Mailbox][Functional] check that the dialog should preselect the version user chose in their last completed download',
  ['AC-1.8', 'AC-N1'], 'High', 'Functional, Positive', 'Items S1 and PH have searchable versions.', [
    ...login(), openDlg('S1'), pick(SRCH), dl('Searchable file downloads'),
    openDlg('PH'),
    { action: 'Check "1 PDF version"', data: 'N/A', expected: '"Download searchable PDF" is preselected' },
    pick(ORIG), dl('Original file downloads'),
    { action: 'Log out, log in again and open the Download dialog of S1', data: `email: ${CUST}`, expected: '"Download original" is preselected' },
  ]);
tc('Functional', '[Mailbox][Functional] check that cancelling the dialog should not change the remembered version',
  ['AC-N1'], 'Medium', 'Functional, Negative', 'Remembered version of the user is "Download original" (last completed download). Item S1 has a searchable version.', [
    ...login(), openDlg('S1'),
    { action: 'Check the preselected version', data: 'N/A', expected: '"Download original" is preselected' },
    pick(SRCH),
    { action: 'Click "Cancel"', data: 'N/A', expected: 'The dialog closes; nothing is downloaded' },
    openDlg('S1'),
    { action: 'Check the preselected version', data: 'N/A', expected: '"Download original" is still preselected' },
  ]);
tc('Functional', '[Mailbox][Functional] check that the remembered version should be kept per user, not per account (owner vs sub-user)',
  ['AC-1.8'], 'High', 'Functional, Positive', 'Account 377: owner tj@softxpertdev.com and regular sub-user mollylgreene@softxpertdev.com; items KP (owner) and MR (sub-user) have searchable versions.', [
    ...login('tj@softxpertdev.com'), openDlg('KP'), pick(SRCH), dl('Searchable file downloads; log out'),
    ...login('mollylgreene@softxpertdev.com'), openDlg('MR'), pick(ORIG), dl('Original file downloads; log out'),
    { action: 'Log in as tj@ and open the Download dialog of KP', data: 'email: tj@softxpertdev.com, password: 12345678', expected: '"Download searchable PDF" is preselected (not the sub-user\'s choice)' },
    { action: 'Log in as mollylgreene@ and open the Download dialog of MR', data: 'email: mollylgreene@softxpertdev.com, password: 12345678', expected: '"Download original" is preselected' },
  ]);
tc('Functional', '[Mailbox][Functional] check that a remembered "Download searchable PDF" should fall back to Original for an item without a searchable version and stay saved',
  ['AC-G05'], 'High', 'Functional, Edge', 'Remembered version = "Download searchable PDF". Item NX has no searchable version, item S1 has one.', [
    ...login(), openDlg('NX'),
    { action: 'Check the dialog', data: 'N/A', expected: 'No searchable option; the original download is used' },
    dl('The original PDF of NX downloads (no "_searchable" suffix)'),
    openDlg('S1'),
    { action: 'Check the preselected version', data: 'N/A', expected: '"Download searchable PDF" is still preselected (saved choice not changed by the NX download)' },
  ]);
tc('Functional', '[Mailbox][Functional] check that the remembered version should apply on another browser for the same user',
  ['AC-1.8'], 'Low', 'Functional, Edge', 'PENDING developers\' answer on where the choice is stored (PO comment 63007). Remembered version in Chrome = "Download searchable PDF". Item S1 has a searchable version.', [
    ...login(), openDlg('S1'), pick(SRCH), dl('Searchable file downloads in Chrome'),
    { action: 'Open Edge (no previous session) and log in as the same user', data: `browser: Edge, email: ${CUST}, password: 12345678`, expected: 'Inbox is displayed' },
    openDlg('S1'),
    { action: 'Check the preselected version', data: 'N/A', expected: '"Download searchable PDF" is preselected (choice stored for the user, not the browser) — update when the developers confirm' },
  ]);
tc('Functional', "[Mailbox][Functional] check that user B should not get user A's remembered version on the same browser",
  ['AC-1.8'], 'Medium', 'Functional, Edge', `Same Chrome profile. ${CUST} remembered "Download searchable PDF"; qa.psm12679.fresh@softxpertdev.com has no remembered choice and item FR1 with a searchable version.`, [
    ...login(), openDlg('S1'), pick(SRCH), dl('Searchable file downloads'),
    { action: 'Log out (do not clear browser data)', data: 'N/A', expected: 'Login page is displayed' },
    { action: 'Log in as user B', data: 'email: qa.psm12679.fresh@softxpertdev.com, password: 12345678', expected: 'Inbox of user B is displayed' },
    openDlg('FR1'),
    { action: 'Check the preselected version', data: 'N/A', expected: 'No version is preselected (user A\'s choice is not applied)' },
  ]);

// ---------------- Availability, switches, multiple files, rescan, historical ----------------
tc('Functional', '[Mailbox][Functional] check that user should download one file with searchable versions of the processed PDFs and originals of the rest for a partly processed item',
  ['AC-2.2.1', 'AC-4.1', 'AC-G03'], 'High', 'Functional, Edge', 'Item MX: PDF 1 (2 pages, "NORTHWIND") OCR Completed; PDF 2 (encrypted PDF, 3 pages) OCR Failed.', [
    ...login(), openDlg('MX'),
    { action: 'Check the "1 PDF version" options', data: 'N/A', expected: '"Download searchable PDF" is offered (one file succeeded)' },
    pick(SRCH), dl('One file "<MX name>_searchable.pdf" downloads'),
    reader('<MX name>_searchable.pdf', '5 pages in viewer order: pages 1–2 searchable (Ctrl+F "NORTHWIND" finds it), pages 3–5 = the original PDF 2 pages without text; nothing missing'),
  ]);
tc('Functional', '[Mailbox][Functional] check that user should see only the original download for an item whose OCR failed',
  ['AC-2.1', 'AC-2.5'], 'High', 'Functional, Negative', 'Item NF: single PDF whose OCR Failed (Dashboard failed list shows Foxit reason).', [
    ...login(), openDlg('NF'),
    { action: 'Check the dialog', data: 'N/A', expected: '"Download searchable PDF" is not shown' },
    dl('The original PDF of NF downloads (no suffix)'),
    { action: 'Check the Developer Dashboard OCR log for NF', data: 'N/A', expected: 'No new retry/processing event was created by the download' },
  ]);
tc('Functional', '[Mailbox][Functional] check that user should see only the original download while OCR is pending',
  ['AC-2.1', 'AC-2.6'], 'Medium', 'Functional, Edge', 'Operator access to scan a new item PN for the customer.', [
    ...opLogin(),
    { action: 'Open & Scan a new item for mailbox 600811 and upload a 10-page PDF', data: 'file: PN_10p.pdf', expected: 'Scan completes; Dashboard OCR log shows the file as Pending/Processing' },
    ...login(), openDlg('PN'),
    { action: 'Check the dialog while OCR is still pending', data: 'N/A', expected: 'Only the original download is offered; it downloads normally' },
    { action: 'Wait until OCR Completed, refresh and open the dialog again', data: 'N/A', expected: '"Download searchable PDF" is now offered' },
  ]);
tc('Functional', '[Mailbox][Functional] check that user should still download existing searchable PDFs when the "New scans & rescans" switch is Off',
  ['AC-2.3', 'AC-2.4'], 'High', 'Functional, Positive', 'Super Admin access to the Developer Dashboard; the user\'s OK for toggling the switch on beta. Item S1 has a searchable version.', [
    { action: 'In the Developer Dashboard turn "New scans & rescans" Off', data: 'switch: New scans & rescans = Off', expected: 'Switch shows Off' },
    ...login(), openDlg('S1'),
    { action: 'Check the dialog', data: 'N/A', expected: '"Download searchable PDF" is still offered' },
    pick(SRCH), dl('<S1 name>_searchable.pdf downloads and is searchable ("ORCHIDVALE" found)'),
    { action: 'Turn the switch back On', data: 'switch: New scans & rescans = On', expected: 'Switch shows On' },
  ]);
tc('Functional', '[Mailbox][Functional] check that user should see only the original download for items scanned while the switch is Off',
  ['AC-2.5', 'AC-2.6'], 'Medium', 'Functional, Negative', 'User\'s OK for toggling the switch. Operator access.', [
    { action: 'In the Developer Dashboard turn "New scans & rescans" Off', data: 'N/A', expected: 'Switch shows Off' },
    ...opLogin(),
    { action: 'Open & Scan a new item OFF for mailbox 600811', data: 'file: OFF_2p.pdf', expected: 'Scan completes; no OCR event in the Dashboard log' },
    ...login(), openDlg('OFF'),
    { action: 'Check the dialog and download', data: 'N/A', expected: 'Only the original is offered and downloads; turn the switch back On afterwards' },
  ]);
tc('Functional', '[Mailbox][Functional] check that the system should not start or retry OCR or AI Summary when either version is downloaded',
  ['AC-2.7', 'AC-7.5'], 'High', 'Functional, Negative', 'Items S1 (OCR Completed) and NF (OCR Failed). Developer Dashboard OCR log open in another tab; note the last event time per item.', [
    ...login(), openDlg('S1'), pick(SRCH), dl('Searchable file downloads'),
    openDlg('NF'), dl('Original file downloads'),
    { action: 'Refresh the Dashboard OCR log and the AI Summary tab of S1 and NF', data: 'N/A', expected: 'No new OCR processing, retry or AI Summary request for S1 or NF after the noted times' },
    { action: 'Check the counters in the Dashboard', data: 'N/A', expected: 'Processed/Failed/Pending counters unchanged' },
  ]);
tc('Functional', '[Mailbox][Functional] check that user should see only the original download for a large item excluded from OCR',
  ['AC-3.1', 'AC-3.2'], 'Medium', 'Functional, Boundary', 'Item LG: PDF above the PSM-12643 OCR size/page limit (<limit from PSM-12643>), excluded from OCR.', [
    ...login(), openDlg('LG'),
    { action: 'Check the dialog', data: 'N/A', expected: '"Download searchable PDF" is not shown' },
    dl('The original large PDF downloads completely (same page count as uploaded)'),
    { action: 'Compare file size with the uploaded file', data: 'N/A', expected: 'Sizes identical; download behaves as before the release' },
  ]);
tc('Functional', '[Mailbox][Functional] check that user should download the correct searchable PDF of each content PDF of a multi-PDF item',
  ['AC-4.1', 'AC-4.2'], 'High', 'Functional, Positive', 'Item M2: PDF 1 (2 pages, "NORTHGATE"), PDF 2 (4 pages, "SOUTHGATE"), both OCR Completed.', [
    ...login(), openDlg('M2'), pick(SRCH), dl('One file "<M2 name>_searchable.pdf" downloads'),
    reader('<M2 name>_searchable.pdf', '6 pages in viewer order; "NORTHGATE" found on pages 1–2 area, "SOUTHGATE" on pages 3–6 area'),
    { action: 'Compare with the item S1 searchable file', data: 'N/A', expected: 'No pages of another item are included' },
  ]);
tc('Functional', '[Mailbox][Functional] check that the previous searchable PDF should no longer be offered after a content Rescan while the new original stays downloadable',
  ['AC-4.3', 'AC-4.4'], 'High', 'Functional, Edge', 'Item RS: PDF 3 pages with "OLDWILLOW", OCR Completed; rescan file RS_rescan_4p.pdf ("NEWBIRCH") ready.', [
    ...login(), openDlg('RS'), pick(SRCH), dl('Searchable file with "OLDWILLOW" downloads (baseline)'),
    { action: 'Request a content Rescan of RS; operator completes it with the new file', data: 'file: RS_rescan_4p.pdf', expected: 'Rescan Complete; OCR of the new file Pending' },
    openDlg('RS'),
    { action: 'Check the dialog and download', data: 'N/A', expected: 'Only the original is offered; the 4-page new PDF downloads; no file with "OLDWILLOW" is available' },
  ]);
tc('Functional', '[Mailbox][Functional] check that "Download searchable PDF" should return for the replacement PDF only after its OCR succeeds',
  ['AC-4.5'], 'High', 'Functional, Positive', 'Item RS after the content Rescan of TC-33, OCR of the new file now Completed.', [
    ...login(), openDlg('RS'),
    { action: 'Check the dialog', data: 'N/A', expected: '"Download searchable PDF" is offered' },
    pick(SRCH), dl('<RS name>_searchable.pdf downloads'),
    reader('<RS name>_searchable.pdf', '4 pages; "NEWBIRCH" found; "OLDWILLOW" not found'),
  ]);
tc('Functional', "[Mailbox][Functional] check that rescanning one PDF should not affect downloads of the item's other PDFs",
  ['AC-4.6'], 'Medium', 'Functional, Edge', 'Item R2: PDF 1 ("KEEPOAK", 2 p) and PDF 2 ("SWAPELM", 3 p), both OCR Completed. Rescan file R2_new_2p.pdf ("NEWELM") replaces PDF 2.', [
    ...login(),
    { action: 'Rescan PDF 2 of R2; wait for OCR Completed of the new file', data: 'file: R2_new_2p.pdf', expected: 'Rescan Complete; new file OCR Completed' },
    openDlg('R2'), pick(SRCH), dl('<R2 name>_searchable.pdf downloads'),
    reader('<R2 name>_searchable.pdf', '"KEEPOAK" (PDF 1, unchanged, still searchable) and "NEWELM" found; "SWAPELM" not found'),
  ]);
tc('Functional', '[Mailbox][Functional] check that bulk download should keep using the original PDFs',
  ['AC-4.7'], 'High', 'Functional, Positive', 'Items S1, PH and M2 have searchable versions.', [
    ...login(),
    { action: 'Tick S1, PH and M2 → "Digital & Scan Settings ▾" → "Download"', data: 'items: S1, PH, M2', expected: 'The existing bulk download runs (no PDF version choice, or the choice is not applied to bulk)' },
    { action: 'Open the downloaded files / archive', data: 'N/A', expected: 'Every file is the original (no "_searchable" suffix, no text layer: Ctrl+F "ORCHIDVALE" finds nothing)' },
    { action: 'Compare names and count with the pre-release bulk download', data: 'N/A', expected: 'Same names and number of files as before' },
  ]);
tc('Functional', '[Mailbox][Functional] check that user should download a searchable PDF for a processed historical item without a new Open & Scan',
  ['AC-5.1', 'AC-5.4'], 'High', 'Functional, Positive', 'Item HS: scanned before release, processed by historical migration (PSM-12670) — OCR Completed; no new Open & Scan requested.', [
    ...login(), openDlg('HS', 'All Mail Items'),
    { action: 'Check the dialog', data: 'N/A', expected: '"Download searchable PDF" is offered' },
    pick(SRCH), dl('<HS name>_searchable.pdf downloads and its text is searchable'),
    { action: 'Check item HS requests/history', data: 'N/A', expected: 'No new Open & Scan request and no charge was created' },
  ]);
tc('Functional', '[Mailbox][Functional] check that user should see only the original download for an unprocessed historical item',
  ['AC-5.2'], 'Medium', 'Functional, Negative', 'Item HN: historical, not processed yet (or failed in migration).', [
    ...login(), openDlg('HN', 'All Mail Items'),
    { action: 'Check the dialog', data: 'N/A', expected: '"Download searchable PDF" is not shown' },
    dl('The original PDF downloads as before the release'),
  ]);
tc('Functional', '[Mailbox][Functional] check that user should download searchable PDFs of discarded (copy kept), shipped and picked-up historical items',
  ['AC-5.3'], 'Medium', 'Functional, Positive', 'Historical processed items HD (discarded, digital copy kept), HSH (shipped), HPK (picked up).', [
    ...login(),
    { action: 'Find HD in All Mail Items, open the Download dialog, choose "Download searchable PDF" and download', data: 'item: HD', expected: 'Searchable file downloads and is searchable' },
    { action: 'Repeat for HSH', data: 'item: HSH', expected: 'Searchable file downloads and is searchable' },
    { action: 'Repeat for HPK', data: 'item: HPK', expected: 'Searchable file downloads and is searchable' },
  ]);
tc('Functional', '[Mailbox][Functional] check that user should get the same download dialog from Inbox, All Mail Items, Scan Archive, My Folders, Trash and the PDF viewer',
  ['AC-1.1'], 'Medium', 'Functional, Positive', 'Processed items: S1 (Inbox), SA (Scan Archive), FD (My Folders → QA-12679), TR (Trash).', [
    ...login(), openDlg('S1', 'Inbox'),
    { action: 'Open the Download dialog of S1 from All Mail Items', data: 'item: S1', expected: 'Same dialog with "Download searchable PDF" and "Download original"' },
    { action: 'Repeat from Scan Archive (SA), My Folders → QA-12679 (FD) and Trash (TR)', data: 'items: SA, FD, TR', expected: 'Same dialog on every page; downloading searchable gives the matching item\'s file' },
    { action: 'Open S1 in the PDF viewer and use its Download action', data: 'N/A', expected: 'Same dialog and options' },
  ]);

// ---------------- Responsiveness / mobile ----------------
tc('Responsiveness', '[Mailbox][Responsiveness] check that the Download PDF dialog should display without overlap at 1366, 1024 and 768 px',
  ['AC-G08'], 'Low', 'Responsiveness, Positive', 'Item S1 has a searchable version.', [
    ...login(), openDlg('S1'),
    { action: 'Resize the browser to each width', data: 'widths: 1366, 1024, 768 px', expected: 'All texts, radios, badges and buttons are visible without overlap or cut text; the dialog scrolls if taller than the window' },
    pick(SRCH),
    { action: 'Check the disabled cover state at 768 px', data: 'N/A', expected: 'Disabled state still visible and readable' },
  ]);
tc('Mobile view', '[Mailbox][Mobile view] check that user should choose the version and download it in the mobile web view (390 px)',
  ['AC-G08'], 'Low', 'Mobile view, Positive', 'Chrome DevTools device "iPhone 12 Pro" (390×844) or a real phone browser. Item S1 has a searchable version.', [
    ...login(), openDlg('S1'),
    { action: 'Check the dialog layout', data: 'N/A', expected: 'Full-width dialog; both sections, checkbox and buttons reachable by scrolling; no horizontal scroll' },
    pick(SRCH), dl('<S1 name>_searchable.pdf downloads on the device'),
  ]);
tc('Mobile', '[Mailbox][Mobile] check that the mobile app download should stay unchanged (original PDF)',
  ['AC-7.6'], 'Low', 'Mobile, Positive', 'iOS app mailbox-ios-test on BrowserStack (or Android test build) logged in as a test-server customer with a processed item.', [
    { action: 'Open the mobile app and log in', data: 'iOS build: mailbox-ios-test-5.11-992', expected: 'Inbox is displayed' },
    { action: 'Open the processed item and use Download / Share PDF', data: 'N/A', expected: 'No PDF version choice is shown (as before)' },
    { action: 'Open the shared/downloaded PDF', data: 'N/A', expected: 'It is the original PDF (no "_searchable" suffix)' },
    { action: 'Use the other existing PDF actions (view, rescan request)', data: 'N/A', expected: 'They behave as before the release' },
  ]);

// ---------------- Manager / Operator / emails / regressions ----------------
tc('Functional', '[Manager][Functional] check that Manager downloads should keep using the original PDF without a searchable option',
  ['AC-6.1', 'AC-6.3'], 'High', 'Functional, Positive', 'Item S1 (account 600811) has a searchable version.', [
    ...mgLogin(),
    { action: 'Open "Download items", search for mailbox 600811 / item S1 and download it', data: 'item: S1', expected: 'No "Download searchable PDF" option anywhere in Manager' },
    { action: 'Open the downloaded file', data: 'N/A', expected: 'Original PDF with the existing name; Ctrl+F "ORCHIDVALE" finds nothing' },
  ]);
tc('Functional', '[Operator][Functional] check that the Open & Scan email attachment should stay the original scanned PDF',
  ['AC-6.2', 'AC-6.4'], 'High', 'Functional, Positive', 'Customer email notifications for Open & Scan enabled with PDF attachment; catch-all inbox access (Roundcube).', [
    ...opLogin(),
    { action: 'Open & Scan a new item EM for mailbox 600811 with a 2-page PDF containing "EMAILCHECK"; wait for OCR Completed', data: 'file: EM_2p.pdf', expected: 'Scan completes; OCR Completed' },
    { action: 'Open the "Scan complete" email in the catch-all inbox', data: `to: ${CUST}`, expected: 'Email received with the PDF attachment' },
    { action: 'Open the attachment', data: 'N/A', expected: 'Original PDF: same as EM_2p.pdf, no text layer (Ctrl+F "EMAILCHECK" finds nothing), no "_searchable" in the name' },
  ]);
tc('Functional', '[Mailbox][Functional] check that "Email as PDF" should keep sending the original PDF',
  ['AC-7.6'], 'Medium', 'Functional, Positive', 'Item S1 has a searchable version; mailbox not HIPAA.', [
    ...login(),
    { action: 'Tick S1 → "Digital & Scan Settings ▾" → "Email as PDF" and send it', data: 'to: qa.psm12679.share@softxpertdev.com', expected: 'Success message; the email is sent' },
    { action: 'Open the email in the catch-all inbox and its attachment', data: 'N/A', expected: 'Original PDF without a text layer and without "_searchable" in the name' },
  ]);
tc('Functional', '[Mailbox][Functional] check that PDF viewing, Rescan and Automations > Specific Sender should behave as before',
  ['AC-7.6'], 'Medium', 'Functional, Positive', 'Item S1 has a searchable version; an Automation rule "Specific Sender = <S1 sender> → Scan" exists.', [
    ...login(),
    { action: 'Open S1 in the PDF viewer and page through it', data: 'N/A', expected: 'The original PDF shows as before (same pages, zoom, download icon opens the new dialog)' },
    { action: 'Request a cover Rescan of S1 and cancel the request', data: 'N/A', expected: 'Request/cancel flow unchanged' },
    { action: 'Operator receives a new item from <S1 sender>', data: 'N/A', expected: 'Automation > Specific Sender rule still triggers the scan; the new item downloads normally' },
  ]);

// ---------------- Authorization / HIPAA ----------------
tc('Authorization', '[Manager][Authorization] check that a non-admin Manager in remote login should not see "Download searchable PDF" for a HIPAA mailbox',
  ['AC-7.7', 'AC-G04'], 'High', 'Authorization, Negative', 'Account qa.psm12679.hipaa@softxpertdev.com with HIPAA subscription; item HP has a searchable version. Manager user qa.psm12679.support (non-admin role) created by helmy.', [
    ...mgLogin('qa.psm12679.support', '12345678'),
    { action: 'Find the HIPAA customer and use "Login as customer" (remote login)', data: 'customer: qa.psm12679.hipaa@softxpertdev.com', expected: 'The customer\'s Mailbox opens in remote login' },
    openDlg('HP'),
    { action: 'Check the dialog', data: 'N/A', expected: '"Download searchable PDF" is not shown; only the original download is available' },
  ]);
tc('Authorization', '[Manager][Authorization] check that an admin Manager in remote login should download the searchable PDF for a HIPAA mailbox',
  ['AC-G04'], 'High', 'Authorization, Positive', 'Same HIPAA account and item HP; Manager admin helmy.', [
    ...mgLogin(),
    { action: 'Remote-login to the HIPAA customer', data: 'customer: qa.psm12679.hipaa@softxpertdev.com', expected: 'Customer Mailbox opens' },
    openDlg('HP'), pick(SRCH), dl('<HP name>_searchable.pdf downloads and is searchable ("HELIOSTAT" found)'),
  ]);
tc('Authorization', '[Operator][Authorization] check that operator in remote login should get the searchable download only for mail items of their own store',
  ['AC-G04'], 'High', 'Authorization, Negative', 'Account qa.psm12679.multi@softxpertdev.com with addresses at Anaheim (store 6) and Albuquerque (store 1022); item AN (Anaheim) and AQ (Albuquerque) both have searchable versions.', [
    ...opLogin(),
    { action: 'Remote-login to customer qa.psm12679.multi@', data: 'customer: qa.psm12679.multi@softxpertdev.com', expected: 'Customer Mailbox opens' },
    openDlg('AN'),
    { action: 'Check the dialog for AN and download searchable', data: 'N/A', expected: '"Download searchable PDF" offered and downloads' },
    openDlg('AQ'),
    { action: 'Check the dialog for AQ', data: 'N/A', expected: '"Download searchable PDF" is not offered (other store); only the original' },
  ]);
tc('Authorization', '[Manager][Authorization] check that a non-admin Manager in remote login should see the searchable download for a non-HIPAA mailbox',
  ['AC-7.7'], 'Medium', 'Authorization, Boundary', `Manager non-admin qa.psm12679.support; customer ${CUST} (not HIPAA), item S1 has a searchable version.`, [
    ...mgLogin('qa.psm12679.support', '12345678'),
    { action: 'Remote-login to the non-HIPAA customer', data: `customer: ${CUST}`, expected: 'Customer Mailbox opens' },
    openDlg('S1'), pick(SRCH), dl('<S1 name>_searchable.pdf downloads'),
  ]);
tc('Authorization', "[Mailbox][Authorization] check that a sub-user should not download either version of items they can't access",
  ['AC-7.1'], 'High', 'Authorization, Negative', 'Account 377: item KP belongs to owner tj@ only; sub-user mollylgreene@ has no access to it.', [
    ...login('mollylgreene@softxpertdev.com'),
    { action: 'Search the Inbox and All Mail Items for KP', data: 'search: <KP Mail ID>', expected: 'KP is not listed; no Download action for it' },
    { action: 'In DevTools replay the owner\'s download request for KP with the sub-user\'s session', data: '<DOWNLOAD_REQUEST> with item KP, version searchable and original', expected: '403 (or 404) for both; no file returned' },
  ]);

// ---------------- API ----------------
const apiPre = 'Capture the web app\'s download request (<DOWNLOAD_REQUEST>, endpoint not known yet) from DevTools when downloading S1; bearer token of the customer from the same session. Base API: ' + API + '.';
tc('API', '[Mailbox][API] check that the system should return 200 with the searchable PDF for the user\'s own item',
  ['AC-1.2', 'AC-7.2'], 'High', 'API, Positive', apiPre, [
    ...login(), openDlg('S1'), pick(SRCH),
    { action: 'Click "Download PDF" with DevTools Network open and copy the request as cURL', data: 'N/A', expected: '<DOWNLOAD_REQUEST> recorded: method, URL, version parameter (searchable) and response 200' },
    { action: 'Replay the request with the customer token', data: 'Authorization: Bearer <customer token>', expected: '200; Content-Type application/pdf (or a signed URL that returns it); body = searchable PDF of S1' },
    { action: 'Replay with the version parameter = original', data: 'version: original', expected: '200; original PDF of S1 (no text layer)' },
  ]);
tc('API', "[Mailbox][API] check that the system should return 403/404 for the searchable or original PDF of another account's item",
  ['AC-7.1', 'AC-7.3'], 'High', 'API, Negative', apiPre + ' Item KP of account 377 (id <KP id>).', [
    { action: 'Replay <DOWNLOAD_REQUEST> with the item id changed to KP', data: 'item id: <KP id>, version: searchable, token: customer 600811', expected: '403 or 404; no PDF bytes; errors[].uuid present' },
    { action: 'Repeat with version = original', data: 'version: original', expected: '403 or 404' },
    { action: 'Repeat with a document/file id of KP instead of the item id (if the request uses file ids)', data: '<KP file id>', expected: '403 or 404' },
    { action: 'Change a signed URL signature/expiry (if a signed URL is returned)', data: 'tampered URL', expected: '403; file not served' },
  ]);
tc('API', '[Mailbox][API] check that the system should reject a searchable request for an item without a searchable version and start no OCR',
  ['AC-2.1', 'AC-2.7'], 'High', 'API, Negative', apiPre + ' Item NX (no searchable version) id <NX id>.', [
    { action: 'Replay <DOWNLOAD_REQUEST> for NX with version = searchable', data: 'item id: <NX id>, version: searchable', expected: '404/422 with a clear error, or the original PDF per the fallback rule — never a 500; no file named "_searchable"' },
    { action: 'Check the Developer Dashboard OCR log', data: 'N/A', expected: 'No OCR job created for NX' },
    { action: 'Replay with version = unknown value', data: 'version: abc', expected: '422 validation error (not 500)' },
  ]);
tc('API', '[Mailbox][API] check that the system should not add a cover page when the searchable request asks for the cover',
  ['AC-G02'], 'High', 'API, Negative', apiPre, [
    { action: 'Replay <DOWNLOAD_REQUEST> for S1 with version = searchable and the cover parameter = include', data: 'version: searchable, cover: true', expected: '200 without cover page, or 422 rejecting the combination' },
    { action: 'Open the returned PDF (if 200)', data: 'N/A', expected: '3 pages, page 1 = content page 1 (no cover image)' },
    { action: 'Replay with version = original and cover = include', data: 'version: original, cover: true', expected: '200; 4 pages with the cover as page 1' },
  ]);
tc('API', '[Mailbox][API] check that the system should return 403/404 for the old searchable link after a content Rescan',
  ['AC-4.3'], 'High', 'API, Negative', apiPre + ' Old searchable download request/URL of RS saved before the Rescan (TC-33).', [
    { action: 'Replay the saved old searchable request/URL of RS after the Rescan', data: '<RS old searchable request>', expected: '403/404 (or the new file only) — the OLDWILLOW file is never returned' },
    { action: 'Replay the current request for RS while OCR of the new file is pending', data: 'version: searchable', expected: 'No searchable file (404/422 or original fallback)' },
    { action: 'Replay with version = original', data: 'version: original', expected: '200; the new 4-page original' },
  ]);
tc('API', '[Mailbox][API] check that the system should refuse old links of deleted PDFs and of accounts closed with data deletion',
  ['AC-7.4'], 'High', 'API, Negative', apiPre + ' Item DD (searchable, saved request); account qa.psm12679.close@softxpertdev.com with item CL (searchable, saved request).', [
    { action: 'Discard DD with "delete digital copy" and replay its saved searchable and original requests', data: '<DD requests>', expected: '403/404/410 for both; no file' },
    { action: 'Close account qa.psm12679.close@ with data deletion (Operator/Manager)', data: 'N/A', expected: 'Account closed; data deletion confirmed' },
    { action: 'Replay the saved searchable and original requests of CL', data: '<CL requests>', expected: '401/403/404 for both; no file' },
  ]);
tc('API', '[Manager][API] check that the system should return 403 when a non-admin Manager remote session requests a HIPAA searchable PDF',
  ['AC-7.7'], 'High', 'API, Negative', 'Remote-login session of non-admin Manager qa.psm12679.support on the HIPAA account (TC-48); <DOWNLOAD_REQUEST> known.', [
    { action: 'With the remote-login token request the searchable version of HP', data: 'item: HP, version: searchable', expected: '403; no PDF' },
    { action: 'Request the original version of HP with the same token', data: 'version: original', expected: '200; original PDF' },
    { action: 'Repeat the searchable request with the admin (helmy) remote token', data: 'token: admin remote session', expected: '200; searchable PDF' },
  ]);
tc('API', '[Mailbox][API] check that the system should save the remembered version for the user, not the account',
  ['AC-1.8'], 'Medium', 'API, Positive', 'Applies if the choice is stored on the server (developers to confirm). Owner tj@ and sub-user mollylgreene@ of account 377.', [
    { action: 'After TC-21, read the user preference/settings response for tj@ (from DevTools when the dialog opens)', data: 'token: tj@', expected: 'Remembered version = searchable' },
    { action: 'Read the same for mollylgreene@', data: 'token: mollylgreene@', expected: 'Remembered version = original (separate per user)' },
    { action: 'Try to update mollylgreene@\'s preference using tj@\'s token and her user id', data: 'user id: <molly id>', expected: '403/404; her value unchanged' },
  ]);

// ---------------- Authentication ----------------
tc('API', '[Mailbox][API] check that the system should return 401 for download requests without a token or with an expired one',
  ['AC-7.2'], 'High', 'API, Negative', apiPre, [
    { action: 'Replay <DOWNLOAD_REQUEST> for S1 (searchable) without the Authorization header', data: 'no token', expected: '401; no PDF' },
    { action: 'Replay with an expired/logged-out token', data: 'token after logout', expected: '401; no PDF' },
    { action: 'Replay with a malformed token', data: 'Bearer abc', expected: '401' },
  ]);
tc('Authentication', '[Mailbox][Authentication] check that user should be sent to login with no file downloaded when the session expires while the dialog is open',
  ['AC-7.2'], 'Medium', 'Authentication, Negative', 'Item S1 has a searchable version. Session invalidated by logging out in a second tab.', [
    ...login(), openDlg('S1'), pick(SRCH),
    { action: 'In a second tab log out of the Mailbox', data: 'N/A', expected: 'Second tab shows the login page' },
    dl('No file is downloaded; the first tab redirects to login (or shows the session-expired message)'),
  ]);
tc('Authentication', '[Mailbox][Authentication] check that a logged-out user should not download a copied searchable link',
  ['AC-7.3'], 'Medium', 'Authentication, Negative', 'Searchable download URL of S1 copied from DevTools during a session.', [
    ...login(), openDlg('S1'), pick(SRCH),
    { action: 'Click "Download PDF" and copy the file URL from DevTools', data: 'N/A', expected: 'URL copied' },
    { action: 'Log out and open the copied URL in a private window', data: 'copied URL', expected: '401/403 or redirect to login; no PDF (or, for a signed URL, it expires within its stated lifetime — note the lifetime)' },
  ]);

fs.mkdirSync(STORY, { recursive: true });
fs.writeFileSync(path.join(STORY, 'PSM-12679_cases.json'), JSON.stringify(C, null, 2));
console.log(`${C.length} cases → ${path.join(STORY, 'PSM-12679_cases.json')}`);
