// PSM-12679 RTM data builder: writes 03_RTM/PSM-12679_rtm.json from the cases JSON (+ Zephyr keys once pushed),
// then run: python <qa-test-cycle>/scripts/build_rtm.py <json> <xlsx>
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const STORY = path.join(ROOT, 'releases', 'R95', 'R95 S1', 'PSM-12679 - Download Scanned Mail PDFs with Searchable Text');
const cases = JSON.parse(fs.readFileSync(path.join(STORY, '02_Test-Cases', 'PSM-12679_cases.json'), 'utf8'));

const keyByName = {};
try {
  const log = JSON.parse(fs.readFileSync(path.join(ROOT, 'zephyr', 'zephyr-log.json'), 'utf8'));
  for (const e of (Array.isArray(log) ? log : log.entries || [])) {
    if (e.action === 'push' && e.story === 'PSM-12679') for (const c of e.created || []) keyByName[c.name] = c.key;
  }
} catch { /* not pushed yet */ }

const R = (id, text, source, priority, extra = {}) => ({ id, text, source, priority, ...extra });
const requirements = [
  R('AC-1.1', 'Download dialog offers "Download searchable PDF" and "Download original" when a searchable PDF exists', 'Story AC', 'High'),
  R('AC-1.2', '"Download searchable PDF" downloads the correct OCR-processed PDF', 'Story AC', 'High'),
  R('AC-1.3', 'Text of the searchable PDF can be searched, selected and copied in a compatible reader', 'Story AC', 'High'),
  R('AC-1.4', 'Searchable PDF keeps the original appearance, images, page order and quality', 'Story AC', 'High'),
  R('AC-1.5', 'Downloading either version does not change the original PDF or the mail item information', 'Story AC', 'High'),
  R('AC-1.6', 'Existing PDF download naming stays unchanged (plus the _searchable suffix, AC-G06)', 'Story AC', 'Medium'),
  R('AC-1.7', '"Download original" downloads the PDF as scanned, without searchable text', 'Story AC', 'High'),
  R('AC-1.8', 'The last chosen version is remembered per user, not per account', 'Story AC', 'High',
    { status: 'Partial', note: 'Where it is stored (server or browser) is still with the developers; TC-23 and TC-60 depend on it' }),
  R('AC-2.1', 'Searchable option shown only when a successfully generated searchable version exists', 'Story AC', 'High'),
  R('AC-2.2', 'Option hidden when the mail item has no extracted text', 'Story AC', 'High'),
  R('AC-2.2.1', 'Option available when some files of a multi-file item succeeded and some did not', 'Story AC', 'High'),
  R('AC-2.3', 'Existing searchable PDFs stay downloadable when OCR processing is disabled', 'Story AC', 'High'),
  R('AC-2.4', 'Disabling OCR does not remove already generated searchable PDFs', 'Story AC', 'High'),
  R('AC-2.5', 'PDFs without a searchable version never show the option, OCR on or off', 'Story AC', 'High'),
  R('AC-2.6', 'The existing Download stays available for originals regardless of OCR status', 'Story AC', 'High'),
  R('AC-2.7', 'Downloading either version does not start or retry OCR', 'Story AC', 'High'),
  R('AC-3.1', 'Excluded large items without a searchable version show only the original Download', 'Story AC', 'Medium'),
  R('AC-3.2', 'Original download of large items unchanged', 'Story AC', 'Medium'),
  R('AC-4.1', 'Multi-PDF items: original or available searchable version can be downloaded', 'Story AC', 'High'),
  R('AC-4.2', 'Each searchable download returns the PDF of the selected item', 'Story AC', 'High'),
  R('AC-4.3', 'After a content Rescan the previous searchable version is no longer available', 'Story AC', 'High'),
  R('AC-4.4', 'Replacement original is downloadable while OCR is pending or unsuccessful', 'Story AC', 'High'),
  R('AC-4.5', 'Searchable download for the replacement only after successful OCR', 'Story AC', 'High'),
  R('AC-4.6', 'Replacing one PDF does not affect the other PDFs of the item', 'Story AC', 'Medium'),
  R('AC-4.7', 'Bulk / combined download keeps using original PDFs', 'Story AC', 'High'),
  R('AC-5.1', 'Searchable download available for processed historical PDFs', 'Story AC', 'High'),
  R('AC-5.2', 'Historical PDFs without a searchable version keep the original Download', 'Story AC', 'Medium'),
  R('AC-5.3', 'Retained historical content downloadable for discarded, shipped or picked-up items', 'Story AC', 'Medium'),
  R('AC-5.4', 'Historical items need no new Open & Scan for a searchable PDF', 'Story AC', 'High'),
  R('AC-6.1', 'Manager downloads keep using the original PDF', 'Story AC', 'High'),
  R('AC-6.2', 'Open & Scan email attachments keep using the original PDF', 'Story AC', 'High'),
  R('AC-6.3', 'No searchable option added to Manager downloads', 'Story AC', 'High'),
  R('AC-6.4', 'Manager download and Open & Scan email workflows unchanged', 'Story AC', 'Medium'),
  R('AC-7.1', 'Customers download only PDFs they are authorized to access', 'Story AC', 'High'),
  R('AC-7.2', 'Permissions validated on every request for either version', 'Story AC', 'High'),
  R('AC-7.3', 'Changing links or document references does not give access to other PDFs', 'Story AC', 'High'),
  R('AC-7.4', 'Deleted PDFs and accounts closed with data deletion cannot be downloaded through old links', 'Story AC', 'High'),
  R('AC-7.5', 'Download does not trigger OCR, AI Summary or other processing', 'Story AC', 'High'),
  R('AC-7.6', 'PDF viewing, Open & Scan, Rescan, Mobile and Automations > Specific Sender unaffected', 'Story AC', 'Medium'),
  R('AC-7.7', 'No searchable download for HIPAA subscriptions in remote login by a non-admin Manager', 'Story AC', 'High'),
  R('AC-N1', 'No version selected at first; the choice is remembered after a completed download (story note)', 'Story AC', 'High',
    { status: 'Partial', note: 'Download button state with no version selected asked in Jira comment 63015 (TC-03 expects disabled)' }),
  R('AC-N2', 'Version is chosen first; cover choice only for Original, no cover for Searchable (story note)', 'Story AC', 'High'),
  R('AC-G01', 'After successful OCR (new, rescanned, historical PDFs and images) a searchable version is created and stored next to the original (PO 63007)', 'Gap Analysis', 'High'),
  R('AC-G02', 'With Searchable selected the cover options are disabled and the file has no cover page, also via the API (PO-3)', 'Gap Analysis', 'High',
    { status: 'Partial', note: 'Return of the last cover choice when switching back to Original (TC-06) is an assumption (Q-09)' }),
  R('AC-G03', 'Partly processed item: one download with searchable versions of processed PDFs + originals of the rest (Q-17)', 'Gap Analysis', 'High'),
  R('AC-G04', 'HIPAA: only non-admin Managers lose the searchable download; admin Managers keep it; Operators in remote login only for their own store (Q-06)', 'Gap Analysis', 'High'),
  R('AC-G05', 'Remembered Searchable falls back to Original for an item without one; the saved choice is kept (PO 63007)', 'Gap Analysis', 'High'),
  R('AC-G06', 'Searchable file name gets the "_searchable" suffix; existing naming otherwise (PO 63007)', 'Gap Analysis', 'Medium'),
  R('AC-G07', 'Option labels are the story labels "Download searchable PDF" / "Download original" (PO 63007)', 'Gap Analysis', 'Medium'),
  R('AC-G08', 'Dialog layout per Figma node 12864-117373: "1 PDF version" then "2 Cover image" (PO 63007)', 'Gap Analysis', 'Medium'),
];

const test_cases = cases.map((c) => ({
  id: c.id, key: keyByName[c.title] || '', title: c.title, type: c.type, labels: c.labels, priority: c.priority, covers: c.covers,
}));

const open_gaps = [
  { id: 'GAP-01', text: 'Download PDF button state while no version is selected (Jira 63015; TC-03 expects disabled)', priority: 'Medium' },
  { id: 'GAP-02', text: '"Include AI Summary" in the new dialog together with the searchable PDF — in scope? (Jira 63015; not covered)', priority: 'Medium' },
  { id: 'GAP-03', text: 'Where the remembered version is stored — server or browser (developers; TC-23, TC-60)', priority: 'Medium' },
  { id: 'GAP-04', text: 'Q-09: last cover choice returns when switching back to Original (TC-06 written on this assumption)', priority: 'Low' },
  { id: 'GAP-05', text: 'Download endpoint not known yet: API cases use <DOWNLOAD_REQUEST> captured at execution', priority: 'Low' },
];

const out = { story_id: 'PSM-12679', story_title: 'Download Scanned Mail PDFs with Searchable Text', module: 'Download PDF', prepared_by: '', requirements, test_cases, open_gaps };
const dir = path.join(STORY, '03_RTM');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'PSM-12679_rtm.json'), JSON.stringify(out, null, 2));
const covered = new Set(cases.flatMap((c) => c.covers));
const ids = new Set(requirements.map((r) => r.id));
console.log('uncovered:', requirements.filter((r) => !covered.has(r.id)).map((r) => r.id).join(', ') || 'none');
console.log('unknown ids in covers:', [...covered].filter((x) => !ids.has(x)).join(', ') || 'none');
