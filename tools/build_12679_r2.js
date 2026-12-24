// PSM-12679 re-run 2026-12-22 → run-summary.json, report.md, bugs/bug-list.md + bugs/reports/D*.md in the run folder,
// the story master list 05_Bugs/bug-list.md, and zephyr-results.json (for tools/zephyr.js results).
// node tools/build_12679_r2.js "<run dir>"   (ARTIFACT_URL env = online report link)
const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..');
const SUMMARY = 'Download Scanned Mail PDFs with Searchable Text';
const STORY = path.join(ROOT, 'releases', 'R95', 'R95 S1', `PSM-12679 - ${SUMMARY}`);
const runDir = path.resolve(process.argv[2]); const runName = path.basename(runDir);
const PREV = 'execu_2026-12-16_15-13-07';
const ARTIFACT = process.env.ARTIFACT_URL || '';
const cases = JSON.parse(fs.readFileSync(path.join(STORY, '02_Test-Cases', 'PSM-12679_cases.json'), 'utf8'));
const rtm = JSON.parse(fs.readFileSync(path.join(STORY, '03_RTM', 'PSM-12679_rtm.json'), 'utf8'));
const keyOf = Object.fromEntries(rtm.test_cases.map((t) => [t.id, t.key]));
const P = 'passed', F = 'failed', B = 'blocked', Q = 'warning', N = 'na';
const SS = (sess, f) => `browser-sessions/${sess}/screenshots/${f}`;
const LF = (sess, f) => `browser-sessions/${sess}/logs/files/${f}`;
const ui = 'dialog-ui-133425-75b0', ct = 'content-133425-75b0', av = 'availability-rescan-133425-75b0', ro = 'roles-regression-133425-75b0',
  az = 'authz-api-133425-75b0', rm = 'remembered-switch-133425-75b0', lo = 'leftovers-134530-75b0', su = 'subuser-162951-75b0';
const T = '2026-12-22T';
// [status, start, end (UTC hh:mm), note, [shot, caption]]
const R = {
  'TC-01': [P, '12:46', '12:49', 'Order OK ("1 PDF version" above "2 Cover image", Use Suggested Filename, preview, Download PDF / Cancel; Cancel sends nothing). Labels "Searchable PDF (OCR)" / "Original PDF (not scanned)" and "Include mail item image" / "Scanned contents only" — built design accepted by the user 22-Dec (D84 closed).', [SS(ui, 'tc01-dialog-searchable.png'), 'Dialog labels']],
  'TC-02': [P, '13:55', '14:00', 'Figma API returned 429, so no automated comparison; the user accepted the built dialog design on 22-Dec (D84/D85 closed) → Pass by decision.', [SS(ui, 'tc02-dialog-original.png'), 'Live dialog (Original)']],
  'TC-03': [P, '14:20', '14:22', 'qa.psm12679.fresh2@ (never used the dialog): "Original PDF (not scanned)" preselected and Download PDF enabled; download saved Envelope-876757.pdf. Original preselected accepted by the user 22-Dec.', [SS(rm, 'tc03-dialog-first-open.png'), 'First open – Original preselected']],
  'TC-04': [P, '12:50', '12:51', 'Original + Include → Searchable: the "2 Cover image" section is hidden (not greyed) — built design accepted by the user 22-Dec (D85 closed).', [SS(ui, 'tc04-searchable-cover-state.png'), 'Cover section hidden']],
  'TC-05': [P, '12:51', '12:52', 'With Original the two cover options are enabled and mutually exclusive; Cancel downloads nothing.', [SS(ui, 'tc05-include-selected.png'), 'Cover options with Original']],
  'TC-06': [P, '12:52', '12:52', 'Original + Include → Searchable → Original: cover section returns with Include selected.', [SS(ui, 'tc06-back-to-original.png'), 'Last cover choice restored']],
  'TC-07': [P, '12:52', '12:54', 'NX 876504 (has_searchable_pdf false): no version section; download body without searchable_pdf → Envelope-876504.pdf, 3 pages, no text layer.', [SS(ui, 'tc07-nx-dialog.png'), 'Item without searchable version']],
  'TC-08': [P, '11:35', '11:37', 'S1 searchable: 3 pages, text layer, ORCHIDVALE only on p2, saved as Envelope-876637-searchable.pdf (hyphen suffix accepted by the user 12-22 → D80 closed). Page redraw tracked in D81 (TC-10).', [SS(ct, 'tc08-searchable-selected.png'), 'Searchable selected']],
  'TC-09': [P, '11:37', '11:38', 'Text layer verified by extraction (PyMuPDF: ORCHIDVALE on p2, text in reading order). Viewer Ctrl+F/copy not done by hand (headless, no Acrobat) — same as 12-16.', []],
  'TC-10': [F, '11:38', '11:40', 'PH 8 p: page count/sizes match, but every searchable page is redrawn: visible FoxitSansOTF text (131 Tj, no invisible render mode) over an image with the text erased; ~21,000 px differ per page at 100 dpi. JPG item page also rescaled 955×1236 → 600×845. D81 (same as 12-16).', [LF(ct, 'phcmp_srch_p5.png'), 'Searchable page 5 redrawn']],
  'TC-11': [P, '11:40', '11:40', 'Original + Include → 4 pages (cover first); next searchable download → 3 pages, no cover.', [SS(ct, 'tc11-searchable-after-cover.png'), 'Searchable after a cover download']],
  'TC-12': [P, '11:40', '11:41', 'Original: 3 pages, no text; SHA256 de3a6bc3…7547 identical for UI, 2 API downloads and the uploaded S1_orchidvale_3p.pdf.', [SS(ct, 'tc12-original-no-cover.png'), 'Original without cover']],
  'TC-13': [P, '11:41', '11:41', 'Original + cover: 4 pages, p1 = envelope image 595×842, no text, Envelope-876637.pdf.', [SS(ct, 'tc11-original-include.png'), 'Original with cover']],
  'TC-14': [P, '11:36', '11:37', 'Original preview/saved name Envelope-876637.pdf; Searchable preview, saved name and API Content-Disposition Envelope-876637-searchable.pdf (hyphen accepted, D80 closed).', []],
  'TC-15': [B, '11:41', '11:42', '"Use Suggested Filename" cannot be turned on for QA items: download-file-name?use_ai_generated_filename=1 → is_ai_generated_file_name_failed true. The tester runs this case manually (user 22-Dec).', [SS(ct, 'tc15-suggested-filename.png'), 'Suggested filename unavailable']],
  'TC-16': [P, '11:42', '11:42', 'GET /items/6519566 byte-identical before/after extra searchable + original downloads.', []],
  'TC-17': [F, '11:42', '11:43', 'AR searchable: the Arabic line on p2 is erased from the page image and drawn as visible garbage "jjphll <\'tyll jUlkl tVhoA"; search for "اختبار" finds 0. D82 (same as 12-16; OCR garbling itself = known PSM-12833).', [LF(ct, 'arcmp_srch_p2.png'), 'Arabic replaced by garbage']],
  'TC-18': [P, '11:43', '11:43', 'IMG (JPG): searchable offered; 1 page, GREENLANTERN in the text layer, looks like the JPG (page rescaled — see D81).', [SS(ct, 'tc-img-dialog.png'), 'JPG item dialog']],
  'TC-19': [P, '14:22', '14:25', 'settings-general 0→1 after S1 searchable; PH preselects Searchable; 1→0 after PH original; after relogin S1 preselects Original.', [SS(rm, 'tc19-ph-dialog-preselect.png'), 'Searchable preselected']],
  'TC-20': [P, '14:25', '14:26', 'Remembered Original: pick Searchable, Cancel → no POST, settings stay 0, reopen preselects Original.', [SS(rm, 'tc20-reopen-still-original.png'), 'Cancel keeps Original']],
  'TC-21': [P, '16:50', '16:54', 'Existing account tj@ (no. 22850) + regular sub-user mollylgreene@ (found in the DB). KP3 876760 (tj) / MR3 876761 (molly) prepared + scanned. tj chose Searchable, molly Original; after logout/login tj → Searchable preselected (download_searchable_pdf 1), molly → Original (0). First attempt 16:42 was cut by a beta nginx 500 outage (~16:46–16:50) — per-user result was the same before it.', [SS(su, 'tc21-a2-5-tj-relogin-dialog.png'), 'tj@ after re-login: Searchable preselected']],
  'TC-22': [P, '14:26', '14:28', 'Remembered Searchable: NX dialog has no version choice; only request = download POST without searchable_pdf; settings stay 0/1 and S1 still preselects Searchable. (The 12:52Z flip seen by spec 01 did not reproduce.)', [SS(rm, 'tc22-s1-still-searchable.png'), 'Saved choice kept']],
  'TC-23': [P, '14:28', '14:29', 'Second isolated browser, same user: S1 preselects Searchable → stored on the server.', [SS(rm, 'tc23-second-browser-s1-dialog.png'), 'Other browser']],
  'TC-24': [P, '14:29', '14:30', 'Same browser storage, user B qa.psm12661.multi@: AN preselection = multi\'s own settings value (1). Weaker than 12-16 (both users had 1).', [SS(rm, 'tc24-multi-AN-dialog.png'), 'User B dialog']],
  'TC-25': [P, '12:46', '12:47', 'MX (4 p COPPERFIELD + blank 2 p): one 6-page searchable file Envelope-876681-searchable.pdf, p1–4 searchable (COPPERFIELD p3), p5–6 original.', [SS(av, 'tc25-mx-dialog-searchable.png'), 'Mixed item']],
  'TC-26': [P, '12:46', '12:47', 'NF (blank 2 p, OCR 0 text pages): has_searchable_pdf now false, dialog shows no version section; forced API searchable → 400 code 221 (uuid b54ad5e0-fe05-11f1-ab7c-4bfc81b64a4f). D83 FIXED.', [SS(av, 'tc26-nf-dialog.png'), 'No searchable for item without text']],
  'TC-27': [P, '12:47', '12:48', 'PN2 scanned 12:47:59; has_searchable_pdf false until 12:48:00, true at 12:48:03 (OCR ≈4 s) — verified by API (UI window too short).', []],
  'TC-28': [P, '14:32', '14:33', '"Content OCR — New scans & rescans" OFF 14:32:55 UTC: S1 still offers Searchable; downloaded file has the text layer (ORCHIDVALE p2).', [SS(rm, 'tc28-s1-dialog-switch-off.png'), 'Switch Off – searchable still offered']],
  'TC-29': [P, '14:33', '14:37', 'OFF2 scanned with the switch Off (14:33:40): has_searchable_pdf false after 3+ min, dialog only original (Envelope-876751.pdf). Switch back ON 14:37:22 UTC (verified).', [SS(rm, 'tc29-off2-dialog.png'), 'Scanned while Off']],
  'TC-30': [P, '12:48', '12:50', 'item_content_ocr COUNT/MAX(updated_at) for S1 and NF unchanged after downloads; no AI summary request.', []],
  'TC-31': [F, '12:50', '12:52', 'LG (100 pages) OCR\'d: searchable offered and preselected (100 p, 8 MB, text layer); original 100 p unchanged. Known PSM-12832 (not re-filed).', [SS(av, 'tc31-lg-dialog.png'), 'Large item offers searchable']],
  'TC-32': [P, '12:52', '12:53', 'M2 (3 p + 5 p): one 8-page searchable file in viewer order, SILVERMAPLE on p7, no foreign pages.', [SS(av, 'tc32-m2-dialog-initial.png'), 'Multi-PDF item']],
  'TC-33': [P, '13:47', '13:50', 'RSB content Rescan (POST /items/actions/rescan 200 13:47; complete-rescan 200 13:49:52): old OCR row removed, new 4-page row; original = new 4 pages; OCR ready in ~5 s.', [SS(lo, 'tc33-rsb-dialog-after-rescan.png'), 'After content rescan']],
  'TC-34': [P, '13:50', '13:50', 'RSB searchable after OCR: 4 pages, WILLOWBROOK p4, no OLDWILLOW.', []],
  'TC-35': [P, '13:51', '13:54', 'Rescan replaces all content (user rule 12-22): R2B rescanned with RS2_rescan_1p.pdf → searchable and original 1 page, KESTRELPOINT/MOSSRIDGE gone from both.', [SS(lo, 'tc35-operator-rescan-done.png'), 'Operator rescan done']],
  'TC-36': [Q, '12:53', '12:54', 'Per user 12-22 ("bulk" = large PDF or PDF+images in one Open & Scan): BK original = zip of the 3 uploaded files unchanged (PDFs byte-identical, no text; JPEG re-encoded), LG original 100 p unchanged. But "Searchable PDF (OCR)" is offered for both (BK → one 9-page searchable file) — question vs AC-4.7 "bulk or combined download keeps using original PDFs".', [SS(av, 'tc36-bk-dialog.png'), 'PDF+images item offers searchable']],
  'TC-37': [N, '-', '-', 'Not run — historical items out of scope for PSM-12679 (user decision 2026-12-16).', []],
  'TC-38': [N, '-', '-', 'Not run — historical items out of scope for PSM-12679 (user decision 2026-12-16).', []],
  'TC-39': [N, '-', '-', 'Not run — historical items out of scope for PSM-12679 (user decision 2026-12-16).', []],
  'TC-40': [P, '13:56', '14:02', 'Same dialog from Inbox, All Mail Items, Scan Archive, My Folders, the inline viewer and Trash: TR2 (discarded, copy kept) opened in Trash → viewer Download → searchable Envelope-876754-searchable.pdf (FROSTLINE p4). Note: the Trash row toolbar itself has no Download.', [SS(lo, 'tc40-trash-dialog-searchable.png'), 'Download from Trash']],
  'TC-41': [P, '14:02', '14:03', '1366 / 1024 / 768 px: no overlap, cut text or horizontal scroll.', [SS(lo, 'tc41-dialog-768.png'), '768 px']],
  'TC-42': [P, '14:03', '14:04', '390×844: usable, no horizontal scroll; searchable saved Envelope-876637-searchable.pdf (3 p, ORCHIDVALE p2).', [SS(lo, 'tc42-dialog-390.png'), 'Mobile view']],
  'TC-43': [B, '16:30', '16:31', 'BrowserStack session could not start: the BrowserStack keys are not in .env on this PC (hub 401 "Invalid username or password"); 0 minutes used. User asked to run it 22-Dec — re-run once the keys are added.', []],
  'TC-44': [P, '11:35', '11:37', 'Manager has no per-item download and no searchable option: Download Account Mail Items → 329201_Images.zip (292 JPEGs, no PDFs).', [SS(ro, 'tc44-manager-download.png'), 'Manager download']],
  'TC-45': [P, '12:46', '13:15', '"Scan Complete" emails of 22-Dec (876752–876756) have no attachments, only the inline cover preview — nothing searchable sent.', [SS(ro, 'recheck-tc45-scan-complete.png'), 'Scan Complete email']],
  'TC-46': [P, '11:37', '13:15', '"Email Scanned Document" of S1 (POST /items/6519566/actions/email 200): attachment Envelope-876637.pdf, 4 pages, no text layer (original).', [SS(ro, 'recheck-tc46-email.png'), 'Email attachment']],
  'TC-47': [P, '11:43', '14:15', 'Viewer and Envelope Rescan request + cancel unchanged. Add Automation has no "Automation Operation" section on beta AND prestage → existing behaviour (prestage rule), not a PSM-12679 regression.', [SS(lo, 'tc47-prestage-add-automation.png'), 'Prestage Add Automation (same)']],
  'TC-48': [P, '12:48', '12:51', 'Support (non-admin) Manager remote login on the HIPAA customer: download-file-name has_searchable_pdf false, searchable POST 403 code 15 (uuid 49ead520-fe06-11f1-b655-9b85e0484aa7); UI shows no Content tab/Download. (HIPAA Privacy had to be re-enabled by helmy.)', [SS(az, 'tc48-support-remote-hipaa-item.png'), 'Non-admin remote – HIPAA']],
  'TC-49': [P, '12:51', '12:52', 'helmy (admin) remote token on HP: has_searchable_pdf true; searchable 200 Envelope-876694-searchable.pdf; original 200.', []],
  'TC-50': [P, '14:04', '14:06', 'Operator anaheim-admin@ remote login on qa.psm12661.multi@: AN offers searchable, saved Envelope-876695-searchable.pdf (ANAHEIMOAK p2). Albuquerque half not possible on beta.', [SS(lo, 'tc50-remote-multi-dialog.png'), 'Operator remote']],
  'TC-51': [P, '12:52', '12:53', 'Support (non-admin) remote token on non-HIPAA main: has_searchable_pdf true; searchable 200, original 200 (API).', []],
  'TC-52': [P, '16:48', '16:54', 'Regular sub-user mollylgreene@: KP3 876760 (owner tj@) not listed, search "No results"; with molly\'s token download searchable 403 (uuid 85006a60-fe27-11f1-883f-033d6c080f24), original 403 (8812ee90-fe27-11f1-b617-2f762d09c8e0), download-file-name 403, GET item 403. Control MR3: searchable 200 (text), original 200.', [SS(su, 'tc52-3-search-kp.png'), 'KP3 not visible to the sub-user']],
  'TC-53': [P, '12:45', '12:46', 'POST /items/6519566/actions/download searchable → 200 with text layer; original → 200 without text; GET → 405.', []],
  'TC-54': [P, '12:45', '12:46', 'main token on other accounts\' items 6519632 / 6519633 → 403 code 15 for both versions (uuid 9e896e30-fe05-11f1-88e6-6f89e8262dd0 …); download-file-name 403 too.', []],
  'TC-55': [P, '12:46', '12:47', 'NX searchable → 400 code 221 "Content not found." (uuid a0f09420-fe05-11f1-8840-39b106d46ac3); searchable_pdf "abc"/null/2 → 422 code 19; never 500.', []],
  'TC-56': [P, '12:47', '12:47', 'searchable + cover requested → 3 pages (cover ignored); original + cover → 4 pages.', []],
  'TC-57': [P, '13:50', '13:50', 'Replaying the pre-rescan searchable request returns only the new 4-page RSB content (OLDWILLOW absent).', []],
  'TC-58': [P, '14:05', '14:12', 'DD2: Discard + "Delete Scanned Content(s)" completed → item in Trash → "Deleted Scans" (Restore / Delete Permanently), still downloadable there (allowed per user 12-22); after "Delete Permanently" both versions 404 "Item not found" (uuids 24e1cd00-fe11-11f1-b886-2bab9b023dd9, 26d93aa0-…). CL2 account closed (no data-deletion option): old token 403 (uuid 737d6370-fe11-11f1-b678-0b790a1376b8), new login 404.', [SS(lo, 'tc58-dd2-delete-permanently.png'), 'Delete Permanently']],
  'TC-59': [P, '12:50', '12:51', 'Non-admin (Support) remote token on HIPAA HP: searchable 403 and original 403 too (uuids 49ead520-fe06-11f1-b655-9b85e0484aa7, 4a073040-fe06-11f1-b6fc-8b88c3d72b34); admin searchable 200. User 12-22: a non-admin Manager must not see any content of a HIPAA mailbox (no Content tab, no download of either version) → expected.', []],
  'TC-60': [P, '14:30', '14:31', 'Separate per-user settings records (587860 main 0/1, 587862 multi 1/1); settings endpoint PUT/POST 405; main → multi item 403 (uuid 6aa434b0-fe14-11f1-87f3-8fbace579f3a). Same-account half blocked with TC-21.', []],
  'TC-61': [P, '12:47', '12:48', 'No token → 401 code 32; bad / logged-out token → 404 code 12 "Invalid token" (accepted platform behaviour).', []],
  'TC-62': [P, '14:12', '14:13', 'Logout in a second tab, then Download PDF → no file, redirected to /login (toast "An error occurred while generating the PDF…" — generic message, minor).', [SS(lo, 'tc62-after-download-click.png'), 'Redirected to login']],
  'TC-63': [P, '12:48', '12:48', 'Download is a Bearer-token POST; GET → 405 (no shareable link); no token → 401.', []],
};
const exists = (rel) => fs.existsSync(path.join(runDir, rel));
const testCases = cases.map((c) => {
  const [status, s, e, note, shot] = R[c.id];
  const t = (x) => (x === '-' ? `${T}11:34:25Z` : `${T}${x}:00Z`);
  return { id: c.id, key: keyOf[c.id], name: `${c.id} ${c.title}`, spec: c.type, status, startedAt: t(s), endedAt: t(e),
    steps: [{ note }], screenshots: shot && shot.length && exists(shot[0]) ? [{ path: shot[0], caption: shot[1] }] : [], lastUpdated: runName };
});
const count = (st) => testCases.filter((c) => c.status === st).length;
const summary = { total: testCases.length, passed: count(P), failed: count(F), blocked: count(B), warning: count(Q), naDescoped: count(N) };

const login = ['Open https://appbeta.postscanmail.com/login in Chrome.', 'Log in as qa.psm12661.main@softxpertdev.com; close the 2FA recommendation (Cancel) and the "Share Your Feedback" popup (X) if shown.'];
const openDlg = (mid) => `In Inbox tick the checkbox of the mail item with Mail ID ${mid}, then click "Digital & Scan Settings ▾" → "Download".`;
const ENV = 'Beta — Mailbox https://appbeta.postscanmail.com (main-2XHDIUES.js), API https://ml-api-beta.maillabs.com/api/v2, Edge/Chromium (Playwright), 2026-12-22';
const DEV = 'mostafa ahmed (assignee of PSM-12681 Development on the story) — to be confirmed by the tester.';
const RS = (s, f) => `04_Execution/${runName}/browser-sessions/${s}/${f}`;
const defects = [
  { id: 81, severity: 'High', priority: 'High', title: '[Mailbox][Download PDF] Searchable PDF does not keep the original appearance — scanned text is erased and redrawn as visible Foxit-font text',
    description: 'AC-1.4: the searchable PDF must preserve the original document\'s appearance, images, page order and quality (an invisible text layer over the scan). The downloaded searchable file is Foxit "editable text" output: on each page the text pixels are removed from the scan image and the recognised words are drawn as visible text in FoxitSansOTF, so lines look different from the scan and every OCR mistake becomes visible. For image (JPG) content the page is also rescaled (955×1236 → 600×845). Retested 2026-12-22 on the new build: still reproduces.',
    steps: [...login, openDlg('876678'), 'Select "Original PDF (not scanned)" and click "Download PDF" (save the file).', 'Open the dialog again for 876678, select "Searchable PDF (OCR)" and click "Download PDF".', 'Open both files side by side at 200 % zoom on page 5 and compare the text lines.'],
    expected: 'Every page of the searchable file looks exactly like the same page of the original (same image); the recognised text is an invisible layer used only for search/select/copy.',
    actual: 'Every searchable page shows re-typeset text in another font (different letter shapes, line spacing, slight misalignment); the page image has the text erased. About 21,000 pixels per page differ at 100 dpi (PH p1 and p5; S1 p2). No invisible text render mode is used (FoxitSansOTF, 131 Tj on S1 p2).',
    evidence: [RS(ct, 'logs/files/phcmp_orig_p5.png'), RS(ct, 'logs/files/phcmp_srch_p5.png'), RS(ct, 'logs/files/s1cmp_orig_p2.png'), RS(ct, 'logs/files/s1cmp_srch_p2.png'), RS(ct, 'logs/files/ui_ph_searchable.pdf'), RS(ct, 'logs/files/ui_ph_original.pdf')],
    related: 'TC-10 (PSM-T39397), TC-08, TC-18 — AC-1.4, AC-G01', reproducibility: 'Always (PH 8/8 pages, S1 3/3 pages; 12-16 and 12-22)',
    tech: 'POST https://ml-api-beta.maillabs.com/api/v2/items/6519616/actions/download {"use_ai_generated_filename":false,"searchable_pdf":true} → 200 (no error uuid; content defect), 2026-12-22 ~11:39 UTC. Searchable pages: fonts /FoxitSansOTF(-Bold), visible Tj, no "3 Tr"; one extra image object per page. Foxit should be asked for "searchable image" (invisible text) output.' },
  { id: 82, severity: 'High', priority: 'High', title: '[Mailbox][Download PDF] Arabic text is wiped from the searchable PDF page and replaced by visible garbled text',
    description: 'Consequence of D81 on Arabic content: the Arabic text is erased from the page image and the garbled OCR result is drawn in its place, so the customer\'s document content is lost in the searchable version (OCR garbling itself = known PSM-12833). Retested 2026-12-22: still reproduces.',
    steps: [...login, openDlg('876679'), 'Select "Searchable PDF (OCR)" and click "Download PDF".', 'Open the file and look at the Arabic line on page 2; compare with the "Original PDF (not scanned)" download of the same item.'],
    expected: 'Page 2 still shows the Arabic line "مستند اختبار البحث الضوئي" exactly as scanned.',
    actual: 'The Arabic line is gone from the page; the visible text reads "jjphll <\'tyll jUlkl tVhoA"; searching "اختبار" finds 0 matches.',
    evidence: [RS(ct, 'logs/files/arcmp_orig_p2.png'), RS(ct, 'logs/files/arcmp_srch_p2.png'), RS(ct, 'logs/files/ui_ar_searchable.pdf')],
    related: 'TC-17 (PSM-T39404) — AC-1.3, AC-1.4; related PSM-12833', reproducibility: 'Always (12-16 and 12-22)',
    tech: 'POST /api/v2/items/6519617/actions/download {"use_ai_generated_filename":false,"searchable_pdf":true} → 200 (no error uuid), 2026-12-22 ~11:42 UTC. Same root cause as D81 — may be merged with it.' },
].map((d) => ({ ...d, story: 'PSM-12679', status: 'Draft — not filed', env: ENV }));
const closed = [
  ['D80', 'Searchable file without the "_searchable" suffix', 'Closed 2026-12-22: the build now saves "Envelope-<Mail ID>-searchable.pdf" (hyphen); the user accepted the hyphen.'],
  ['D84', 'Dialog option labels follow Figma, not the story labels', 'Closed 2026-12-22: the user accepted the built dialog design (labels as built).'],
  ['D85', 'Cover image section hidden instead of disabled when Searchable is selected', 'Closed 2026-12-22: the user accepted the built dialog design.'],
  ['D83', '"Searchable PDF (OCR)" offered for an item with no extracted text', 'Fixed 2026-12-22: NF now has has_searchable_pdf false and shows no version choice (TC-26 Pass).'],
];
const questions = [
  ['Q1 — Searchable offered for "bulk" items (TC-36)', 'For a 100-page PDF (LG, Mail ID 876690) and for PDF + images uploaded in one Open & Scan (BK, Mail ID 876756), both on qa.psm12661.main@, the original download is unchanged (correct), but "Searchable PDF (OCR)" is also offered and builds one combined searchable file. AC-4.7 says bulk/combined downloads keep using originals — the tester is checking these items.'],
];
const notes = [
  ['Re-run', `Re-run of ${PREV} on the redeployed build (main-2XHDIUES.js). Fresh items for the consumed ones (PN2, OFF2, RSB, R2B, TR2, DD2, BK) and new accounts qa.psm12679.fresh2@ / .close2@ — 02_Test-Cases/PSM-12679_test-data.md "Re-run data 2026-12-22".`],
  ['User decisions 22-Dec', 'Hyphen "-searchable" accepted (D80 closed); Trash download expected for scanned items (works through the viewer); "bulk" = large PDF or PDF+images in one Open & Scan; rescan replaces all content; content is gone only after "Delete Permanently" (Deleted Scans may still download); TC-21/52 run on the existing account tj@ + sub-user mollylgreene@ (qa.psm12679.sub@ cannot log in); dialog design as built accepted (D84/D85 closed, TC-02 Pass), Original preselected accepted (TC-03); TC-15 run by the tester; TC-43 requested on BrowserStack; HIPAA non-admin Manager must not see any content (no Content tab, no original or searchable download).'],
  ['Rate-limit block', 'ml-api-beta answered 429 at 12:54 UTC and then timed out for this IP until ~13:45 UTC (user changed the IP). Blocked cases were re-run afterwards with one executor, ≥3 s between calls — no further 429.'],
  ['Developer Dashboard', '"Content OCR — New scans & rescans" OFF 14:32:55 UTC, back ON 14:37:22 UTC (verified), approved by the user for this run.'],
  ['HIPAA setting', 'qa.psm12661.hipaa@ had lost "HIPAA Privacy Required" since 12-16; re-enabled by helmy for TC-48/59 and left on.'],
  ['Not run', 'TC-37..39 historical (out of scope, user).'],
  ['Accounts fixed 22-Dec', 'tj@ and mollylgreene@ had emails stored without a domain (login 404); emails set back to @softxpertdev.com and passwords reset to the default in Manager (customer 377). support@ still has no domain. Beta Mailbox web app returned nginx 500 ~16:46–16:50 UTC (outage, not filed).'],
  ['Known bugs referenced', 'PSM-12832 (100-page limit not applied, TC-31), PSM-12833 (Arabic OCR garbled).'],
  ['Observations (not filed)', 'Opening the dialog always calls download-file-name?use_ai_generated_filename=1 and shows "We couldn\'t generate the suggested filename…" for QA items; logout-then-download shows a generic "An error occurred while generating the PDF" toast; Trash row toolbar has no Download (viewer has); reset / invite emails on beta link to reset-password-stage / -alpha hosts and land in Junk.'],
  ['State left on beta', 'RSB 4 p / R2B 1 p (rescanned); TR2 discard pending (copy kept); DD2 deleted permanently; qa.psm12679.close2@ closed; main remembered choice = Searchable; KP3 876760 / 6555555 (tj@) and MR3 876761 / 6555556 (mollylgreene@) scanned — tj@ remembered Searchable, molly Original.'],
];

const W = (rel, s) => { const f = path.join(runDir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const story = {
  key: 'PSM-12679', title: SUMMARY, pageTitle: 'PSM-12679 execution report',
  lede: `Beta re-run 22-Dec of the PSM-12679 cases (Zephyr cycle PSM-R14) on the redeployed build: parallel qa-executors, then — after a beta rate-limit block — the leftovers and the remembered-choice / OCR-switch spec one at a time. Previous run: ${PREV}.`,
  verdictNotes: [
    'Fixed since 16-Dec: an item without extracted text no longer offers the searchable download (D83); the searchable file now has a "-searchable" suffix (D80 closed, hyphen accepted).',
    'Works: availability rules, mixed and multi-PDF items as one file, rescan replaces the searchable content, the OCR switch, server-side remembered choice incl. the fallback, Trash download, HIPAA (non-admin denied, admin allowed), authorization and API checks.',
    'Not ready: the searchable file still does not keep the original appearance (D81, D82 — High). The dialog design as built is accepted (D84, D85 closed).',
    'One open question: searchable offered for large / mixed uploads vs AC-4.7 (Q1, tester checking).',
  ],
  acsTitle: 'Acceptance criteria',
  acs: [['bad', 'AC-1 · original and searchable downloads', 'Content and naming correct (TC-08, 11–14, 16, 18 Pass) but appearance not kept (D81 / D82)'],
    ['ok', 'AC-2 · availability / Dashboard switch', 'TC-07, 25–30 Pass; D83 fixed; switch Off keeps existing searchable, new scans get none'],
    ['warn', 'AC-3 · large items', '100-page item OCR\'d → known PSM-12832 (TC-31)'],
    ['warn', 'AC-4 · multiple PDFs, Rescan, bulk', 'TC-25, 32–35, 57 Pass; searchable offered for large / PDF+images items (Q1)'],
    ['ok', 'AC-6 · Manager / emails stay original', 'TC-44, 45, 46 Pass'],
    ['warn', 'AC-7 · security', 'TC-48–51, 53–58, 61–63 Pass; HIPAA non-admin Manager sees no content at all (as required); sub-user denied (TC-52)'],
    ['ok', 'Remembered choice (AC-1.8, G05)', 'TC-19, 20, 22, 23, 24, 60 Pass; server-side per user'],
    ['ok', 'Dialog design (N1, N2, G02, G08)', 'Built design accepted by the user (D84, D85 closed; TC-01–04 Pass)']],
  bugLede: 'Two open defects (D81, D82 — High), retests of the 16-Dec drafts, not filed. D80, D84, D85 closed; D83 fixed.',
  questions: questions.map(([k, v]) => [k, v]), warningLabel: 'Question',
  areaRules: [['API', 'API'], ['Authorization|Authentication', 'Authentication / Authorization'], ['Responsiveness|Mobile', 'Responsive / Mobile'], ['UI|Figma', 'UI / Figma'], ['Functional', 'Functional']],
  areaOrder: ['UI / Figma', 'Functional', 'Authentication / Authorization', 'API', 'Responsive / Mobile'],
};
const runSummary = { schemaVersion: 2, title: `PSM-12679 – ${SUMMARY}`, date: '2026-12-22',
  run: { environment: 'beta', mode: 'parallel (5 qa-executors) + after the rate-limit block 2 sequential qa-executors', loginMode: 'fresh', targetUrl: 'https://appbeta.postscanmail.com/login', startedAt: '2026-12-22T11:34:25Z', endedAt: '2026-12-22T14:40:00Z',
    history: [{ dir: PREV }, { dir: runName }], story },
  summary, testCases, defects, closedDefects: closed.map(([id, title, detail]) => ({ id, title, detail })), questions: questions.map(([title, detail]) => ({ title, detail })), notes };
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
${defects.map((d) => `| D${d.id} | ${d.title} | ${d.severity} | — | ${d.status} (still reproduces 22-Dec) |`).join('\n')}
${closed.map(([id, t, s]) => `| ${id} | ${t} | — | — | ${s} |`).join('\n')}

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

const LBL = { passed: 'Pass', failed: 'Fail', blocked: 'Blocked', warning: 'Question', na: 'Not run (user)' };
const row = (c) => `| ${c.id} | ${c.key} | ${LBL[c.status]} | ${c.steps[0].note.replace(/\|/g, '/')} |`;
W('report.md', `# PSM-12679 execution – ${runName} (re-run)

- **Story:** [PSM-12679](https://softxpert.atlassian.net/browse/PSM-12679) ${SUMMARY} (Ready for Testing; dev mostafa ahmed, PSM-12681)
- **Environment:** beta — Mailbox https://appbeta.postscanmail.com (main-2XHDIUES.js), API https://ml-api-beta.maillabs.com/api/v2
- **Mode:** parallel qa-executors (dialog-ui, content, availability-rescan, roles-regression, authz-api) → beta rate-limit block 12:54–13:45 UTC → leftovers + remembered-switch run one at a time · login mode fresh · specs test/psm-12679/
- **Previous run:** ${PREV} · **Zephyr:** cycle PSM-R14 · **Online report:** ${ARTIFACT || '(not published yet)'}
- **Result:** ${summary.passed} Pass · ${summary.failed} Fail · ${summary.warning} Question · ${summary.blocked} Blocked · ${summary.naDescoped} Not run by the user (of ${summary.total}) · open defects D81, D82 (retests); D80, D84, D85 closed, D83 fixed

| TC | Zephyr | Result | Evidence / note |
|---|---|---|---|
${testCases.map(row).join('\n')}

## Questions
${questions.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}

## Notes
${notes.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}

Run record: [run-summary.json](run-summary.json) · Bugs: [bugs/bug-list.md](bugs/bug-list.md)
`);

const bugOf = { 'TC-10': 'D81', 'TC-17': 'D82', 'TC-31': 'PSM-12832' };
const zr = testCases.filter((c) => c.status === P || c.status === F || c.status === B).map((c) => ({ key: c.key, status: c.status === P ? 'Pass' : c.status === F ? 'Fail' : 'Blocked',
  comment: `Re-run 2026-12-22. ${bugOf[c.id] ? `${bugOf[c.id]} (draft). ` : ''}${c.steps[0].note}`.slice(0, 950) }));
W('zephyr-results.json', JSON.stringify(zr, null, 1));
console.log(JSON.stringify(summary), 'zephyr results', zr.length);
