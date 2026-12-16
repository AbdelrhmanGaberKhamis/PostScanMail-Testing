// PSM-12670 RTM data builder: writes 03_RTM/PSM-12670_rtm.json from the cases JSON (+ Zephyr keys once pushed),
// then run: python <qa-test-cycle>/scripts/build_rtm.py <json> <xlsx>
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const STORY = path.join(ROOT, 'releases', 'R95', 'R95 S1', 'PSM-12670 - Make Previously Scanned Mail Content Searchable');
const cases = JSON.parse(fs.readFileSync(path.join(STORY, '02_Test-Cases', 'PSM-12670_cases.json'), 'utf8'));

const keyByName = {};
try {
  const log = JSON.parse(fs.readFileSync(path.join(ROOT, 'zephyr', 'zephyr-log.json'), 'utf8'));
  for (const e of (Array.isArray(log) ? log : log.entries || [])) {
    if (e.action === 'push' && e.story === 'PSM-12670') for (const c of e.created || []) keyByName[c.name] = c.key;
  }
} catch { /* not pushed yet */ }

const R = (id, text, source, priority, extra = {}) => ({ id, text, source, priority, ...extra });
const S = 'Story AC', G = 'Gap Analysis', I = 'Implied';
const requirements = [
  R('AC-1.1', 'Completed Open & Scan items with retained digital content are eligible', S, 'High'),
  R('AC-1.2', 'Eligible content includes directly uploaded PDFs and images', S, 'High'),
  R('AC-1.3', 'Eligible regardless of physical status (Discarded, Shredded, Shipment/Pickup Completed)', S, 'High'),
  R('AC-1.4', 'Items without completed Open & Scan or retained content are excluded', S, 'High'),
  R('AC-1.5', 'Permanently deleted PDFs are not submitted', S, 'High'),
  R('AC-1.6', 'Reopened account: eligible unprocessed PDFs are queued', S, 'High'),
  R('AC-1.7', 'PDFs already indexed for their current version are not reprocessed', S, 'High'),
  R('AC-2.1', 'Eligible historical PDFs are queued automatically, no customer/Operator action', S, 'High'),
  R('AC-2.2', 'Each PDF of a mail item is processed independently', S, 'High'),
  R('AC-2.3', 'Historical PDFs and retries run in a separate lane from new/rescanned PDFs', S, 'High'),
  R('AC-2.4', 'New and rescanned PDFs take priority over historical processing', S, 'Medium',
    { status: 'Partial', note: 'No measurable rule in the story; TC-36 uses the assumed rule "new PDF finishes before queued historical PDFs"' }),
  R('AC-2.5', 'Historical processing does not delay Open & Scan, Rescan or other workflows', S, 'Medium'),
  R('AC-2.6', 'Historical processing does not hurt normal platform performance', S, 'Medium',
    { status: 'Partial', note: 'Only functional timing checks (TC-37); Performance tests not requested and volume is pending technical validation' }),
  R('AC-2.7', 'Original PDF viewable while OCR is pending, running or failed', S, 'Medium'),
  R('AC-3.2', 'Original historical PDFs are preserved separately from searchable versions', S, 'High'),
  R('AC-3.3', 'Text indexed with correct customer, mailbox, Mail ID, PDF and page', S, 'High'),
  R('AC-3.4', 'Multiple matches per item across PDFs and pages', S, 'High'),
  R('AC-3.5', 'Pending/failed/not indexed PDFs return no OCR matches', S, 'Medium'),
  R('AC-3.6', 'Excluded items stay searchable by Sender Name and Mail ID', S, 'Medium'),
  R('AC-4.1', 'Historical failures and retries follow the failure rules (Soft 3 attempts, Hard none)', S, 'High'),
  R('AC-4.2', 'One failed PDF does not block other PDFs', S, 'High'),
  R('AC-4.3', 'Failure/retry records hold no sensitive document content', S, 'High'),
  R('AC-5.1', 'Reopening an account lets its eligible content enter the historical queue', S, 'High'),
  R('AC-5.2', 'Permanently deleted content is not restored or processed after reopening', S, 'Medium'),
  R('AC-7.1', 'OCR text not stored in application logs, monitoring or error reports', S, 'High',
    { status: 'Partial', note: 'Application logs/error reports need a developer grep (TC-46); how QA verifies non-UI security ACs is still open with the PO' }),
  R('AC-7.2', 'Originals, searchable PDFs and text follow access, retention and deletion rules', S, 'High'),
  R('AC-7.3', 'No change to item status, metadata, folders or PDF order', S, 'Medium'),
  R('AC-7.4', 'No Claude AI Summary or unrelated processing triggered', S, 'Medium'),
  R('AC-7.5', 'Manager downloads, O&S email attachments, Mobile and Automations > Specific Sender unchanged', S, 'Medium'),
  R('AC-G01', 'Historical switch is a stop control: Off → current item finishes, no new item; On → nothing resumes until a prompt runs', G, 'High',
    { status: 'Partial', note: 'Prompt run while the switch is Off (TC-32) is assumed — asked the PO on 2026-12-15' }),
  R('AC-G02', 'Migration starts once at release; two prompts (one account / all eligible) show a count and ask for confirmation; Super Admin only', G, 'High'),
  R('AC-G03', 'PDFs scanned while "New scans & rescans" is Off become historical items', G, 'High'),
  R('AC-G04', 'All OCR-supported languages incl. Arabic RTL and mixed-language pages', G, 'Medium'),
  R('AC-G05', 'Account statuses: Active/Suspended/Grace period (± deactivated subscription) included; Closed excluded', G, 'High'),
  R('AC-G06', 'Limit per mail item: under 100 pages and under 40 MB for all content files together', G, 'Medium',
    { status: 'Partial', note: '40 MB definition (MiB vs MB) still with the developers; TC-21 uses 40 × 1,048,576 bytes (assumed)' }),
  R('AC-G07', 'System failures (Foxit unavailable, timeouts) retried up to 3 attempts; Hard never retried', G, 'Medium'),
  R('AC-G08', 'Shredded without saved copy and Returned-to-store items are excluded', G, 'Medium'),
  R('AC-G09', 'Prompts skip Hard and System failures', G, 'Medium'),
  R('REQ-01', 'Expired session during content search redirects to login (401)', I, 'Medium'),
  R('REQ-02', 'Historical results usable at tablet and mobile widths', I, 'Low'),
];

const test_cases = cases.map((c) => ({
  id: c.id, key: keyByName[c.title] || '', title: c.title, type: c.type, labels: c.labels, priority: c.priority, covers: c.covers,
}));

const open_gaps = [
  { id: 'GAP-01', text: 'AC-3.1 searchable text layer: out of scope here, implemented and tested in PSM-12679 (decision 2026-12-13)', priority: 'Low' },
  { id: 'GAP-02', text: 'Prompt run while the Historical switch is Off — asked the PO 2026-12-15 (TC-32 assumed)', priority: 'Medium' },
  { id: 'GAP-03', text: 'Retry delay between attempts — developers to confirm (TC-43, TC-45)', priority: 'Medium' },
  { id: 'GAP-04', text: 'Exact 40 MB definition — developers to confirm (TC-21)', priority: 'Low' },
  { id: 'GAP-05', text: 'Soft/System failures need developer help to simulate on beta (TC-43, TC-45)', priority: 'Medium' },
  { id: 'GAP-06', text: 'Developer Dashboard OCR page (PSM-12901) and prompt endpoint not built yet: names/requests captured at execution', priority: 'Medium' },
];

const out = { story_id: 'PSM-12670', story_title: 'Make Previously Scanned Mail Content Searchable', module: 'Historical OCR', prepared_by: '', requirements, test_cases, open_gaps };
const dir = path.join(STORY, '03_RTM');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'PSM-12670_rtm.json'), JSON.stringify(out, null, 2));
const covered = new Set(cases.flatMap((c) => c.covers));
const ids = new Set(requirements.map((r) => r.id));
console.log('uncovered:', requirements.filter((r) => !covered.has(r.id)).map((r) => r.id).join(', ') || 'none');
console.log('unknown ids in covers:', [...covered].filter((x) => !ids.has(x)).join(', ') || 'none');
