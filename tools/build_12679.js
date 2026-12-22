// PSM-12679 run → run-summary.json, report.md, bugs/bug-list.md + bugs/reports/D*.md in the run folder,
// the story master list 05_Bugs/bug-list.md, and zephyr-results.json (for tools/zephyr.js results).
// node tools/build_12679.js "<run dir>"   (ARTIFACT_URL env = online report link)
const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..');
const SUMMARY = 'Download Scanned Mail PDFs with Searchable Text';
const STORY = path.join(ROOT, 'releases', 'R95', 'R95 S1', `PSM-12679 - ${SUMMARY}`);
const runDir = path.resolve(process.argv[2]); const runName = path.basename(runDir);
const ARTIFACT = process.env.ARTIFACT_URL || '';
const cases = JSON.parse(fs.readFileSync(path.join(STORY, '02_Test-Cases', 'PSM-12679_cases.json'), 'utf8'));
const rtm = JSON.parse(fs.readFileSync(path.join(STORY, '03_RTM', 'PSM-12679_rtm.json'), 'utf8'));
const keyOf = Object.fromEntries(rtm.test_cases.map((t) => [t.id, t.key]));
const P = 'passed', F = 'failed', B = 'blocked', Q = 'warning';
const SS = (sess, f) => `browser-sessions/${sess}-151307-f2a2/screenshots/${f}`;
const ui = 'dialog-ui', ct = 'content', av = 'availability', ro = 'roles', az = 'authz-api', rm = 'remembered';
const T = '2026-12-16T';
// [status, start, end (UTC hh:mm), note, [shot, caption]]
const R = {
  'TC-01': [F, '13:15', '13:20', 'Order OK ("1 PDF version" above "2 Cover image", Use Suggested Filename, preview, Download PDF / Cancel). Labels are Figma\'s "Searchable PDF (OCR)" / "Original PDF (not scanned)" and "Include mail item image" / "Scanned contents only" — PO (15-Dec) asked for the story labels "Download searchable PDF" / "Download original". D84.', [SS(ui, 'tc01-dialog-s1.png'), 'Dialog on S1']],
  'TC-02': [F, '13:20', '13:27', 'ui-check vs Figma "Pop up" 12864:117261 (parent of the linked button node): with Searchable selected the "2 Cover image" section is removed instead of greyed (≈40 %) with "Don\'t include" selected (D85); cover labels/descriptions and the note text differ; Figma\'s "Include AI Summary" is absent (asked in Jira 63015).', [SS(ui, 'tc02-ui-check-actual.png'), 'Live dialog (Searchable)']],
  'TC-03': [Q, '13:59', '14:03', 'qa.psm12679.fresh@ (no saved choice, settings 0/1): "Original PDF (not scanned)" is preselected and Download PDF is enabled. Story note says no option selected at first; open PO question (Jira 63015) whether the button must stay disabled.', [SS(rm, 'tc03-dialog-initial.png'), 'First open – Original preselected']],
  'TC-04': [F, '13:27', '13:30', 'Original + Include → Searchable: the whole cover section disappears (not in the DOM) instead of being shown disabled with "Don\'t include" selected. Include cannot be clicked only because it is hidden. D85.', [SS(ui, 'tc04-searchable-after-include.png'), 'Cover section hidden']],
  'TC-05': [P, '13:30', '13:31', 'With Original, "Include mail item image" and "Scanned contents only" are both selectable and exclusive (labels differ from the story, see D84).', [SS(ui, 'tc05-include.png'), 'Cover options with Original']],
  'TC-06': [P, '13:31', '13:32', 'Original + Include → Searchable → Original: cover section returns with Include selected (last choice kept).', [SS(ui, 'tc06-back-original.png'), 'Last cover choice restored']],
  'TC-07': [P, '13:32', '13:35', 'NX 876504 (scanned 15-Dec, has_searchable_pdf false): no PDF-version section, only cover options; download Envelope-876504.pdf, 3 pages, no text layer.', [SS(ui, 'tc07-nx-dialog.png'), 'Item without searchable version']],
  'TC-08': [F, '13:15', '13:17', 'S1 searchable: 3 pages with text layer, ORCHIDVALE on page 2 (correct content), but saved as Envelope-876637.pdf — no "_searchable" suffix (D80).', [SS(ct, 'tc08-s1-searchable-after.png'), 'Searchable saved without suffix']],
  'TC-09': [P, '13:17', '13:19', 'Text layer verified by extraction (pdf_text.py, PyMuPDF search: ORCHIDVALE only on page 2). The browser PDF viewers cannot be driven headless and Acrobat is not installed: the select/copy-in-viewer part was not done by hand.', []],
  'TC-10': [F, '13:19', '13:23', 'PH 8 p: page count and sizes match, but the searchable file is Foxit "editable text" output: the text pixels are erased from the scan image and the words are drawn as VISIBLE text in FoxitSansOTF (131 Tj on S1 p2, no invisible render mode), so no page looks like the original. D81 (re-checked by the orchestrator).', [SS(ct, 's1-zoom-srch-p2.png'), 'Searchable page re-typeset']],
  'TC-11': [P, '13:23', '13:24', 'Original + Include → 4 pages (cover first); next searchable download → 3 pages, no cover; the POST sends no cover field for searchable.', []],
  'TC-12': [P, '13:24', '13:25', 'Original: 3 pages, no text; SHA256 de3a6bc3… identical for two downloads and equal to the uploaded S1_orchidvale_3p.pdf.', []],
  'TC-13': [P, '13:25', '13:26', 'Original + cover: 4 pages, page 1 = envelope image (595×842), no text, name Envelope-876637.pdf.', [SS(ct, 's1-cover-p1.png'), 'Cover as page 1']],
  'TC-14': [F, '13:26', '13:31', 'Use Suggested Filename off: Original preview/saved name Envelope-876637.pdf (OK); Searchable preview and saved name also Envelope-876637.pdf, API Content-Disposition the same (13:31:45 UTC). Expected Envelope-876637_searchable.pdf. D80.', []],
  'TC-15': [B, '13:31', '13:32', '"Use Suggested Filename" cannot be turned on: greyed with the toast "We couldn\'t generate the suggested filename…"; download-file-name?use_ai_generated_filename=1 → is_ai_generated_file_name_failed=true for S1, PH, MX, M2 (no AI results for QA items).', [SS(ct, 'tc15-s1-sug-srch-err.png'), 'Suggested filename unavailable']],
  'TC-16': [P, '13:32', '13:33', 'GET /items/6519566 identical before/after both downloads (read state, folder, marks, last operation); original still byte-identical to the source.', []],
  'TC-17': [F, '13:33', '13:34', 'AR searchable: the Arabic line "مستند اختبار البحث الضوئي" is erased from the page image and drawn as visible garbage "jjphll <\'tyll jUlkl tVhoA" (OCR garbling = known PSM-12833, but here the PDF content itself is destroyed). D82.', [SS(ct, 'ar-srch-p2.png'), 'Arabic replaced by garbage']],
  'TC-18': [P, '13:34', '13:35', 'IMG (JPG): searchable offered; 1 page, GREENLANTERN in the text layer (name without suffix, D80).', []],
  'TC-19': [P, '14:05', '14:10', 'settings-general 0→1 after S1 searchable, PH dialog preselects Searchable; 1→0 after PH original; after logout/login S1 preselects Original. The choice is saved by the download POST itself (no separate call).', [SS(rm, 'tc19-s1-after-relogin-dialog.png'), 'Original preselected after relogin']],
  'TC-20': [P, '14:10', '14:12', 'Remembered Original: select Searchable, Cancel → no POST, settings stay 0, reopen preselects Original.', [SS(rm, 'tc20-reopen-dialog.png'), 'Cancel keeps Original']],
  'TC-21': [B, '14:12', '14:13', 'Needs a second user in the same account: access user qa.psm12679.sub@ was created (POST /accounts/663525/access-users 200) but stays inactive (invite pending; login 404 User not found).', []],
  'TC-22': [P, '14:13', '14:16', 'Remembered Searchable (1): NX dialog has no version choice, original downloaded (body without searchable_pdf), settings stay 1, S1 still preselects Searchable.', [SS(rm, 'tc22-nx-dialog.png'), 'Fallback item']],
  'TC-23': [P, '14:16', '14:18', 'Second isolated browser, same user: S1 preselects Searchable → the choice is stored on the server (settings-general), not in the browser.', [SS(rm, 'tc23-browser2-dialog.png'), 'Other browser']],
  'TC-24': [P, '14:18', '14:22', 'Same browser storage: qa.psm12679.fresh@ (own value 0) gets Original on FR1, not main\'s Searchable; multi gets its own value.', [SS(rm, 'tc24-fresh-dialog.png'), 'User B own value']],
  'TC-25': [P, '13:14', '13:17', 'MX (COPPERFIELD 4 p + blank 2 p): version choice offered; one file, 6 pages, pages 1–4 searchable (COPPERFIELD p3), pages 5–6 original. (Original of a multi-file item downloads as Envelope-876681.zip — existing behaviour.)', [SS(av, 'tc25-dialog-MX.png'), 'Mixed item dialog']],
  'TC-26': [F, '13:17', '13:20', 'NF (blank 2 p): OCR done with 0 text pages, yet has_searchable_pdf=true and the dialog offers Searchable; its "searchable" file has no text layer (118,795 B vs 551 B original). AC-2.2 says hide the option without extracted text. D83. A Foxit-failed file could not be made (encrypted PDFs rejected at upload: "Pdf info error").', [SS(av, 'tc26-dialog-NF.png'), 'Searchable offered without text']],
  'TC-27': [P, '13:16', '13:18', 'PN scanned 13:16:57 → has_searchable_pdf false at 13:16:58, true at 13:17:02 (OCR ≈4 s); the pending window is too short for the UI, verified by API.', []],
  'TC-28': [P, '14:25', '14:28', 'Developer Dashboard "Toggle Content OCR" → "Content OCR — New scans & rescans" OFF at 14:25:44 UTC: S1 still offers Searchable, file has the text layer.', [SS(rm, 'tc28-s1-switchoff-dialog.png'), 'Switch Off – searchable still offered']],
  'TC-29': [P, '14:26', '14:30', 'OFF 876639 scanned with the switch Off (14:26:50): no OCR row, has_searchable_pdf false after 2+ min, dialog shows only original. Switch back ON 14:30:13 UTC (verified).', [SS(rm, 'tc29-off-dialog.png'), 'Scanned while Off']],
  'TC-30': [P, '13:20', '13:22', 'item_content_ocr rows/updated_at for S1 and NF unchanged after downloads; no AI summary request.', []],
  'TC-31': [F, '13:22', '13:24', 'LG (100 pages, at the exclusion limit) was OCR\'d and offers a searchable version (8 MB, text layer). Known bug PSM-12832 (limits not applied on the first Open & Scan) — not re-filed.', [SS(av, 'tc31-dialog-LG.png'), '100-page item']],
  'TC-32': [P, '13:24', '13:26', 'M2 (3 p + 5 p): one 8-page searchable file in viewer order, SILVERMAPLE on page 7, no foreign pages.', [SS(av, 'tc32-dialog-M2.png'), 'Multi-PDF item']],
  'TC-33': [P, '13:15', '13:32', 'RS content Rescan (complete-rescan 13:31:02): the new file\'s OCR finished 13:31:14; the searchable download now has only the new 4 pages (OLDWILLOW gone). Before the operator upload the old searchable was still offered (rescan pending). The no-searchable pending window lasted <12 s.', []],
  'TC-34': [P, '13:32', '13:33', 'RS searchable after OCR: 4 pages, WILLOWBROOK p4, no OLDWILLOW.', [SS(av, 'tc34-dialog-RS.png'), 'Replacement searchable']],
  'TC-35': [B, '13:33', '13:36', 'Not supported: Rescan offers only Envelope / Content and replaces ALL content (R2 became the 1-page rescan file; KESTRELPOINT and MOSSRIDGE gone). Per-PDF replacement does not exist.', [SS(av, 'tc35-rescan-dialog-R2.png'), 'Rescan options']],
  'TC-36': [B, '13:36', '13:37', 'No bulk download in the Mailbox: 3 items → Download shows "Action Not Allowed: This action can only be performed on one mail item at a time." (Manager has an account-level images zip, see TC-44.)', [SS(av, 'tc36-bulk.png'), 'Single item only']],
  'TC-37': [B, '-', '-', 'Not run — historical items are out of scope for PSM-12679 (user decision 2026-12-16).', []],
  'TC-38': [B, '-', '-', 'Not run — historical items are out of scope for PSM-12679 (user decision 2026-12-16).', []],
  'TC-39': [B, '-', '-', 'Not run — historical items are out of scope for PSM-12679 (user decision 2026-12-16).', []],
  'TC-40': [Q, '13:35', '13:48', 'Same dialog from Inbox, All Mail Items, Scan Archive (SA), My Folders → QA-12661 (FD) and the preview download icon. Trash has no Download / Digital & Scan Settings at all (only Summarize Mail, Cancel Request) — question whether Trash is expected. TR was discarded (copy kept) to reach Trash.', [SS(ui, 'tc40-scanarchive-sa.png'), 'Scan Archive']],
  'TC-41': [P, '13:48', '13:49', '1366, 1024, 768 px: dialog 577 px, no overlap or horizontal scroll.', [SS(ui, 'tc41-768.png'), '768 px']],
  'TC-42': [F, '13:49', '13:50', '390×844: dialog 374 px, usable; the searchable download is saved as Envelope-876637.pdf (D80).', [SS(ui, 'tc42-mobile-dialog.png'), 'Mobile view']],
  'TC-43': [B, '-', '-', 'Skipped by the user (BrowserStack minutes).', []],
  'TC-44': [P, '13:15', '13:19', 'Manager has no per-item download and no searchable option: Support → Download Account Mail Items returns 329201_Images.zip (page JPEGs, no PDFs, no text). TC wording (item PDF) to be updated.', [SS(ro, 'tc44-manager-download-page.png'), 'Manager download page']],
  'TC-45': [P, '13:19', '13:26', '"Scan Complete" emails attach only the envelope JPEG (no PDF), so nothing searchable is sent. TC premise (PDF attachment) does not match beta — wording to be updated.', [SS(ro, 'tc45-webmail-search.png'), 'Catch-all search']],
  'TC-46': [P, '13:26', '13:32', '"Email PDF Copy" of S1: attachment Envelope-876637.pdf, 4 pages, no text layer (original).', [SS(ro, 'tc46-email-dialog.png'), 'Email PDF Copy']],
  'TC-47': [P, '13:33', '13:41', 'Viewer unchanged; Envelope Rescan request + cancel OK; Specific Sender automation rule created and deleted. (Rule triggering on a new item not run.)', [SS(ro, 'tc47-automation-saved.png'), 'Automation rule']],
  'TC-48': [B, '13:20', '13:45', 'Manager user qa.psm12679.support (role Support, id 19742) created, but Add User has no password field and the reset mail never arrived → cannot log in. HIPAA state of 663526 recorded.', []],
  'TC-49': [P, '13:35', '13:38', 'helmy (admin) remote session on the HIPAA customer: HP offers Searchable; 2-page file with HELIOSTAT (name without suffix, D80).', [SS(az, 'tc49-admin-hipaa-dialog.png'), 'Admin remote HIPAA']],
  'TC-50': [P, '13:38', '13:42', 'Operator anaheim-admin@ remote session on multi: AN offers Searchable and downloads (ANAHEIMOAK). Other-store (Albuquerque) half not possible on beta.', [SS(az, 'tc50-operator-remote-AN-dialog.png'), 'Operator remote']],
  'TC-51': [B, '-', '-', 'No non-admin Manager session (see TC-48).', []],
  'TC-52': [B, '13:45', '13:47', 'Sub-user qa.psm12679.sub@ created but inactive (invite pending); no item to deny.', []],
  'TC-53': [P, '13:14', '13:15', 'POST /items/6519566/actions/download searchable → 200 PDF with text; original → 200 without text; GET → 405.', []],
  'TC-54': [P, '13:14', '13:15', 'main token on other accounts\' items 6519632 / 6519633 → 403 code 15 "Unauthorized access" (uuid 9bba8770-f952-11f1-87a4-05177193f732 …), no PDF.', []],
  'TC-55': [P, '13:14', '13:16', 'NX searchable → 400 code 221 "Content not found." (uuid a02588f0-f952-11f1-b606-11271c05a230); searchable_pdf "abc"/null/2 → 422 "must be true or false"; no OCR row created.', []],
  'TC-56': [P, '13:16', '13:17', 'searchable + include_cover_image true → 3 pages, cover ignored; original + cover → 4 pages.', []],
  'TC-57': [P, '13:31', '13:32', 'Replaying the pre-rescan searchable request after the rescan returns only the new 4-page content (OLDWILLOW absent). No per-version URL exists.', []],
  'TC-58': [Q, '13:48', '13:58', 'Closed account (customer close, no data-deletion option exists anywhere): old token → 403, new login → 404 User not found — OK. But DD discarded WITH "Delete Scanned Content(s)" (complete-recycle 200, scans_trash_date set) still downloads both versions (200) 7+ min later; an item deleted the same way on 15-Dec (876514) also still downloads. Affects the original too → likely existing behaviour; to compare on prestage.', [SS(az, 'tc58-dd-discard-completed-operator.png'), 'Discard with delete completed']],
  'TC-59': [B, '13:38', '13:40', 'Admin part PASS (admin remote token: searchable 200, original 200). Non-admin part needs the non-admin Manager session (TC-48).', []],
  'TC-60': [P, '14:22', '14:25', 'Per-user settings records (587860/587862/587940) with different values; settings endpoint takes no user id (PUT/POST 405); main cannot download fresh\'s item (403). Same-account half blocked with TC-21.', []],
  'TC-61': [P, '13:16', '13:18', 'No token → 401 "User not authenticated". Malformed / logged-out token → 404 code 12 "Invalid token" — accepted platform behaviour (tester, PSM-12561/12088). No file returned.', []],
  'TC-62': [P, '13:50', '13:52', 'Logout in a second tab sends the dialog tab to /login at once; no download, no API call.', [SS(az, 'tc62-after-logout-click-download.png'), 'Redirected to login']],
  'TC-63': [P, '13:52', '13:53', 'Download is a Bearer-token POST returning the PDF; no GET/signed link (GET 405); without token 401.', []],
};
const exists = (rel) => fs.existsSync(path.join(runDir, rel));
const testCases = cases.map((c) => {
  const [status, s, e, note, shot] = R[c.id];
  const t = (x) => (x === '-' ? '2026-12-16T13:13:07Z' : `${T}${x}:00Z`);
  return { id: c.id, key: keyOf[c.id], name: `${c.id} ${c.title}`, spec: c.type, status, startedAt: t(s), endedAt: t(e),
    steps: [{ note }], screenshots: shot && shot.length && exists(shot[0]) ? [{ path: shot[0], caption: shot[1] }] : [], lastUpdated: runName };
});
const count = (st) => testCases.filter((c) => c.status === st).length;
const summary = { total: testCases.length, passed: count(P), failed: count(F), blocked: count(B), warning: count(Q), naDescoped: 0 };

const MB = 'https://appbeta.postscanmail.com/login';
const login = ['Open https://appbeta.postscanmail.com/login in Chrome.', 'Log in as qa.psm12661.main@softxpertdev.com; close the 2FA recommendation (Cancel) and the "Share Your Feedback" popup (X) if shown.'];
const openDlg = (mid) => `In Inbox tick the checkbox of the mail item with Mail ID ${mid}, then click "Digital & Scan Settings ▾" → "Download".`;
const ENV = 'Beta — Mailbox https://appbeta.postscanmail.com (main.0d8c6f3e3f966271.js), API https://ml-api-beta.maillabs.com/api/v2, Edge (Playwright msedge channel), 2026-12-16';
const DEV = 'mostafa ahmed (assignee of PSM-12681 Development on the story) — to be confirmed by the tester.';
const RS = (s, f) => `04_Execution/${runName}/browser-sessions/${s}-151307-f2a2/${f}`;
const defects = [
  { id: 80, severity: 'Medium', priority: 'High', title: '[Mailbox][Download PDF] Searchable PDF is downloaded without the "_searchable" suffix — same file name as the original',
    description: 'PO answer (Jira comment 63007): the searchable file gets a "_searchable" suffix and the existing naming is kept otherwise. On beta the searchable download, the dialog\'s Filename preview and the API Content-Disposition all use the original name (Envelope-<Mail ID>.pdf), so the two versions cannot be told apart and the second download overwrites / duplicates the first in the browser\'s folder.',
    steps: [...login, openDlg('876637'), 'In the "Download PDF" dialog leave "Use Suggested Filename" unchecked and select "Searchable PDF (OCR)".', 'Read the "Filename preview".', 'Click "Download PDF" and check the saved file name.'],
    expected: 'Filename preview and saved file: Envelope-876637_searchable.pdf (the original stays Envelope-876637.pdf).',
    actual: 'Filename preview "Envelope-876637.pdf"; the browser saves Envelope-876637.pdf; the file is the searchable one (text layer, ORCHIDVALE on page 2). Same for Mail IDs 876678, 876679, 876680, 876681, 876683, 876684, 876694 and via the API.',
    evidence: [RS(ct, 'screenshots/tc08-s1-searchable-selected.png'), RS(ct, 'screenshots/tc08-s1-searchable-after.png'), RS(ct, 'logs/tc14-api-cd.log')],
    related: 'TC-08 (PSM-T39395), TC-14 (PSM-T39401), TC-42 (PSM-T39429), TC-49 (PSM-T39436) — AC-1.6, AC-G06', reproducibility: 'Always (9/9 items, UI + API)',
    tech: 'POST https://ml-api-beta.maillabs.com/api/v2/items/6519566/actions/download body {"use_ai_generated_filename":false,"searchable_pdf":true} → 200, Content-Disposition: attachment; filename=Envelope-876637.pdf, 558112 B, 2026-12-16T13:31:45Z. No error uuid (200 response). GET /items/6519566/actions/download-file-name returns only with_cover_image / without_cover_image (no searchable name).' },
  { id: 81, severity: 'High', priority: 'High', title: '[Mailbox][Download PDF] Searchable PDF does not keep the original appearance — scanned text is erased and redrawn as visible Foxit-font text',
    description: 'AC-1.4: the searchable PDF must preserve the original document\'s appearance, images, page order and quality (an invisible text layer over the scan). The downloaded searchable file is Foxit "editable text" output: on each page the text pixels are removed from the scan image and the recognised words are drawn as visible text in FoxitSansOTF / FoxitSansOTF-Bold with per-word scaling and offsets, so lines look different from the scan and every OCR mistake becomes visible on the page.',
    steps: [...login, openDlg('876637'), 'Select "Original PDF (not scanned)" and click "Download PDF" (save it).', 'Open the dialog again for 876637, select "Searchable PDF (OCR)" and click "Download PDF".', 'Open both files side by side at 200 % zoom on page 2 and compare the text lines.'],
    expected: 'Page 2 of the searchable file looks exactly like page 2 of the original (same image); the recognised text is an invisible layer used only for search/select/copy.',
    actual: 'The searchable page shows re-typeset text in another font (jittery line spacing, different letter shapes); the underlying page image has white blocks where the text was. Page 2 contains 131 visible text-show operators in FoxitSansOTF and no invisible render mode (checked by the orchestrator on its own download). Same on item 876678 (8/8 pages differ).',
    evidence: [RS(ct, 'screenshots/s1-zoom-orig-p2.png'), RS(ct, 'screenshots/s1-zoom-srch-p2.png'), RS(ct, 'screenshots/s1-srch-p2-image-xref20.png'), RS(ct, 'logs/files/s1_srch.pdf'), RS(ct, 'logs/files/s1_orig_a.pdf')],
    related: 'TC-10 (PSM-T39397), TC-08 — AC-1.4, AC-G01', reproducibility: 'Always (S1 3/3 pages, PH 8/8 pages)',
    tech: 'POST /api/v2/items/6519566/actions/download {"use_ai_generated_filename":false,"searchable_pdf":true} → 200 (no error uuid; content defect), 2026-12-16 ~13:20 UTC. Searchable p2: fonts /FoxitSansOTF, /FoxitSansOTF-Bold, 131 Tj, no "3 Tr"; replaced image xref 20 vs original xref 8. Foxit should be asked for "searchable image" (invisible text) output instead of editable text.' },
  { id: 82, severity: 'High', priority: 'High', title: '[Mailbox][Download PDF] Arabic text is wiped from the searchable PDF page and replaced by visible garbled text',
    description: 'Consequence of D81 on non-Latin content: for Arabic pages the original Arabic text is erased from the page image and the garbled OCR result is drawn in its place, so the customer\'s document content is lost in the searchable version (PSM-12833 covers only the garbled search text, not the PDF content).',
    steps: [...login, openDlg('876679'), 'Select "Searchable PDF (OCR)" and click "Download PDF".', 'Open the file and look at the Arabic line on page 2; compare with the "Original PDF (not scanned)" download of the same item.'],
    expected: 'Page 2 still shows the Arabic line "مستند اختبار البحث الضوئي" exactly as scanned.',
    actual: 'The Arabic line is gone from the page and the visible text reads "jjphll <\'tyll jUlkl tVhoA"; the text layer holds the same garbage.',
    evidence: [RS(ct, 'screenshots/ar-src-p2.png'), RS(ct, 'screenshots/ar-srch-p2.png'), RS(ct, 'logs/files/ar_srch.pdf')],
    related: 'TC-17 (PSM-T39404) — AC-1.3, AC-1.4; related PSM-12833', reproducibility: 'Always',
    tech: 'POST /api/v2/items/6519617/actions/download {"use_ai_generated_filename":false,"searchable_pdf":true} → 200 (no error uuid), 2026-12-16 ~13:33 UTC. Same root cause as D81 — may be merged with it.' },
  { id: 83, severity: 'Medium', priority: 'Medium', title: '[Mailbox][Download PDF] "Searchable PDF (OCR)" is offered for a mail item with no extracted text',
    description: 'AC-2.2: the searchable option must be hidden when the mail item has no extracted text. An item whose content OCR finished with no text (blank pages) still reports has_searchable_pdf = true; the dialog offers "Searchable PDF (OCR)" and its download is an image-only file with no text layer.',
    steps: [...login, openDlg('876682'), 'Look at the "1 PDF version" section.', 'Select "Searchable PDF (OCR)" and click "Download PDF"; try Ctrl+F in the file.'],
    expected: 'No "1 PDF version" choice (only the original download), because the item has no extracted text.',
    actual: '"Searchable PDF (OCR)" is offered (and was preselected); the downloaded file has 2 pages and no text at all (118,795 B vs 551 B original).',
    evidence: [RS(av, 'screenshots/tc26-dialog-NF.png'), RS(av, 'logs/files/nf_s.pdf')],
    related: 'TC-26 (PSM-T39413) — AC-2.2, AC-2.5', reproducibility: 'Always',
    tech: 'GET /api/v2/items/6519620/actions/download-file-name?use_ai_generated_filename=0 → 200 {"has_searchable_pdf":true}; DB item_content_ocr id 45 processing_status_id 2 with 0 item_content_ocr_page rows. No error uuid (200), 2026-12-16 ~13:18 UTC.' },
  { id: 84, severity: 'Low', priority: 'Medium', title: '[Mailbox][Download PDF] Dialog option labels follow Figma, not the story labels confirmed by the PO',
    description: 'PO answer (Jira comment 63007, 2026-12-15): keep the story labels "Download searchable PDF" and "Download original". The deployed dialog shows Figma\'s "Searchable PDF (OCR)" / "Original PDF (not scanned)" ("(not scanned)" is misleading — the original IS the scanned file), and the cover options read "Include mail item image" / "Scanned contents only".',
    steps: [...login, openDlg('876637'), 'Read the option labels under "1 PDF version" and "2 Cover image".'],
    expected: '"Download searchable PDF" / "Download original" (and the cover texts per Figma: "Include mail item cover image" / "Don\'t include mail item cover image").',
    actual: '"Searchable PDF (OCR)" / "Original PDF (not scanned)"; "Include mail item image" / "Scanned contents only".',
    evidence: [RS(ui, 'screenshots/tc01-dialog-s1.png')],
    related: 'TC-01 (PSM-T39388), TC-05 — AC-G07', reproducibility: 'Always', tech: 'UI text only, no failing request.' },
  { id: 85, severity: 'Low', priority: 'Low', title: '[Mailbox][Download PDF] Cover image section is hidden instead of disabled when "Searchable PDF (OCR)" is selected',
    description: 'Figma (node 12864-117373, dialog frame 12864:117261) keeps "2 Cover image" visible but greyed out (≈40 % opacity) with "Don\'t include" selected while Searchable is chosen, so the customer sees that the cover is not included. The app removes the whole section (and its step badge "2").',
    steps: [...login, openDlg('876637'), 'Select "Original PDF (not scanned)" and then "Include mail item image".', 'Select "Searchable PDF (OCR)".'],
    expected: '"2 Cover image" stays visible, disabled and greyed, with "Don\'t include mail item cover image" selected.',
    actual: 'The "2 Cover image" section disappears completely.',
    evidence: [RS(ui, 'screenshots/tc04-searchable-after-include.png'), RS(ui, 'screenshots/tc02-ui-check-baseline-117261.png')],
    related: 'TC-02 (PSM-T39389), TC-04 (PSM-T39391) — AC-G02, AC-G08', reproducibility: 'Always', tech: 'UI only; the section is rendered with *ngIf when isSearchableSelected is false.' },
].map((d) => ({ ...d, story: 'PSM-12679', status: 'Draft — not filed', env: ENV, shot: path.relative(path.join(STORY, '04_Execution', runName), path.join(STORY, d.evidence[0])).replace(/\\/g, '/') }));

const questions = [
  ['Q1 — No version preselected at first (TC-03)', 'The app preselects Original with Download enabled for a user with no saved choice; the story note says nothing is selected at first. Asked in Jira 63015 (button disabled?).'],
  ['Q2 — Download from Trash (TC-40)', 'Trash offers no Download / Digital & Scan Settings at all. Is Trash expected to offer the dialog, or drop it from TC-40?'],
  ['Q3 — Bulk download (TC-36)', 'The Mailbox has no bulk download (single item only); Manager has an account-level images zip. Retarget or remove TC-36 / AC-4.7?'],
  ['Q4 — Per-PDF content rescan (TC-35)', 'Rescan always replaces all content; replacing one PDF of several does not exist. Remove TC-35 / AC-4.6?'],
  ['Q5 — Deleted digital copy still downloadable (TC-58)', 'After Discard with "Delete Scanned Content(s)" completed, both versions still download (200); an item deleted on 15-Dec too. It affects the original as well — compare on prestage before treating it as a PSM-12679 bug?'],
  ['Q6 — Include AI Summary (Figma)', 'Figma\'s dialog has "Include AI Summary"; the app does not. Asked in Jira 63015.'],
];
const notes = [
  ['Data', 'Beta DB was refreshed ~12-10: all data was rebuilt on 12-16 (21 new scans on qa.psm12661.main@, .hipaa@, .multi@ and new qa.psm12679.fresh@ / .close@). Items scanned before the deploy (15-Dec) have no searchable version. List: 02_Test-Cases/PSM-12679_test-data.md.'],
  ['Remembered choice', 'Stored on the server per user (GET /users/actions/settings-general → download_searchable_pdf, include_cover_image_in_pdf) and saved by the download POST itself; answers the open developer question.'],
  ['Developer Dashboard', '"Toggle Content OCR" → "Content OCR — New scans & rescans" OFF 14:25:44 UTC, back ON 14:30:13 UTC (verified), approved by the user for this run.'],
  ['Not run', 'TC-37..39 historical (out of scope, user); TC-43 mobile app (skipped, user).'],
  ['Leftovers on beta', 'Manager user qa.psm12679.support (Support role, cannot log in); inactive access user qa.psm12679.sub@ on account 663525; account qa.psm12679.close@ (670075) closed; TR 876688 discard pending; DD 876689 discarded with delete.'],
  ['Known bugs referenced', 'PSM-12832 (100-page limit not applied on the first Open & Scan, TC-31), PSM-12833 (Arabic OCR garbled).'],
  ['Suggested filename', 'The AI suggested filename fails for every QA item ("We couldn\'t generate the suggested filename…"), so TC-15 is blocked.'],
];

const W = (rel, s) => { const f = path.join(runDir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const story = {
  key: 'PSM-12679', title: SUMMARY, pageTitle: 'PSM-12679 execution report',
  lede: 'Beta execution of the PSM-12679 cases (Zephyr cycle PSM-R14): 5 parallel qa-executors (dialog UI, file content, availability/rescan, roles, authorization/API) and a second wave for the remembered choice and the OCR switch.',
  verdictNotes: [
    'The core flow works: new scans get a searchable version within seconds, the dialog offers it only when one exists, mixed and multi-PDF items download as one file, a Rescan replaces the searchable content, the choice is remembered per user on the server, other accounts\' items are refused (403) and Manager / emails stay original.',
    'Not ready: the searchable file does not keep the original appearance (D81, D82 — High), it is saved without the "_searchable" suffix (D80), an item without extracted text still offers it (D83), and the dialog labels / cover state differ from the PO decision and Figma (D84, D85).',
    'Six questions remain for the PO / tester (initial selection, Trash, bulk download, per-PDF rescan, deleted copies, AI Summary).',
  ],
  acsTitle: 'Acceptance criteria',
  acs: [['bad', 'AC-1 · original and searchable downloads', 'Content correct (TC-08, 11–13, 16, 18 Pass) but appearance not kept (D81/D82) and no _searchable name (D80); labels D84'],
    ['bad', 'AC-2 · availability / Dashboard switch', 'Switch Off keeps existing searchable, new scans Off get none (TC-28/29 Pass); no-text item still offers it (D83)'],
    ['warn', 'AC-3 · large items', '100-page item OCR\'d → known PSM-12832 (TC-31)'],
    ['ok', 'AC-4 · multiple PDFs and Rescan', 'TC-25, 32, 33, 34, 57 Pass; per-PDF rescan and bulk download do not exist (Q3, Q4)'],
    ['ok', 'AC-6 · Manager / emails stay original', 'TC-44, 45, 46 Pass (TC wording to update)'],
    ['warn', 'AC-7 · security', 'TC-53–56, 61–63 Pass; HIPAA admin/operator Pass, non-admin blocked (no login); deleted copy still downloadable (Q5)'],
    ['ok', 'Remembered choice (AC-1.8, G05)', 'TC-19, 20, 22, 23, 24, 60 Pass; server-side per user'],
    ['warn', 'Dialog design (N1, N2, G02, G08)', 'Cover hidden not disabled (D85); Original preselected at first (Q1)']],
  bugLede: 'Six defects drafted (D80–D85, none filed): two High on the searchable file content, one on the file name, three on availability and dialog design.',
  questions: questions.map(([k, v]) => [k, v]), warningLabel: 'Question',
  areaRules: [['API', 'API'], ['Authorization|Authentication', 'Authentication / Authorization'], ['Responsiveness|Mobile', 'Responsive / Mobile'], ['UI|Figma', 'UI / Figma'], ['Functional', 'Functional']],
  areaOrder: ['UI / Figma', 'Functional', 'Authentication / Authorization', 'API', 'Responsive / Mobile'],
};
const runSummary = { schemaVersion: 2, title: `PSM-12679 – ${SUMMARY}`, date: '2026-12-16',
  run: { environment: 'beta', mode: 'parallel (5 qa-executors) + wave 2 (1 qa-executor)', loginMode: 'fresh', targetUrl: 'https://appbeta.postscanmail.com/login', startedAt: '2026-12-16T13:13:07Z', endedAt: '2026-12-16T14:31:00Z', history: [{ dir: runName }], story },
  summary, testCases, defects, questions: questions.map(([title, detail]) => ({ title, detail })), notes };
W('run-summary.json', JSON.stringify(runSummary, null, 1));

const bugMd = (d) => `## D${d.id} – ${d.title}

| Field | Value |
|---|---|
| Story | PSM-12679 (dev: mostafa ahmed — Development PSM-12681) |
| Jira | ${d.status} |

**Title:** ${d.title}

**Description:** ${d.description}

**Steps To Reproduce:**
${d.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

**Expected Results:** ${d.expected}

**Actual Results:** ${d.actual}

**Attachments:** ${d.evidence.map((e) => `\`${e}\``).join(', ')}

**Environments:** ${d.env}

**Reproducibility:** ${d.reproducibility} · **Severity:** ${d.severity} · **Priority:** ${d.priority}

**Related Test Case(s) / Requirement(s):** ${d.related}

**Technical Details:** ${d.tech}

**Suggested Assignee / Caused By:** ${DEV}
`;
const list = `# PSM-12679 – bug list (updated ${runName})

| ID | Title | Severity | Jira | Status |
|---|---|---|---|---|
${defects.map((d) => `| D${d.id} | ${d.title} | ${d.severity} | — | ${d.status} |`).join('\n')}

${defects.map(bugMd).join('\n')}
## Questions for the PO / tester (not bugs)
${questions.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}

## Notes
${notes.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}
`;
W('bugs/bug-list.md', list);
defects.forEach((d) => W(`bugs/reports/D${d.id}.md`, bugMd(d)));
fs.mkdirSync(path.join(STORY, '05_Bugs'), { recursive: true });
fs.writeFileSync(path.join(STORY, '05_Bugs', 'bug-list.md'), list.replace(/`04_Execution\//g, '`../04_Execution/'));

const LBL = { passed: 'Pass', failed: 'Fail', blocked: 'Blocked', warning: 'Question' };
const row = (c) => `| ${c.id} | ${c.key} | ${LBL[c.status]} | ${c.steps[0].note.replace(/\|/g, '/')} |`;
W('report.md', `# PSM-12679 execution – ${runName}

- **Story:** [PSM-12679](https://softxpert.atlassian.net/browse/PSM-12679) ${SUMMARY} (In Progress; dev mostafa ahmed, PSM-12681 Done 15-Dec)
- **Environment:** beta — Mailbox https://appbeta.postscanmail.com (main.0d8c6f3e3f966271.js), API https://ml-api-beta.maillabs.com/api/v2
- **Mode:** parallel, 5 qa-executor sessions (dialog-ui, content, availability, roles, authz-api) + wave 2 (remembered) · login mode fresh · specs test/psm-12679/
- **Zephyr:** cycle PSM-R14 · **Online report:** ${ARTIFACT || '(not published yet)'}
- **Result:** ${summary.passed} Pass · ${summary.failed} Fail · ${summary.warning} Question · ${summary.blocked} Blocked / not run (of ${summary.total}) · 6 defects drafted (D80–D85)

| TC | Zephyr | Result | Evidence / note |
|---|---|---|---|
${testCases.map(row).join('\n')}

## Questions
${questions.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}

## Notes
${notes.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}

Run record: [run-summary.json](run-summary.json) · Bugs: [bugs/bug-list.md](bugs/bug-list.md)
`);

const bugOf = { 'TC-01': 'D84', 'TC-02': 'D85', 'TC-04': 'D85', 'TC-08': 'D80', 'TC-10': 'D81', 'TC-14': 'D80', 'TC-17': 'D82', 'TC-26': 'D83', 'TC-31': 'PSM-12832', 'TC-42': 'D80' };
const zr = testCases.filter((c) => c.status !== Q).map((c) => ({ key: c.key, status: c.status === P ? 'Pass' : c.status === F ? 'Fail' : 'Blocked',
  comment: (bugOf[c.id] ? `${bugOf[c.id]} (draft). ` : '') + c.steps[0].note.slice(0, 900) }));
W('zephyr-results.json', JSON.stringify(zr, null, 1));
console.log(JSON.stringify(summary), 'zephyr results', zr.length);
