// PSM-12670 Make Previously Scanned Mail Content Searchable — Phase 2 test cases (source for CSV + RTM).
// Usage: node tools/build_12670_cases.js  → writes <story>/02_Test-Cases/PSM-12670_cases.json
const fs = require('fs');
const path = require('path');

const STORY = path.join(__dirname, '..', 'releases', 'R95', 'R95 S1', 'PSM-12670 - Make Previously Scanned Mail Content Searchable', '02_Test-Cases');
const MB = 'https://appbeta.postscanmail.com/mail/inbox';
const OP = 'https://operatorbeta.postscanmail.com/';
const MG = 'https://managerbeta.postscanmail.com/';
const DD = 'https://ml-api-beta.maillabs.com/developer-dashboard';
const API = 'https://ml-api-beta.maillabs.com';
const MAIN = 'qa.psm12670.main@softxpertdev.com';
const COMP = 'Historical OCR';

// A "historical" item = Open & Scan completed while "New scans & rescans" was Off (AC-G03), or completed before the OCR release.
const BASE = 'Beta with PSM-12643, PSM-12652, PSM-12670 and PSM-12901 deployed; Developer Dashboard switches "New scans & rescans" and "Historical items" = On unless stated. Historical test items are prepared per 02_Test-Cases/PSM-12670_test-data.md (Open & Scan completed while "New scans & rescans" was Off, so they are not OCR-processed yet). Every switch change or prompt run on beta needs the user\'s OK for that run.';

const C = [];
const tc = (type, title, covers, priority, labels, pre, steps) => {
  C.push({ id: `TC-${String(C.length + 1).padStart(2, '0')}`, covers, type, title, preconditions: `${BASE} ${pre}`.trim(), priority, status: 'Draft', component: COMP, labels, steps });
};

const mbLogin = (email = MAIN) => [
  { action: 'Open the Mailbox web app', data: `URL: ${MB}`, expected: 'The Mailbox login page is displayed with Email and Password fields and the Log In button' },
  { action: 'Log in as the customer', data: `email: ${email}, password: 12345678`, expected: 'Login succeeds and the Inbox is displayed; close the 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups if shown' },
];
const opLogin = () => [
  { action: 'Open the Operator web app', data: `URL: ${OP}`, expected: 'The Operator login page is displayed' },
  { action: 'Log in as the operator', data: 'username: anaheim-admin@softxpertdev.com, password: 12345678', expected: 'Login succeeds and the Operator dashboard of store Anaheim is displayed' },
];
const mgLogin = () => [
  { action: 'Open the Manager web app', data: `URL: ${MG}`, expected: 'The Manager login page is displayed' },
  { action: 'Log in as Super Admin', data: 'username: helmy, password: 1234', expected: 'Login succeeds and the Manager dashboard is displayed' },
];
const ddLogin = () => [
  { action: 'Open the Developer Dashboard', data: `URL: ${DD}`, expected: 'The Developer Dashboard login page is displayed' },
  { action: 'Log in to the Developer Dashboard', data: 'username: admin, password: 1234', expected: 'Login succeeds; the OCR section (switches, prompts, counters, log) is available in the menu' },
];
const ocrPage = () => ({ action: 'Open the OCR section of the Developer Dashboard', data: 'N/A', expected: 'The switches "New scans & rescans" and "Historical items", the two historical prompts ("One customer account" / "All eligible historical content"), the counters and the OCR log are displayed' });
const runAcct = (acct, count = 'the number of eligible, not yet indexed PDFs of the account') => [
  { action: 'Open the historical prompt "One customer account" and enter the account number', data: `account number: ${acct}`, expected: `A confirmation shows ${count} and Confirm / Cancel buttons` },
  { action: 'Click Confirm', data: 'N/A', expected: 'The run starts; a success message is shown and the OCR log gets Historical-lane entries for the account' },
];
const waitLog = (what, exp) => ({ action: `Wait for processing, then filter the OCR log by ${what}`, data: what, expected: exp });
const search = (word, exp, filter = 'Mail Content') => ({ action: 'In the Inbox search box select the filter and match type, type the search text and press Enter', data: `filter: ${filter}, match type: Exact Match, search: ${word}`, expected: exp });
const view = (where = 'Inbox') => ({ action: `Go to ${where}`, data: 'N/A', expected: `${where} list is displayed` });

// ---------------- Functional — start and prompts ----------------
tc('Functional', '[Dashboard][Functional] check that the system should start the historical migration automatically once after the release deployment',
  ['AC-2.1', 'AC-G02'], 'High', 'Functional, Positive',
  'Run on the first environment where the OCR release is deployed (deployment time noted in UTC). Item H-AUTO (account main) was scanned before the deployment and has no OCR result.', [
    ...ddLogin(), ocrPage(),
    waitLog('Lane = Historical, date = deployment day (UTC)', 'Historical-lane entries exist starting after the deployment time, without anyone running a prompt'),
    { action: 'Note the Pending counter, wait 30 minutes and refresh the page', data: 'N/A', expected: 'Pending decreases and Processed increases for the historical lane (the migration is running)' },
    { action: 'Check the log for a second automatic start (e.g. after a later deployment or restart)', data: 'N/A', expected: 'Only one automatic start is recorded; later deployments/restarts do not start it again' },
    ...mbLogin(), search('<H-AUTO keyword>', 'Item H-AUTO is listed with an OCR excerpt row after its log entry shows "Completed"'),
  ]);
tc('Functional', '[Dashboard][Functional] check that the system should process a historical Open & Scan PDF through the one-account prompt and make its content searchable in the Mailbox',
  ['AC-1.1', 'AC-2.1', 'AC-G02'], 'High', 'Functional, Positive',
  'Account main (qa.psm12670.main@) has item H1: one historical content PDF of 3 pages, keyword HISTORYOAK on page 2, not yet processed.', [
    ...mbLogin(), search('HISTORYOAK', 'No OCR excerpt row is returned (H1 not processed yet)'),
    ...ddLogin(), ocrPage(), ...runAcct('<main account number>', 'a count that includes H1'),
    waitLog('Mail ID of H1', 'One Historical-lane entry for H1 with result "Completed", pages 3'),
    { action: 'Return to the Mailbox tab and repeat the search', data: 'filter: Mail Content, match type: Exact Match, search: HISTORYOAK', expected: 'Item H1 is listed with one OCR excerpt row "…HISTORYOAK…", PDF 1, page 2' },
  ]);
tc('Functional', '[Dashboard][Functional] check that operator should see the eligible file count and a confirmation before the "all eligible" prompt runs, and Cancel should change nothing',
  ['AC-G02'], 'High', 'Functional, Positive',
  'Note the Pending counter before the test. Do NOT confirm the run unless the user approves an all-accounts run on beta.', [
    ...ddLogin(), ocrPage(),
    { action: 'Click the prompt "All eligible historical content"', data: 'N/A', expected: 'A confirmation dialog shows the total number of eligible files (a number ≥ 0) and Confirm / Cancel buttons; nothing has started yet' },
    { action: 'Compare the number with the Pending counter of the historical lane', data: 'N/A', expected: 'The numbers match (or the difference is explained by Hard/System failures being skipped)' },
    { action: 'Click Cancel', data: 'N/A', expected: 'The dialog closes; no new Historical-lane log entries appear in the next 5 minutes and the counters are unchanged' },
    { action: 'Open the prompt again and close it with Esc / outside click', data: 'N/A', expected: 'Nothing starts' },
  ]);
tc('Functional', '[Dashboard][Functional] check that operator should see the eligible file count of the selected account before the one-account prompt runs',
  ['AC-G02'], 'Normal', 'Functional, Positive',
  'Account main has exactly <N> eligible unprocessed historical PDFs (counted from the test-data list).', [
    ...ddLogin(), ocrPage(),
    { action: 'Open the prompt "One customer account" and enter the account number', data: 'account number: <main account number>', expected: 'The confirmation shows exactly <N> files for this account' },
    { action: 'Click Cancel', data: 'N/A', expected: 'Nothing starts for the account' },
    { action: 'Open the prompt again with an account that has no historical items', data: 'account number: <empty account number>', expected: 'The count is 0 and a message says there is nothing to process (Confirm disabled or the run ends at once with 0 files)' },
  ]);
tc('Functional', '[Dashboard][Functional] check that the system should reject the one-account prompt for an unknown, closed or invalid account number',
  ['AC-G02', 'AC-G05'], 'Normal', 'Functional, Negative',
  'Account closed1 is Closed and has historical items.', [
    ...ddLogin(), ocrPage(),
    { action: 'Enter an account number that does not exist', data: 'account number: 999999999', expected: 'A validation message (e.g. "Account not found"); no run starts' },
    { action: 'Enter the Closed account number', data: 'account number: <closed1 account number>', expected: 'The count is 0 or the account is rejected as closed; no run starts' },
    { action: 'Enter invalid values one by one', data: 'abc, -5, "  ", 12 34, <script>', expected: 'Each is rejected with a validation message; no run starts; no error page' },
    { action: 'Leave the field empty and click Confirm', data: 'empty', expected: 'Required-field message; no run starts' },
  ]);
tc('Functional', '[Dashboard][Functional] check that the system should skip Hard and System failures when a prompt is run again',
  ['AC-G09'], 'Normal', 'Functional, Positive',
  'Account main has item H-HARD (corrupt PDF, Hard failure) and, if a developer can produce one, item H-SYS (System failure after 3 attempts), plus one new unprocessed item H-NEW.', [
    ...ddLogin(), ocrPage(),
    { action: 'Filter the log by H-HARD and H-SYS', data: 'Mail IDs of H-HARD, H-SYS', expected: 'H-HARD shows a Hard failure; H-SYS shows a System failure after 3 attempts' },
    ...runAcct('<main account number>', 'a count that excludes H-HARD and H-SYS and includes H-NEW'),
    waitLog('Mail IDs of H-HARD, H-SYS, H-NEW', 'No new attempt for H-HARD or H-SYS; H-NEW is "Completed"'),
  ]);

// ---------------- Functional — eligibility ----------------
tc('Functional', '[Operator][Functional] check that the system should process historical content that was created from an uploaded image (JPG)',
  ['AC-1.2'], 'High', 'Functional, Positive',
  'Item H-IMG (account main): the Operator uploaded a JPG as content (converted to PDF) while "New scans & rescans" was Off; the image text contains GREENMEADOW.', [
    ...ddLogin(), ocrPage(), ...runAcct('<main account number>'),
    waitLog('Mail ID of H-IMG', 'One Historical-lane entry for H-IMG, result "Completed", pages 1'),
    ...mbLogin(), search('GREENMEADOW', 'Item H-IMG is listed with an OCR excerpt row on PDF 1, page 1'),
    { action: 'Click the excerpt row', data: 'N/A', expected: 'The viewer opens the converted image page containing GREENMEADOW' },
  ]);
tc('Functional', '[Operator][Functional] check that the system should process each PDF of a mail item with several PDFs on its own and list matches across PDFs and pages',
  ['AC-2.2', 'AC-3.4'], 'High', 'Functional, Positive',
  'Item H-MULTI (account main): PDF 1 (2 pages, CEDARFALL on p1) + PDF 2 (4 pages, CEDARFALL on p2 and p4), historical.', [
    ...ddLogin(), ocrPage(), ...runAcct('<main account number>'),
    waitLog('Mail ID of H-MULTI', 'Two separate Historical-lane entries (one per PDF): PDF 1 pages 2, PDF 2 pages 4, both "Completed"'),
    ...mbLogin(), search('CEDARFALL', 'Item H-MULTI is listed once with three excerpt rows: PDF 1 p1, PDF 2 p2, PDF 2 p4'),
    { action: 'Click the row PDF 2 page 4', data: 'N/A', expected: 'The viewer opens PDF 2 on page 4' },
  ]);
tc('Functional', '[Mailbox][Functional] check that the system should process a Discarded item whose digital copy was kept (Scan Archive)',
  ['AC-1.3'], 'High', 'Functional, Positive',
  'Item H-SA (account main): historical, keyword LIMEARCH on p1, Discard completed with the digital copy kept → Scan Archive.', [
    ...mbLogin(), view('Scan Archive'),
    { action: 'Find item H-SA', data: 'Mail ID of H-SA', expected: 'H-SA is in Scan Archive with its PDF viewable' },
    ...ddLogin(), ...runAcct('<main account number>', 'a count that includes H-SA'),
    waitLog('Mail ID of H-SA', 'H-SA "Completed" in the Historical lane'),
    search('LIMEARCH', 'H-SA is returned with an OCR excerpt row; opening it shows Scan Archive item page 1'),
  ]);
tc('Functional', '[Mailbox][Functional] check that the system should process a Shredded item whose digital copy was kept',
  ['AC-1.3', 'AC-G08'], 'Normal', 'Functional, Positive',
  'Item H-SHK (account main): historical, keyword SHREDKEEP on p1, Shred completed with the digital copy kept.', [
    ...opLogin(),
    { action: 'Open Search Mail and look up H-SHK', data: 'Mail ID of H-SHK', expected: 'Status Shredded; the content PDF is still available' },
    ...ddLogin(), ...runAcct('<main account number>', 'a count that includes H-SHK'),
    waitLog('Mail ID of H-SHK', 'H-SHK "Completed"'),
    ...mbLogin(), search('SHREDKEEP', 'H-SHK is returned with an OCR excerpt row'),
  ]);
tc('Functional', '[Mailbox][Functional] check that the system should not process a Shredded item without a saved copy',
  ['AC-1.4', 'AC-G08'], 'Normal', 'Functional, Negative',
  'Item H-SHD (account main): historical, keyword SHREDGONE on p1, Shred completed without saving the digital copy.', [
    ...ddLogin(), ...runAcct('<main account number>', 'a count that does NOT include H-SHD'),
    waitLog('Mail ID of H-SHD', 'No Historical-lane entry for H-SHD'),
    ...mbLogin(), search('SHREDGONE', 'No OCR excerpt row; message "No results" (or no H-SHD match)'),
    search('<Mail ID of H-SHD>', 'H-SHD is found by Mail ID as before (no content match)', 'Mail ID'),
  ]);
tc('Functional', '[Mailbox][Functional] check that the system should process a Pickup Completed item',
  ['AC-1.3'], 'Normal', 'Functional, Positive',
  'Item H-PU (account main): historical, keyword PICKUPELM on p1, Pickup Completed by the Operator.', [
    ...ddLogin(), ...runAcct('<main account number>', 'a count that includes H-PU'),
    waitLog('Mail ID of H-PU', 'H-PU "Completed"'),
    ...mbLogin(), search('PICKUPELM', 'H-PU is returned with an OCR excerpt row'),
    { action: 'Click the excerpt row', data: 'N/A', expected: 'The PDF opens on page 1; the item still shows status Pickup Completed' },
  ]);
tc('Functional', '[Mailbox][Functional] check that the system should process a Shipment Completed item',
  ['AC-1.3'], 'Normal', 'Functional, Positive',
  'Item H-SH (account main): historical, keyword SHIPWILLOW on p1, Shipment Completed (needs a store with shipment methods; Anaheim beta has none — use a store that has them or a production-copied item that is already Shipment Completed).', [
    ...ddLogin(), ...runAcct('<account number of H-SH>', 'a count that includes H-SH'),
    waitLog('Mail ID of H-SH', 'H-SH "Completed"'),
    ...mbLogin('<owner email of H-SH>'), search('SHIPWILLOW', 'H-SH is returned with an OCR excerpt row'),
  ]);
tc('Functional', '[Mailbox][Functional] check that the system should not submit an item whose digital copy was permanently deleted (Trash)',
  ['AC-1.5'], 'High', 'Functional, Negative',
  'Item H-TR (account main): historical, keyword FROSTGONE on p1, Discard completed with "delete digital copy" (in Trash, content gone).', [
    ...ddLogin(), ...runAcct('<main account number>', 'a count that does NOT include H-TR'),
    waitLog('Mail ID of H-TR', 'No Historical-lane entry for H-TR'),
    ...mbLogin(), search('FROSTGONE', 'No OCR excerpt row for H-TR'),
  ]);
tc('Functional', '[Operator][Functional] check that the system should exclude an item returned to the store from historical OCR',
  ['AC-G08'], 'Normal', 'Functional, Negative',
  'Item H-RET (account main): historical, keyword RETURNPINE on p1, "Return to store" completed.', [
    ...ddLogin(), ...runAcct('<main account number>', 'a count that does NOT include H-RET'),
    waitLog('Mail ID of H-RET', 'No Historical-lane entry for H-RET'),
    ...mbLogin(), search('RETURNPINE', 'No OCR excerpt row for H-RET'),
  ]);
tc('Functional', '[Mailbox][Functional] check that the system should exclude items without a completed Open & Scan and keep them searchable by Sender Name and Mail ID',
  ['AC-1.4', 'AC-3.6'], 'Normal', 'Functional, Negative',
  'Item H-NOSC (account main): envelope image only, sender "Quillbrook Partners", Open & Scan never requested; item H-PEND: Open & Scan requested but not completed.', [
    ...ddLogin(), ...runAcct('<main account number>', 'a count that excludes H-NOSC and H-PEND'),
    waitLog('Mail IDs of H-NOSC, H-PEND', 'No Historical-lane entries for either item'),
    ...mbLogin(), search('Quillbrook Partners', 'H-NOSC is listed (sender match)', 'Sender Name'),
    search('<Mail ID of H-PEND>', 'H-PEND is listed (Mail ID match)', 'Mail ID'),
  ]);
tc('Functional', '[Dashboard][Functional] check that the system should not reprocess a PDF already indexed by the new-scan lane',
  ['AC-1.7'], 'High', 'Functional, Positive',
  'Item N1 (account main): scanned while "New scans & rescans" was On, keyword NEWLANE on p1, already "Completed" in the New lane.', [
    ...ddLogin(), ocrPage(),
    waitLog('Mail ID of N1', 'One New-lane entry "Completed"'),
    ...runAcct('<main account number>', 'a count that does NOT include N1'),
    waitLog('Mail ID of N1', 'Still only the New-lane entry; no Historical-lane entry for N1'),
    ...mbLogin(), search('NEWLANE', 'N1 is listed with exactly one excerpt row (no duplicate)'),
  ]);
tc('Functional', '[Dashboard][Functional] check that the system should not create duplicate results when the same prompt is run twice',
  ['AC-1.7'], 'Normal', 'Functional, Edge',
  'Item H1 was processed in TC-02.', [
    ...ddLogin(), ...runAcct('<main account number>', 'a count that does NOT include H1'),
    { action: 'Immediately open the prompt again for the same account and confirm', data: 'account number: <main account number>', expected: 'Either the second run is blocked ("a run is already in progress") or it counts only files not yet processed' },
    waitLog('Mail ID of H1', 'H1 has a single Historical-lane "Completed" entry from TC-02, no new attempt'),
    ...mbLogin(), search('HISTORYOAK', 'H1 shows exactly one excerpt row (PDF 1, page 2)'),
  ]);
tc('Functional', '[Operator][Functional] check that the system should treat a PDF scanned while "New scans & rescans" is Off as historical and process it',
  ['AC-G03'], 'High', 'Functional, Positive',
  'Item H-OFF (account main) has a pending Open & Scan request; test file OFFSWITCH_2p.pdf (keyword OFFSWITCH on p2). The user approved switching "New scans & rescans" Off and On.', [
    ...ddLogin(), ocrPage(),
    { action: 'Turn "New scans & rescans" Off', data: 'N/A', expected: 'The switch shows Off after a page refresh' },
    ...opLogin(),
    { action: 'Complete the Open & Scan of H-OFF', data: 'file: OFFSWITCH_2p.pdf', expected: 'The scan completes normally' },
    waitLog('Mail ID of H-OFF', 'No New-lane entry for H-OFF'),
    { action: 'Turn "New scans & rescans" On again', data: 'N/A', expected: 'Switch On; H-OFF is still not processed by the New lane' },
    ...runAcct('<main account number>', 'a count that includes H-OFF'),
    waitLog('Mail ID of H-OFF', 'H-OFF "Completed" in the Historical lane'),
    ...mbLogin(), search('OFFSWITCH', 'H-OFF is returned with an excerpt row on page 2'),
  ]);
tc('Functional', '[Operator][Functional] check that the system should process a 99-page item and exclude a 100-page item',
  ['AC-G06'], 'Normal', 'Functional, Boundary',
  'Historical items H-99 (one PDF, 99 pages, keyword NINETYNINE on p99) and H-100 (one PDF, 100 pages, keyword ONEHUNDRED on p100), both under 40 MB.', [
    ...ddLogin(), ...runAcct('<main account number>', 'a count that includes H-99 and excludes H-100'),
    waitLog('Mail IDs of H-99, H-100', 'H-99 "Completed" (99 pages); H-100 has no entry or is logged as excluded by the limit'),
    ...mbLogin(), search('NINETYNINE', 'H-99 returned, page 99'),
    search('ONEHUNDRED', 'No OCR match for H-100'),
  ]);
tc('Functional', '[Operator][Functional] check that the system should process an item just under 40 MB and exclude one of 40 MB or more',
  ['AC-G06'], 'Normal', 'Functional, Boundary',
  'ASSUMED limit definition: 40 MB = 40 × 1,048,576 bytes of stored content files per mail item (developers to confirm). Historical items H-39 (39.9 MB, keyword UNDERFORTY) and H-40 (40.0 MB, keyword ATFORTY), each under 100 pages.', [
    ...ddLogin(), ...runAcct('<main account number>', 'a count that includes H-39 and excludes H-40'),
    waitLog('Mail IDs of H-39, H-40', 'H-39 "Completed"; H-40 not processed (no entry or "excluded: size")'),
    ...mbLogin(), search('UNDERFORTY', 'H-39 returned'),
    search('ATFORTY', 'No OCR match for H-40'),
  ]);
tc('Functional', '[Operator][Functional] check that the system should apply the page limit to all content files of the mail item together',
  ['AC-G06'], 'Normal', 'Functional, Boundary',
  'Historical item H-SPLIT: PDF 1 (60 pages) + PDF 2 (40 pages) = 100 pages, keyword SPLITLIMIT on PDF 1 p1; item H-SPLIT99: 60 + 39 pages, keyword SPLITOK.', [
    ...ddLogin(), ...runAcct('<main account number>', 'a count that excludes both PDFs of H-SPLIT and includes both PDFs of H-SPLIT99'),
    waitLog('Mail IDs of H-SPLIT, H-SPLIT99', 'H-SPLIT not processed; H-SPLIT99 both PDFs "Completed"'),
    ...mbLogin(), search('SPLITLIMIT', 'No OCR match for H-SPLIT'),
    search('SPLITOK', 'H-SPLIT99 returned'),
  ]);
tc('Functional', '[Mailbox][Functional] check that user should find Arabic historical content with the correct (not garbled) text',
  ['AC-G04'], 'Normal', 'Functional, Positive',
  'Historical item H-AR: PDF 3 pages, Arabic text "مستند اختبار تاريخي" on page 2.', [
    ...ddLogin(), ...runAcct('<main account number>'),
    waitLog('Mail ID of H-AR', 'H-AR "Completed"'),
    ...mbLogin(), search('مستند اختبار تاريخي', 'H-AR returned with an excerpt row on page 2; the excerpt shows the Arabic words right-to-left, not Latin garbage (known risk PSM-12833)'),
  ]);
tc('Functional', '[Mailbox][Functional] check that user should find both languages of a mixed-language historical item',
  ['AC-G04'], 'Normal', 'Functional, Positive',
  'Historical item H-MIX: page 1 English "MAPLEGROVE" + Arabic "شجرة القيقب"; page 2 French "Château Élysée".', [
    ...ddLogin(), ...runAcct('<main account number>'),
    waitLog('Mail ID of H-MIX', 'H-MIX "Completed"'),
    ...mbLogin(), search('MAPLEGROVE', 'H-MIX page 1'),
    search('شجرة القيقب', 'H-MIX page 1'),
    search('Château Élysée', 'H-MIX page 2 (accents kept)'),
  ]);

// ---------------- Functional — account status ----------------
const statusCase = (label, handle, word, covers = ['AC-G05']) =>
  tc('Functional', `[Mailbox][Functional] check that the system should process historical content of a ${label} account`,
    covers, 'Normal', 'Functional, Positive',
    `Account ${handle} is ${label} (checked in Manager → Customers); its historical item has keyword ${word} on p1.`, [
      ...mgLogin(),
      { action: 'Open the account in Manager → Customers', data: `account: ${handle}`, expected: `The account / subscription status is ${label}` },
      ...ddLogin(), ...runAcct(`<${handle} account number>`, 'a count greater than 0'),
      waitLog(`Mail ID of the ${handle} item`, 'The item is "Completed" in the Historical lane'),
      ...mbLogin(`<${handle} email>`), search(word, 'The item is returned with an OCR excerpt row (or, if login is blocked by the status, confirm through Operator remote login)'),
    ]);
statusCase('Suspended', 'susp', 'SUSPENDOAK');
statusCase('Grace period', 'grace', 'GRACEBIRCH');
statusCase('Active with a deactivated subscription', 'deact', 'DEACTFERN');
tc('Functional', '[Operator][Functional] check that the system should exclude historical content of a Closed account',
  ['AC-G05'], 'High', 'Functional, Negative',
  'Account closed1 has a historical item (keyword CLOSEDASH) and was closed WITHOUT data deletion.', [
    ...ddLogin(), ocrPage(),
    { action: 'Open the prompt "All eligible historical content" and read the count (Cancel unless an all-accounts run is approved)', data: 'N/A', expected: 'closed1 files are not part of the count (compare with the one-account prompt for closed1, which shows 0 or rejects it)' },
    waitLog('account closed1', 'No Historical-lane entries for closed1 after the last run'),
    ...opLogin(),
    { action: 'Open the closed1 profile (Customers → search) and check its items', data: 'account: closed1', expected: 'Status Closed; items unchanged' },
  ]);
tc('Functional', '[Operator][Functional] check that the system should queue the unprocessed eligible PDFs of a reopened account and make them searchable',
  ['AC-1.6', 'AC-5.1'], 'High', 'Functional, Positive',
  'Account reopen1 has historical item H-RO (keyword REOPENASH, content kept) and was closed without data deletion; not processed.', [
    ...opLogin(),
    { action: 'Open Customers → reopen1 → Reopen and confirm', data: 'account: reopen1', expected: 'The account is reopened (status Active). If reopen returns 422 for a missing email domain, append @softxpertdev.com to the owner email and retry' },
    ...ddLogin(),
    waitLog('account reopen1', 'H-RO is queued in the Historical lane without anyone running a prompt (or within the next scheduled run) and ends "Completed"'),
    ...mbLogin('<reopen1 email>'), search('REOPENASH', 'H-RO is returned with an OCR excerpt row'),
  ]);
tc('Functional', '[Operator][Functional] check that the system should not restore or process permanently deleted content after an account is reopened',
  ['AC-5.2'], 'Normal', 'Functional, Negative',
  'Account reopen2 had historical item H-RD (keyword DELETEDASH) whose digital copy was permanently deleted (closure with data deletion or "delete images for closed accounts" job ran).', [
    ...opLogin(),
    { action: 'Reopen account reopen2', data: 'account: reopen2', expected: 'Account reopened' },
    ...ddLogin(), waitLog('account reopen2', 'No Historical-lane entry for H-RD'),
    ...mbLogin('<reopen2 email>'),
    { action: 'Open item H-RD', data: 'Mail ID of H-RD', expected: 'The deleted content is not restored (no PDF to view)' },
    search('DELETEDASH', 'No OCR match'),
  ]);
tc('Functional', '[Operator][Functional] check that the system should stop processing an account that is closed while its historical items are queued',
  ['AC-G05'], 'Normal', 'Functional, Edge',
  'Account close2 has 10 historical items (keyword CLOSEMID on each). The user approved the run.', [
    ...ddLogin(), ...runAcct('<close2 account number>', '10 files'),
    ...opLogin(),
    { action: 'While the run is in progress, close account close2 (without data deletion)', data: 'account: close2', expected: 'Account closed' },
    waitLog('account close2', 'Items already started finish; no item starts after the closure time'),
    { action: 'Compare the number of "Completed" items with 10', data: 'N/A', expected: 'Fewer than 10 completed; the rest have no entry' },
  ]);

// ---------------- Functional — switches, lanes, priority ----------------
tc('Functional', '[Dashboard][Functional] check that the system should not process historical items when a prompt is run while the Historical switch is Off',
  ['AC-G01'], 'Normal', 'Functional, Negative',
  'EXPECTED RESULT ASSUMED — asked the PO (2026-12-15). The user approved switching "Historical items" Off. Account main has unprocessed historical item H-SWOFF.', [
    ...ddLogin(), ocrPage(),
    { action: 'Turn "Historical items" Off', data: 'N/A', expected: 'Switch Off after refresh' },
    { action: 'Run the prompt "One customer account" for account main', data: 'account number: <main account number>', expected: 'ASSUMED: the prompt is blocked or shows "Historical processing is turned off"; nothing starts' },
    waitLog('Mail ID of H-SWOFF', 'No Historical-lane entry'),
    { action: 'Turn "Historical items" On again', data: 'N/A', expected: 'Switch On' },
  ]);
tc('Functional', '[Dashboard][Functional] check that the system should finish the current mail item and start no further item when the Historical switch is turned Off',
  ['AC-G01'], 'High', 'Functional, Positive',
  'Account bulk has 20 historical items, one of them H-BIG with 3 PDFs. The user approved the run and the switch change.', [
    ...ddLogin(), ...runAcct('<bulk account number>', '20 items'),
    { action: 'When the log shows H-BIG started, turn "Historical items" Off', data: 'N/A', expected: 'Switch Off' },
    waitLog('account bulk', 'All 3 PDFs of H-BIG finish; no other item starts after the switch time'),
    { action: 'Wait 15 minutes and refresh the log', data: 'N/A', expected: 'Still no new Historical-lane entry for account bulk' },
  ]);
tc('Functional', '[Dashboard][Functional] check that the system should not resume when the Historical switch is turned On again until a prompt is run, then continue with the remaining items',
  ['AC-G01'], 'High', 'Functional, Positive',
  'Continues from TC-33: account bulk has items left unprocessed.', [
    ...ddLogin(), ocrPage(),
    { action: 'Turn "Historical items" On', data: 'N/A', expected: 'Switch On' },
    waitLog('account bulk (wait 15 minutes)', 'No new Historical-lane entry — nothing resumes by itself'),
    ...runAcct('<bulk account number>', 'only the remaining items'),
    waitLog('account bulk', 'Only the remaining items are processed; items completed before the stop are not reprocessed'),
  ]);
tc('Functional', '[Dashboard][Functional] check that the two switches should not affect each other\'s lane',
  ['AC-2.3'], 'High', 'Functional, Positive',
  'Items: H-LANE (historical, unprocessed) and a pending Open & Scan request N-LANE. The user approved the switch changes.', [
    ...ddLogin(), ocrPage(),
    { action: 'Turn "Historical items" Off (keep "New scans & rescans" On)', data: 'N/A', expected: 'Only the Historical switch is Off' },
    ...opLogin(), { action: 'Complete the Open & Scan of N-LANE', data: 'file: NLANE_2p.pdf', expected: 'Scan completes' },
    waitLog('Mail ID of N-LANE', 'N-LANE "Completed" in the New lane (Historical Off does not stop it)'),
    { action: 'Turn "Historical items" On and "New scans & rescans" Off, then run the one-account prompt for main', data: 'account number: <main account number>', expected: 'Prompt runs' },
    waitLog('Mail ID of H-LANE', 'H-LANE "Completed" in the Historical lane (New Off does not stop it)'),
    { action: 'Turn "New scans & rescans" On again', data: 'N/A', expected: 'Both switches On' },
  ]);
tc('Functional', '[Operator][Functional] check that the system should process a new Open & Scan PDF before queued historical PDFs',
  ['AC-2.4'], 'Normal', 'Functional, Positive',
  'ASSUMED measurable rule (gap analysis): a new Open & Scan PDF completed while historical PDFs are queued finishes OCR before the queued historical PDFs. Account bulk2 has 30 queued historical items; N-PRIO has a pending Open & Scan.', [
    ...ddLogin(), ...runAcct('<bulk2 account number>', '30 items'),
    ...opLogin(), { action: 'Right after the run starts, complete the Open & Scan of N-PRIO', data: 'file: NPRIO_1p.pdf', expected: 'Scan completes; note the time (UTC)' },
    waitLog('Mail ID of N-PRIO and account bulk2', 'N-PRIO is "Completed" in the New lane within the normal new-scan time, before the last queued historical items of bulk2'),
  ]);
tc('Functional', '[Operator][Functional] check that operator should complete Open & Scan, Rescan and other operations normally during a historical run',
  ['AC-2.5', 'AC-2.6'], 'Normal', 'Functional, Positive',
  'A historical run for account bulk3 (≥ 30 items) is in progress. Account main has pending requests: Open & Scan (N-OS), Rescan (N-RS), Discard (N-DC).', [
    ...opLogin(),
    { action: 'Complete the Open & Scan of N-OS', data: 'file: NOS_2p.pdf', expected: 'Completes in the usual time (no spinner > 10 s, no error)' },
    { action: 'Complete the Rescan of N-RS', data: 'file: NRS_2p.pdf', expected: 'Completes normally' },
    { action: 'Complete the Discard of N-DC', data: 'N/A', expected: 'Completes normally' },
    ...mbLogin(), { action: 'Open Inbox, All Mail Items and Scan Archive', data: 'N/A', expected: 'Each page loads in under 5 s as before' },
  ]);
tc('Functional', '[Operator][Functional] check that the system should keep only the Rescan result searchable when an item is rescanned while its historical job is queued',
  ['AC-2.3'], 'Normal', 'Functional, Edge',
  'Historical item H-RS (keyword OLDBIRCH p1) is queued in a running historical run; Rescan request pending with file HRS_new_2p.pdf (keyword NEWBIRCH p2).', [
    ...opLogin(), { action: 'Complete the content Rescan of H-RS before its historical job runs', data: 'file: HRS_new_2p.pdf', expected: 'Rescan completes' },
    ...ddLogin(), waitLog('Mail ID of H-RS', 'The New lane processes the rescanned PDF; the historical job for the old PDF is dropped or skipped'),
    ...mbLogin(), search('NEWBIRCH', 'H-RS returned once, page 2'),
    search('OLDBIRCH', 'No OCR match (old version not searchable)'),
  ]);
tc('Functional', '[Mailbox][Functional] check that user should view the original PDF while its historical OCR is pending, running or failed',
  ['AC-2.7'], 'Normal', 'Functional, Positive',
  'Items: H-PENDV (historical, not processed), H-HARD (Hard failure). A historical run is started for main.', [
    ...mbLogin(),
    { action: 'Open H-PENDV and view its PDF', data: 'Mail ID of H-PENDV', expected: 'The original PDF opens and all pages display' },
    { action: 'Open H-PENDV again while the log shows it running', data: 'N/A', expected: 'PDF opens normally' },
    { action: 'Open H-HARD and view its PDF', data: 'Mail ID of H-HARD', expected: 'The original PDF opens as before (no error caused by the OCR failure)' },
  ]);

// ---------------- Functional — results and search ----------------
tc('Functional', '[Mailbox][Functional] check that user should not get OCR matches from historical PDFs that are pending, failed or not indexed',
  ['AC-3.5'], 'Normal', 'Functional, Negative',
  'H-PENDV (pending, keyword PENDINGLARK), H-HARD (Hard failure, keyword HARDLARK).', [
    ...mbLogin(),
    search('PENDINGLARK', 'No OCR excerpt row'),
    search('HARDLARK', 'No OCR excerpt row'),
    search('<Mail ID of H-PENDV>', 'H-PENDV still found by Mail ID', 'Mail ID'),
  ]);
tc('Functional', '[Mailbox][Functional] check that user should open the correct mail item, PDF and page from a historical OCR match',
  ['AC-3.3'], 'High', 'Functional, Positive',
  'H-MULTI processed (TC-08); H1 processed (TC-02).', [
    ...mbLogin(),
    search('HISTORYOAK', 'H1, PDF 1, page 2 — Mail ID matches the item card'),
    { action: 'Click the excerpt row', data: 'N/A', expected: 'The viewer opens item H1 (same Mail ID), PDF 1, page 2 showing HISTORYOAK' },
    search('CEDARFALL', 'H-MULTI rows PDF 1 p1, PDF 2 p2, PDF 2 p4'),
    { action: 'Click PDF 2 p2', data: 'N/A', expected: 'Viewer opens PDF 2 page 2 of H-MULTI (no page offset)' },
  ]);
tc('Functional', '[Mailbox][Functional] check that the system should keep the original historical PDF unchanged after processing',
  ['AC-3.2', 'AC-7.2'], 'High', 'Functional, Positive',
  'Before the run: original PDF of H1 downloaded and its SHA-256 and size saved.', [
    ...mbLogin(),
    { action: 'Tick H1 → Download → "Download original" → Download PDF', data: 'item: H1', expected: 'A PDF downloads' },
    { action: 'Compute SHA-256 and size of the file and compare with the values saved before the run', data: 'certutil -hashfile <file> SHA256', expected: 'Hash and size are identical (searchable version is stored separately — PSM-12679)' },
    { action: 'View H1 in the viewer', data: 'N/A', expected: 'Same pages, same look as before the run' },
  ]);

// ---------------- Functional — failures ----------------
tc('Functional', '[Dashboard][Functional] check that the system should retry a Soft failure up to 3 attempts in total',
  ['AC-4.1'], 'Normal', 'Functional, Negative',
  'A developer provides a way to cause a Soft failure for item H-SOFT (Foxit error mapped to Soft). Retry delay: developers to confirm.', [
    ...ddLogin(), ...runAcct('<main account number>'),
    waitLog('Mail ID of H-SOFT', 'Attempt 1 Soft failure, then attempts 2 and 3 after the retry delay; no 4th attempt'),
    { action: 'Check the failed-files list', data: 'N/A', expected: 'H-SOFT listed with Mail ID, account number, Foxit reason and type Soft' },
  ]);
tc('Functional', '[Dashboard][Functional] check that the system should not retry a Hard failure (corrupt or password-protected PDF) and should continue with the other PDFs',
  ['AC-4.1', 'AC-4.2'], 'High', 'Functional, Negative',
  'Historical item H-HARD: PDF 1 corrupt / password-protected, PDF 2 valid (keyword AFTERHARD); item H-NEXT valid.', [
    ...ddLogin(), ...runAcct('<main account number>'),
    waitLog('Mail IDs of H-HARD, H-NEXT', 'H-HARD PDF 1: one attempt, Hard failure, no retry; H-HARD PDF 2 and H-NEXT "Completed"'),
    ...mbLogin(), search('AFTERHARD', 'H-HARD PDF 2 is returned'),
  ]);
tc('Functional', '[Dashboard][Functional] check that the system should retry a System failure (Foxit unavailable or timeout) up to 3 attempts',
  ['AC-G07'], 'Normal', 'Functional, Negative',
  'A developer makes the Foxit service unreachable (or forces a timeout) on beta for the test window; item H-SYS is historical.', [
    ...ddLogin(), ...runAcct('<main account number>'),
    waitLog('Mail ID of H-SYS', 'Up to 3 attempts with type System; no 4th attempt'),
    { action: 'Developer restores the Foxit service; run the one-account prompt again', data: 'account number: <main account number>', expected: 'H-SYS is skipped (AC-G09)' },
  ]);
tc('Functional', '[Dashboard][Functional] check that failure and retry records should contain no document text',
  ['AC-4.3', 'AC-7.1'], 'High', 'Functional, Negative',
  'H-HARD and H-SOFT have failure entries; their documents contain the marker SECRETWORD.', [
    ...ddLogin(), waitLog('Mail IDs of H-HARD, H-SOFT', 'Entries show IDs, type, Foxit error code/text, pages, size'),
    { action: 'Open each entry\'s details and search the page (Ctrl+F)', data: 'SECRETWORD', expected: 'SECRETWORD is not found anywhere in the log, details or failed-files list' },
    { action: 'Ask the developer to grep the application logs / error reports of the run', data: 'SECRETWORD', expected: 'No match (evidence attached by the developer)' },
  ]);

// ---------------- Functional — existing behaviour ----------------
tc('Functional', '[Mailbox][Functional] check that historical processing should not change item status, folder, metadata or PDF order',
  ['AC-7.3'], 'Normal', 'Functional, Positive',
  'Before the run: screenshot of H-MULTI (folder QA-12670, starred, status Scanned, PDF order 1 then 2) and of H-SA (Scan Archive).', [
    ...ddLogin(), ...runAcct('<main account number>'),
    ...mbLogin(),
    { action: 'Open folder QA-12670 and item H-MULTI', data: 'N/A', expected: 'Same folder, star, status, sender, dates and PDF order as the screenshot' },
    { action: 'Open Scan Archive and item H-SA', data: 'N/A', expected: 'Still in Scan Archive with the same status' },
  ]);
tc('Functional', '[Mailbox][Functional] check that historical processing should not trigger Claude AI Summary',
  ['AC-7.4'], 'Normal', 'Functional, Negative',
  'H1 has no AI summary before the run (summary feature available on the account).', [
    ...ddLogin(), ...runAcct('<main account number>'),
    ...mbLogin(),
    { action: 'Open item H1 after it is processed', data: 'N/A', expected: 'No new AI summary was generated; the summary area is as before the run' },
    { action: 'Check Developer Dashboard → Logs → Queued Events for the run time', data: 'N/A', expected: 'No AI-summary events for H1' },
  ]);
tc('Functional', '[Manager][Functional] check that Manager downloads and Open & Scan email attachments should stay unchanged',
  ['AC-7.5'], 'Normal', 'Functional, Positive',
  'H1 processed; Open & Scan email notifications with attachments enabled on account main; N-EM pending Open & Scan.', [
    ...mgLogin(),
    { action: 'Open account main → mail items → H1 → download the PDF', data: 'item: H1', expected: 'The original PDF downloads (same hash as before processing)' },
    ...opLogin(), { action: 'Complete the Open & Scan of N-EM', data: 'file: NEM_1p.pdf', expected: 'Scan completes' },
    { action: 'Open the catch-all inbox and the Open & Scan email for N-EM', data: 'Roundcube catch-all', expected: 'The email has the scanned PDF attached as before' },
  ]);
tc('Functional', '[Mailbox][Functional] check that Automations > Specific Sender should behave as before',
  ['AC-7.5'], 'Normal', 'Functional, Positive',
  'Automation on account main: Specific Sender "Harborline Co" → auto Open & Scan. A new item from Harborline Co is assigned.', [
    ...mbLogin(),
    { action: 'Open Settings → Automations and check the Specific Sender rule', data: 'sender: Harborline Co', expected: 'Rule present and enabled' },
    ...opLogin(), { action: 'Assign a new item from "Harborline Co" to account main', data: 'sender: Harborline Co', expected: 'An Open & Scan request is created automatically, as before' },
    { action: 'Complete the scan', data: 'file: HARB_1p.pdf', expected: 'Completes; processed in the New lane, not the Historical lane' },
  ]);
tc('Functional', '[Mailbox][Functional] check that the system should process historical content of a HIPAA mailbox like any other mailbox',
  ['AC-G05'], 'Normal', 'Functional, Positive',
  'Account hipaa has HIPAA enabled (Manager) and historical item H-HIP (keyword HIPAAPINE).', [
    ...ddLogin(), ...runAcct('<hipaa account number>'),
    waitLog('Mail ID of H-HIP', 'H-HIP "Completed"'),
    ...mbLogin('qa.psm12670.hipaa@softxpertdev.com'), search('HIPAAPINE', 'H-HIP returned to the customer'),
  ]);

// ---------------- Authorization / Authentication ----------------
tc('Authorization', '[Mailbox][Authorization] check that user should not find another account\'s historical OCR content',
  ['AC-7.2'], 'High', 'Authorization, Negative',
  'H1 (account main) processed with keyword HISTORYOAK; account other (qa.psm12670.other@) has no such item.', [
    ...mbLogin('qa.psm12670.other@softxpertdev.com'),
    search('HISTORYOAK', 'No results; nothing from account main is shown'),
    search('<Mail ID of H1>', 'No results', 'Mail ID'),
  ]);
tc('Authorization', '[Operator][Authorization] check that operator should not reach the Developer Dashboard OCR prompts (UI or API → 401/403)',
  ['AC-G02'], 'High', 'Authorization, Negative',
  'Operator anaheim-admin@ is logged in to the Operator app; no Developer Dashboard session.', [
    ...opLogin(),
    { action: 'Check the Operator menu for OCR switches or historical prompts', data: 'N/A', expected: 'No OCR control page or prompt in the Operator app' },
    { action: 'Open the Developer Dashboard OCR URL in the same browser', data: `URL: ${DD}`, expected: 'Redirected to the Developer Dashboard login; no OCR data shown' },
    { action: 'Log in to the Developer Dashboard with the operator credentials', data: 'username: anaheim-admin@softxpertdev.com, password: 12345678', expected: 'Login rejected' },
  ]);
tc('Authentication', '[Mailbox][Authentication] check that user should be sent to login when the session expires during a content search',
  ['REQ-01'], 'Normal', 'Authentication, Negative',
  'H1 processed.', [
    ...mbLogin(),
    { action: 'In a second tab log out of the Mailbox', data: 'N/A', expected: 'Login page shown in the second tab' },
    { action: 'In the first tab search for the keyword', data: 'filter: Mail Content, search: HISTORYOAK', expected: 'No results are shown; the user is redirected to login (API 401)' },
  ]);

// ---------------- API ----------------
const apiPre = `API base ${API}; customer token of ${MAIN} taken from DevTools after login (header Authorization: Bearer <TOKEN>). Search request <SEARCH_REQUEST> captured from the Mailbox content search (PSM-12652).`;
tc('API', '[Mailbox][API] check that the system should return historical OCR matches with Mail ID, PDF and page in the search response',
  ['AC-3.3', 'AC-3.4'], 'High', 'API, Positive', apiPre, [
    ...mbLogin(),
    { action: 'Search CEDARFALL in the UI and copy the request from DevTools', data: 'search: CEDARFALL', expected: '<SEARCH_REQUEST> captured; 200' },
    { action: 'Replay <SEARCH_REQUEST> with the token', data: 'search: CEDARFALL', expected: '200; H-MULTI returned once with 3 matches: (PDF 1, p1), (PDF 2, p2), (PDF 2, p4); Mail ID and item id equal H-MULTI' },
    { action: 'Replay with search HISTORYOAK', data: 'search: HISTORYOAK', expected: '200; H1 with one match (PDF 1, p2)' },
  ]);
tc('API', '[Mailbox][API] check that the system should return 401 for a content search without a token',
  ['AC-7.2'], 'High', 'API, Negative', apiPre, [
    { action: 'Replay <SEARCH_REQUEST> without the Authorization header', data: 'no token', expected: '401; no item data in the body' },
    { action: 'Replay with a logged-out token', data: 'token after logout', expected: '401' },
    { action: 'Replay with a malformed token', data: 'Bearer abc', expected: '401' },
  ]);
tc('API', '[Mailbox][API] check that the system should return 403 for a content search on another account',
  ['AC-7.2'], 'High', 'API, Negative', `${apiPre} Token of qa.psm12670.other@ also captured.`, [
    { action: 'Replay <SEARCH_REQUEST> for account main using the other account\'s token', data: 'account id: <main account id>, token: <OTHER_TOKEN>', expected: '403 (or 404); no H1 data in the body' },
    { action: 'Replay with the main token but the other account id', data: 'account id: <other account id>', expected: '403/404' },
  ]);
tc('API', '[Dashboard][API] check that the system should reject the prompt endpoints for non-Super-Admin tokens',
  ['AC-G02'], 'High', 'API, Negative', `${apiPre} Prompt request <PROMPT_REQUEST> captured from the Developer Dashboard (one-account prompt, Cancelled before confirm where possible).`, [
    { action: 'Replay <PROMPT_REQUEST> without a session/token', data: 'no auth', expected: '401 or redirect to the Developer Dashboard login; no run starts' },
    { action: 'Replay with the customer token', data: 'token: <TOKEN>', expected: '401/403; no run starts' },
    { action: 'Replay with an Operator token', data: 'token: <OPERATOR_TOKEN>', expected: '401/403; no run starts' },
    { action: 'Check the OCR log', data: 'N/A', expected: 'No Historical-lane entries created by these calls' },
  ]);

// ---------------- UI / Responsiveness / Mobile ----------------
tc('UI', '[Mailbox][UI] check that user should see a historical match shown the same way as a new-scan match',
  ['AC-3.3'], 'Normal', 'UI, Positive', 'H1 (historical, HISTORYOAK) and N1 (new lane, NEWLANE) processed.', [
    ...mbLogin(),
    search('HISTORYOAK', 'H1 excerpt row: highlighted keyword, PDF number, page number'),
    search('NEWLANE', 'N1 excerpt row in the same layout, fonts, colours and labels as H1; nothing marks one as "historical"'),
  ]);
tc('Responsiveness', '[Mailbox][Responsiveness] check that user should search and open historical content at tablet and mobile widths',
  ['REQ-02'], 'Low', 'Responsiveness, Positive', 'H-MULTI processed.', [
    ...mbLogin(),
    { action: 'Set the browser width to 768 px and search CEDARFALL', data: 'width: 768, search: CEDARFALL', expected: 'Results and excerpt rows fit the screen without horizontal scroll' },
    { action: 'Set the width to 375 px and repeat', data: 'width: 375', expected: 'Results readable; excerpt text wraps; rows tappable' },
    { action: 'Tap the PDF 2 p4 row', data: 'N/A', expected: 'Viewer opens PDF 2 page 4 and fits the screen' },
  ]);
tc('Mobile view', '[Mobile][Functional] check that the mobile app should show and open historically processed items as before',
  ['AC-7.5'], 'Low', 'Mobile view, Positive', 'iOS app on BrowserStack (or Android device) logged in as account main; H1 and H-MULTI processed.', [
    { action: 'Open the mobile app and log in', data: `email: ${MAIN}, password: 12345678`, expected: 'Inbox shown' },
    { action: 'Open item H1 and view its PDF', data: 'item: H1', expected: 'PDF opens as before; no error, no extra file' },
    { action: 'Open item H-MULTI', data: 'item: H-MULTI', expected: 'Both PDFs listed in the same order; status and folder unchanged' },
  ]);

fs.mkdirSync(STORY, { recursive: true });
fs.writeFileSync(path.join(STORY, 'PSM-12670_cases.json'), JSON.stringify(C, null, 2));
console.log(`${C.length} cases → ${path.join(STORY, 'PSM-12670_cases.json')}`);
