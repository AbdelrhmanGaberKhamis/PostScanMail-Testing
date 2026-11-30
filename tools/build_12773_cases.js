// Builds PSM-12773 (Operator — Sequential Mailbox Number Display) Phase 2 cases JSON.
// Usage: node tools/build_12773_cases.js  → writes <story>/02_Test-Cases/PSM-12773_cases.json
const fs = require('fs');
const path = require('path');

const STORY = path.join(__dirname, '..', 'releases', 'R94', 'R94 S3', 'PSM-12773 - Operator — Sequential Mailbox Number Display', '02_Test-Cases');
const OP = 'https://operatorbeta.postscanmail.com';
const MS = OP + '/settings/mailbox-settings';
const MGR = 'https://managerbeta.postscanmail.com';
const API = 'https://ml-api-beta.maillabs.com/api/v2';
const REG6 = 'https://appbeta.postscanmail.com/registration?plan=9716&store=6&address=1004&expand=true&by_store=true';
const A6 = 'anaheim-admin@softxpertdev.com';
const A920 = 'albuquerque-admin@softxpertdev.com';
const A1146 = 'atlanta-admin@softxpertdev.com';
const NONADMIN = 'qa.psm12419.op@softxpertdev.com';
const COMPONENT = 'Mailbox Settings';
const BASE = 'Beta environment with the PSM-12773 change deployed. Operator admin ' + A6 + ' (store 6 "PostScan Mail", address 1950 W Corporate Way, Anaheim 2, Anaheim, CA 92801) is active. Store 6 original settings: Mailbox Number = Sequential, range 1–2, Default Address Type alias = PMB, Hide mailbox number unchecked — restore them after the test. Store 6 numbers currently held (beta, 2026-11-30): 1–6, 20, 29, 30 (closed, not released), 32, 39, 54 …; free: 7–19, 21–28, 31, 33–38.';
const RULE = 'Rule (AC-G01): shown number = the lowest number, starting from the first range\'s From, that no subscription holds — free numbers inside the ranges first (ascending range order), then above the range; released and never-used numbers count as free; numbers of closed/deactivated subscriptions stay taken until released in Manager.';

const s = (action, data, expected) => ({ action, data: data || 'N/A', expected });
const login = (email = A6, who = 'operator admin') => [
  s('Open the Operator portal login page', 'URL: ' + OP + '/', 'The Operator login page is displayed with Email and Password fields'),
  s('Log in as the ' + who, 'email: ' + email + ', password: 12345678', 'Login succeeds and the Operator home page (Mail → Requests) is displayed; close the 2FA recommendation / feedback popups if shown'),
];
const openMS = () => s('Click Settings in the top menu, then Mailbox Settings in the left menu', 'URL: ' + MS,
  'The Mailbox Settings page is displayed with the sections Mailbox Number (Random / Sequential), Default Address Type (Your Address preview, Hide mailbox number checkbox) and the Save button');
const setRanges = (ranges, extra = '') => s('In Mailbox Number select Sequential, set the range(s) in From / To (use "Add range" for an extra row, delete extra rows) ' + extra + 'and click Save',
  ranges, 'The success message "Mailbox Settings Saved Successfully." is displayed and the ranges stay as entered');
const yourAddr = (num, alias = 'PMB') => s('Look at Default Address Type → Your Address', 'N/A',
  'Your Address shows "1950 W Corporate Way Anaheim 2 ' + alias + ' ' + num + '" on the first line and "Anaheim, CA 92801" on the second line');
const restore = () => s('Restore the store settings and click Save', 'Sequential, range From 1 To 2 (single row), alias PMB, Hide mailbox number unchecked',
  '"Mailbox Settings Saved Successfully." is displayed and the original settings are back');
const dbHeld = (store, nums) => s('(Read-only DB, beta) Confirm which numbers are held in the store', "SELECT mailbox_number, subscription_status FROM account_instore_subscription WHERE instore_id=" + store + " AND mailbox_number IN (" + nums + ")",
  'The result matches the precondition (held numbers present, expected number absent or only in released_mailbox_numbers)');

const cases = [];
const add = (o) => cases.push({ status: 'Draft', component: COMPONENT, ...o, id: 'TC-' + String(cases.length + 1).padStart(2, '0') });

// ---------- Functional: next available number ----------
add({ type: 'Functional', priority: 'High', labels: 'Functional, Positive', covers: ['AC-01', 'AC-G01'],
  title: '[Operator][Functional] check that operator should see the next available mailbox number in Your Address when Sequential is selected and Hide mailbox number is unchecked',
  preconditions: BASE + ' In range 20–25 only 20 is held. ' + RULE,
  steps: [...login(), openMS(), dbHeld(6, "'20','21','22'"), setRanges('Range 1: From 20, To 25', 'with Hide mailbox number unchecked '),
    yourAddr('21'), s('Reload the page (F5) and look at Your Address again', 'N/A', 'Your Address still shows "PMB 21" — the number is not random and is not 20 (held)'), restore()] });

add({ type: 'Functional', priority: 'High', labels: 'Functional, Positive', covers: ['AC-01', 'AC-G01'],
  title: '[Operator][Functional] check that operator should see the lowest free number inside the range when there are gaps between assigned numbers',
  preconditions: BASE + ' In range 1–10 the numbers 1–6 are held and 7–10 are free; in range 18–22 only 20 is held. ' + RULE,
  steps: [...login(), openMS(), setRanges('Range 1: From 1, To 10'), yourAddr('7'),
    setRanges('Range 1: From 18, To 22'), yourAddr('18'), restore()] });

add({ type: 'Functional', priority: 'High', labels: 'Functional, Boundary', covers: ['AC-01'],
  title: '[Operator][Functional] check that operator should see the first number of the range when no number in the range is assigned',
  preconditions: BASE + ' No number in 7–19 is held.',
  steps: [...login(), openMS(), dbHeld(6, "'7','8','9','10','11','12','13','14','15','16','17','18','19'"), setRanges('Range 1: From 7, To 19'), yourAddr('7'), restore()] });

add({ type: 'Functional', priority: 'High', labels: 'Functional, Positive', covers: ['AC-G02'],
  title: '[Operator][Functional] check that operator should see the lowest From value when several ranges exist and none of their numbers is assigned',
  preconditions: BASE + ' No number in 7–15 and 33–38 is held. The higher range is entered first on purpose.',
  steps: [...login(), openMS(), setRanges('Range 1: From 33, To 38; Range 2 ("Add range"): From 7, To 15'),
    s('Look at the order of the saved ranges', 'N/A', 'Both ranges are saved (the page may sort them ascending: 7–15, 33–38)'), yourAddr('7'), restore()] });

add({ type: 'Functional', priority: 'High', labels: 'Functional, Positive', covers: ['AC-G01', 'AC-G02'],
  title: '[Operator][Functional] check that operator should see the first free number of the next range in ascending order when the lower range is full',
  preconditions: BASE + ' Range 1–6 is fully held; 21–28 is free; 7 (above the first range) is also free, but in-range numbers win. ' + RULE,
  steps: [...login(), openMS(), setRanges('Range 1: From 1, To 6; Range 2: From 21, To 28'), yourAddr('21'),
    s('Check that the number shown is not the free number above the first range', 'N/A', 'Your Address does not show 7 (free above range 1–6) because a free number exists inside range 21–28'), restore()] });

add({ type: 'Functional', priority: 'High', labels: 'Functional, Edge', covers: ['AC-G01'],
  title: '[Operator][Functional] check that operator should see a released, unassigned mailbox number when every number in the range is assigned and all numbers up to it are held',
  preconditions: BASE + ' Range 1–2 is full. Two test customers were registered in store 6 for this test (e.g. qa.psm12773.r1@softxpertdev.com and qa.psm12773.r2@softxpertdev.com) and hold 7 and 8, so 1–8 are held. Manager Super Admin login: helmy / 1234. ' + RULE + ' User example: range 102–104 full, 105–900 held, 844 released → 844.',
  steps: [...login(), openMS(), yourAddr('9'),
    s('In a new tab log in to Manager and open the customer holding mailbox 7, then use Release Mailbox Number on its store-6 subscription (close the subscription first if the Manager requires it)', 'URL: ' + MGR + '/; username: helmy, password: 1234; customer qa.psm12773.r1@softxpertdev.com, mailbox 7, store PostScan Mail',
      'Mailbox number 7 is released; (DB) released_mailbox_numbers has a row instore_id=6, mailbox_number=7 and no active subscription holds 7'),
    s('Back in Operator, reload Mailbox Settings and look at Your Address', 'N/A', 'Your Address shows "1950 W Corporate Way Anaheim 2 PMB 7" — the released number, not 9'), restore()] });

add({ type: 'Functional', priority: 'High', labels: 'Functional, Edge', covers: ['AC-G01'],
  title: '[Operator][Functional] check that operator should see the first free number after a full range instead of the highest assigned number + 1',
  preconditions: BASE + ' Range 1–2 is full; 3–6 are held, 7 is free, 20 and higher numbers (highest 747474747) are held. ' + RULE + ' User example: range 102–104 full, 105–900 held, 905/910 held, 940 released → 901 (not 940, not 911).',
  steps: [...login(), openMS(), dbHeld(6, "'1','2','3','4','5','6','7','20'"),
    s('Check Mailbox Number', 'N/A', 'Sequential is selected with the single range From 1 To 2'), yourAddr('7'),
    s('Check the shown number against the other candidates', 'N/A', 'Your Address does not show 1 or 2 (range full), not 20 (held) and not 747474748 (highest + 1)')] });

add({ type: 'Functional', priority: 'High', labels: 'Functional, Edge', covers: ['AC-G01'],
  title: '[Operator][Functional] check that operator should see the lowest free in-range number, not a released number, when both exist',
  preconditions: BASE + ' Mailbox number 7 is released and unassigned (from TC-06 or released in Manager); range 21–28 is free. ' + RULE,
  steps: [...login(), openMS(), s('(Read-only DB, beta) Confirm 7 is released', 'SELECT mailbox_number FROM released_mailbox_numbers WHERE instore_id=6 AND mailbox_number=7', 'One row is returned'),
    setRanges('Range 1: From 21, To 28'), yourAddr('21'),
    s('Check the released number is not shown', 'N/A', 'Your Address does not show 7 — the free in-range number 21 wins over the released number'), restore()] });

add({ type: 'Functional', priority: 'Medium', labels: 'Functional, Edge', covers: ['AC-G01', 'AC-03'],
  title: '[Operator][Functional] check that operator should see the next available number skip a number set manually inside the range',
  preconditions: BASE + ' Manager Super Admin login: helmy / 1234. Range will be 11–15 (all free).',
  steps: [...login(), openMS(), setRanges('Range 1: From 11, To 15'), yourAddr('11'),
    s('In Manager add a customer to store PostScan Mail with a custom mailbox number inside the range', 'URL: ' + MGR + '/; Customers → Add Customer; email: qa.psm12773.m1@softxpertdev.com, first: QA, last: Manual12773, store: PostScan Mail, mailbox number: 11',
      'The customer is created with mailbox number 11 in store 6'),
    s('Back in Operator reload Mailbox Settings and look at Your Address', 'N/A', 'Your Address shows "PMB 12" — the manually set 11 is skipped'), restore()] });

add({ type: 'Functional', priority: 'Medium', labels: 'Functional, Positive', covers: ['AC-01'],
  title: '[Operator][Functional] check that operator should see the same next available number on every reload when no customer is added',
  preconditions: BASE + ' Nobody registers in store 6 during the test.',
  steps: [...login(), openMS(), yourAddr('7'),
    s('Reload the page 5 times (F5) and read Your Address each time', 'N/A', 'Your Address shows "PMB 7" every time (today it shows a random 1 or 2)'),
    s('Navigate to Settings → My Account and back to Mailbox Settings', 'N/A', 'Your Address still shows "PMB 7"')] });

add({ type: 'Functional', priority: 'Medium', labels: 'Functional, Positive', covers: ['AC-01'],
  title: '[Operator][Functional] check that operator should see the correct prefix (#, PMB, Suite, Unit) before the next available number for each Default Address Type alias',
  preconditions: BASE,
  steps: [...login(), openMS(), s('In Default Address Type select PMB and click Save', 'Alias: PMB', 'Your Address shows "1950 W Corporate Way Anaheim 2 PMB 7"'),
    s('Select # and click Save', 'Alias: #', 'Your Address shows "1950 W Corporate Way Anaheim 2 # 7"'),
    s('Select Suite and click Save', 'Alias: Suite', 'Your Address shows "1950 W Corporate Way Anaheim 2 Ste 7"'),
    s('Select Unit and click Save', 'Alias: Unit', 'Your Address shows "1950 W Corporate Way Anaheim 2 Unit 7"'), restore()] });

add({ type: 'Functional', priority: 'Medium', labels: 'Functional, Positive', covers: ['AC-01', 'REQ-01'],
  title: '[Operator][Functional] check that operator should see only their own store\'s next available number when two Sequential stores are compared',
  preconditions: BASE + ' Store 920 (Albuquerque, admin ' + A920 + ') is Sequential with ranges 10–99 and 103–999. Expected value for 920 = lowest free number per the rule, from the DB query in step 6.',
  steps: [...login(), openMS(), yourAddr('7'),
    s('Log out and log in as the store-920 admin, open Mailbox Settings', 'email: ' + A920 + ', password: 12345678; URL: ' + MS, 'Mailbox Settings of store 920 is displayed with ranges 10–99 and 103–999'),
    s('Look at Your Address', 'N/A', 'Your Address shows the Albuquerque address with "PMB <n>" where n is inside 10–99 / 103–999 (or above, per the rule) — never 7 from store 6'),
    s('(Read-only DB, beta) Find the lowest free number of store 920', 'SELECT n FROM (numbers 10..999) WHERE n NOT IN (SELECT mailbox_number FROM account_instore_subscription WHERE instore_id=920) ORDER BY n LIMIT 1 (run as a seq check per range)', 'n equals the number shown in Your Address')] });

// ---------- Functional: assignment unchanged ----------
add({ type: 'Functional', priority: 'High', labels: 'Functional, Positive', covers: ['AC-03', 'AC-01'],
  title: '[Operator][Functional] check that the system should assign the displayed number to the next new customer registered in the store',
  preconditions: BASE + ' Nobody else registers in store 6 during the test.',
  steps: [...login(), openMS(), yourAddr('7'),
    s('In a private window register a new customer through the store-6 signup link and finish payment', 'URL: ' + REG6 + '; email: qa.psm12773.a1@softxpertdev.com, first: QA, last: Assign12773, phone: 2025550173, password: 12345678, test card per beta',
      'Registration completes and the Mailbox opens for the new customer'),
    s('In Operator open Customers and search the new customer', 'Search: qa.psm12773.a1@softxpertdev.com', 'The customer is listed with mailbox number 7 — the number that was displayed'),
    s('(Read-only DB, beta) Check the subscription', "SELECT mailbox_number FROM account_instore_subscription WHERE instore_id=6 ORDER BY id DESC LIMIT 1", 'mailbox_number = 7')] });

add({ type: 'Functional', priority: 'High', labels: 'Functional, Positive', covers: ['AC-01', 'AC-03'],
  title: '[Operator][Functional] check that operator should see the following number after the displayed number is assigned and the page is reloaded',
  preconditions: BASE + ' TC-13 was run: 7 is now held by qa.psm12773.a1@softxpertdev.com; 8 is free.',
  steps: [...login(), openMS(), yourAddr('8'),
    s('Register one more customer through the store-6 signup link', 'URL: ' + REG6 + '; email: qa.psm12773.a2@softxpertdev.com, first: QA, last: Assign12773b, phone: 2025550174', 'The customer gets mailbox number 8'),
    s('Reload Mailbox Settings and look at Your Address', 'N/A', 'Your Address shows "PMB 9"')] });

add({ type: 'Functional', priority: 'High', labels: 'Functional, Regression', covers: ['AC-03'],
  title: '[Operator][Functional] check that the system should keep existing customers\' mailbox numbers unchanged after the range is changed and saved',
  preconditions: BASE + ' Existing customers hold 3, 4 and 6 in store 6.',
  steps: [...login(), s('Open Customers and note the mailbox numbers of three store-6 customers', 'Search: 3, 4, 6', 'The three customers show mailbox numbers 3, 4 and 6'),
    openMS(), setRanges('Range 1: From 100, To 200'),
    s('Open Customers again and search the same three customers', 'Search: 3, 4, 6', 'The customers still have mailbox numbers 3, 4 and 6 — nothing was renumbered'),
    s('(Read-only DB, beta) Compare before/after', "SELECT id, mailbox_number FROM account_instore_subscription WHERE instore_id=6 AND mailbox_number IN ('3','4','6')", 'Same ids and numbers as before the range change'), restore()] });

add({ type: 'Functional', priority: 'Medium', labels: 'Functional, Edge', covers: ['AC-01'],
  title: '[Operator][Functional] check that operator should see an outdated number until reload when another customer takes the displayed number while the page is open',
  preconditions: BASE + ' Mailbox Settings stays open in tab A during the test.',
  steps: [...login(), openMS(), yourAddr('7'),
    s('In a private window register a new store-6 customer', 'URL: ' + REG6 + '; email: qa.psm12773.c1@softxpertdev.com', 'The customer gets mailbox number 7'),
    s('Return to tab A without reloading', 'N/A', 'Your Address still shows "PMB 7" (no live refresh — accepted, the value is a preview)'),
    s('Reload tab A', 'N/A', 'Your Address now shows the next free number "PMB 8"')] });

// ---------- Functional: range changes ----------
add({ type: 'Functional', priority: 'High', labels: 'Functional, Positive', covers: ['AC-05', 'AC-G03'],
  title: '[Operator][Functional] check that operator should see the revalidated next available number after changing the range and clicking Save, without reloading the page',
  preconditions: BASE,
  steps: [...login(), openMS(), yourAddr('7'),
    s('Change the range and click Save (do not reload)', 'Range 1: From 21, To 28', '"Mailbox Settings Saved Successfully." is displayed'),
    yourAddr('21'),
    s('Change the range again and click Save', 'Range 1: From 29, To 35', 'Your Address updates to "PMB 31" (29 and 30 are held by closed, not released subscriptions)'), restore()] });

add({ type: 'Functional', priority: 'Medium', labels: 'Functional, Negative', covers: ['AC-G03'],
  title: '[Operator][Functional] check that operator should see the displayed number unchanged while the range is edited but not yet saved',
  preconditions: BASE,
  steps: [...login(), openMS(), yourAddr('7'),
    s('Change From / To without clicking Save', 'Range 1: From 21, To 28', 'Your Address still shows "PMB 7"'),
    s('Reload the page and leave without saving', 'N/A', 'The range is back to 1–2 and Your Address shows "PMB 7"')] });

add({ type: 'Functional', priority: 'High', labels: 'Functional, Positive', covers: ['AC-05', 'AC-01'],
  title: '[Operator][Functional] check that operator should see the next available number after switching from Random to Sequential and saving',
  preconditions: BASE,
  steps: [...login(), openMS(), s('Select Random, enter the number of digits and click Save', 'Mailbox Number: Random, digits: 5', '"Mailbox Settings Saved Successfully." is displayed; Your Address shows a 5-digit sample number'),
    s('Select Sequential, set the range and click Save', 'Range 1: From 1, To 2', '"Mailbox Settings Saved Successfully." is displayed'),
    yourAddr('7'), restore()] });

add({ type: 'Functional', priority: 'Medium', labels: 'Functional, Negative', covers: ['AC-05'],
  title: '[Operator][Functional] check that operator should not be able to save a range whose From is greater than its To, and the displayed number should stay unchanged',
  preconditions: BASE,
  steps: [...login(), openMS(), yourAddr('7'),
    s('Enter an invalid range', 'Range 1: From 30, To 20', 'The error "Invalid mailbox range." is displayed under the range'),
    s('Click Save', 'N/A', 'Nothing is saved (no success message, or Save is disabled); Your Address still shows "PMB 7"'),
    s('Reload the page', 'N/A', 'The range is still 1–2 and Your Address shows "PMB 7"')] });

add({ type: 'Functional', priority: 'Medium', labels: 'Functional, Negative', covers: ['AC-05'],
  title: '[Operator][Functional] check that operator should not be able to save overlapping ranges, and the displayed number should stay unchanged',
  preconditions: BASE,
  steps: [...login(), openMS(), yourAddr('7'),
    s('Enter two overlapping ranges', 'Range 1: From 7, To 20; Range 2: From 15, To 30', 'The error "Mailbox range is overlapping." is displayed'),
    s('Click Save', 'N/A', 'Nothing is saved; Your Address still shows "PMB 7"'),
    s('Reload the page', 'N/A', 'Only range 1–2 is saved and Your Address shows "PMB 7"')] });

// ---------- Hide + Random ----------
add({ type: 'Functional', priority: 'High', labels: 'Functional, Positive', covers: ['AC-02', 'AC-G04'],
  title: '[Operator][Functional] check that operator should not see the mailbox number or its prefix in Your Address when Hide mailbox number is checked',
  preconditions: BASE,
  steps: [...login(), openMS(), yourAddr('7'),
    s('Check Hide mailbox number (do not save)', 'Hide mailbox number: checked', 'Your Address immediately shows "1950 W Corporate Way Anaheim 2" with no "PMB" and no number; the second line "Anaheim, CA 92801" is unchanged'),
    s('Inspect the Your Address block (DevTools)', 'Selector: .your-address', 'No element contains the text "PMB" or "7"'), restore()] });

add({ type: 'Functional', priority: 'Medium', labels: 'Functional, Positive', covers: ['AC-02', 'AC-G04'],
  title: '[Operator][Functional] check that operator should see the prefix and the next available number again when Hide mailbox number is unchecked',
  preconditions: BASE,
  steps: [...login(), openMS(), s('Check Hide mailbox number', 'checked', 'Prefix and number disappear from Your Address'),
    s('Uncheck Hide mailbox number', 'unchecked', 'Your Address shows "1950 W Corporate Way Anaheim 2 PMB 7" again (the next available number, not a new random value)')] });

add({ type: 'Functional', priority: 'Medium', labels: 'Functional, Positive', covers: ['AC-02'],
  title: '[Operator][Functional] check that operator should keep the mailbox number hidden after saving with Hide mailbox number checked and reloading',
  preconditions: BASE,
  steps: [...login(), openMS(), s('Check Hide mailbox number and click Save', 'checked', '"Mailbox Settings Saved Successfully." is displayed'),
    s('Reload the page', 'N/A', 'Hide mailbox number is still checked and Your Address shows no prefix and no number'),
    s('(API) Read the store settings', 'GET ' + API + '/stores/6?with_extra_details=1&with_main_address=1 (operator token)', '200; show_mailbox_number = 0'), restore()] });

add({ type: 'Functional', priority: 'High', labels: 'Functional, Regression', covers: ['AC-04'],
  title: '[Operator][Functional] check that operator should see the Random display unchanged (a sample number with the configured Mailbox Length digits) when Random is selected',
  preconditions: BASE,
  steps: [...login(), openMS(), s('Select Random, enter the number of digits and click Save', 'Random, digits: 4', '"Mailbox Settings Saved Successfully." is displayed'),
    s('Look at Your Address', 'N/A', 'Your Address shows "1950 W Corporate Way Anaheim 2 PMB <n>" where n has exactly 4 digits (1000–9999)'),
    s('Reload the page 3 times', 'N/A', 'Each time a 4-digit sample number is shown (it may differ each time, as before the change)'), restore()] });

add({ type: 'Functional', priority: 'Medium', labels: 'Functional, Regression', covers: ['AC-04', 'AC-G04'],
  title: '[Operator][Functional] check that operator should not see the mailbox number when Random is selected and Hide mailbox number is checked',
  preconditions: BASE,
  steps: [...login(), openMS(), s('Select Random (digits 4) and click Save', 'Random, digits: 4', 'Your Address shows a 4-digit sample number'),
    s('Check Hide mailbox number', 'checked', 'Your Address shows no prefix and no number'), restore()] });

add({ type: 'Functional', priority: 'Medium', labels: 'Functional, Regression', covers: ['AC-03', 'AC-04'],
  title: '[Operator][Functional] check that the system should still assign a random number of the configured length to a new customer when Random is selected',
  preconditions: BASE,
  steps: [...login(), openMS(), s('Select Random, digits 5, click Save', 'Random, digits: 5', '"Mailbox Settings Saved Successfully." is displayed'),
    s('Register a new store-6 customer', 'URL: ' + REG6 + '; email: qa.psm12773.rnd@softxpertdev.com', 'Registration completes'),
    s('Search the customer in Operator → Customers', 'Search: qa.psm12773.rnd@softxpertdev.com', 'The customer has a 5-digit mailbox number not used by any other store-6 subscription'), restore()] });

// ---------- Authorization / Authentication ----------
add({ type: 'Authorization', priority: 'Medium', labels: 'Authorization, Positive', covers: ['REQ-01'],
  title: '[Operator][Authorization] check that a non-admin operator should see the same next available number as the admin in Mailbox Settings',
  preconditions: BASE + ' Non-admin operator ' + NONADMIN + ' belongs to store 6.',
  steps: [...login(NONADMIN, 'non-admin operator'), s('Open Settings → Mailbox Settings', 'URL: ' + MS, 'The page opens (or the menu entry is hidden / read-only — record which)'),
    s('Look at Your Address', 'N/A', 'Your Address shows "PMB 7" — the same value the admin sees')] });

add({ type: 'Authentication', priority: 'High', labels: 'Authentication, Negative', covers: ['REQ-02'],
  title: '[Operator][Authentication] check that the system should redirect to the login page when Mailbox Settings is opened without a session',
  preconditions: 'Beta environment with the PSM-12773 change deployed. Browser has no Operator session (private window).',
  steps: [s('Open the Mailbox Settings URL directly', 'URL: ' + MS, 'The Operator login page is displayed; no store data or Your Address is shown'),
    s('Check the network calls', 'DevTools → Network', 'Store settings requests return 401 (or are not sent)'),
    s('Log in', 'email: ' + A6 + ', password: 12345678', 'Login succeeds; opening Mailbox Settings shows "PMB 7"')] });

add({ type: 'Authentication', priority: 'Medium', labels: 'Authentication, Negative', covers: ['REQ-02'],
  title: '[Operator][Authentication] check that the system should redirect to the login page when the session expires on Mailbox Settings',
  preconditions: BASE,
  steps: [...login(), openMS(), s('Expire the session: replace the token in Local Storage with an invalid value and reload', 'DevTools → Application → Local Storage → token = "expired"', 'GET /operators/actions/me returns 401 and the Operator login page is displayed'),
    s('Log in again', 'email: ' + A6 + ', password: 12345678', 'Mailbox Settings can be opened again and shows "PMB 7"')] });

// ---------- API ----------
add({ type: 'API', priority: 'High', labels: 'API, Positive', covers: ['AC-01', 'AC-G01'],
  title: '[Operator][API] check that the system should return the next available mailbox number for the operator\'s store in the settings response',
  preconditions: BASE + ' Operator token from POST ' + API + '/operators/actions/auth. The exact field/endpoint carrying the next number is taken from the dev technical document (PSM-12774) or the page\'s network call.',
  steps: [s('Get an operator token', 'POST ' + API + '/operators/actions/auth; body {"email":"' + A6 + '","password":"12345678","rememberMe":true}', '200; data contains the token'),
    s('Call the request the Mailbox Settings page uses to get the next number', 'GET ' + API + '/stores/6?... (or the new next-number endpoint); Authorization: Bearer <token>', '200; the next available number = 7'),
    s('Change the range via API to 21–28 and call it again', 'POST ' + API + '/stores/6 form-data _method=PUT, is_mailbox_sequential=1, mailbox_ranges_from[]=21, mailbox_ranges_to[]=28', '200; the next available number = 21'),
    s('Restore the range', 'POST /stores/6 _method=PUT, is_mailbox_sequential=1, mailbox_ranges_from[]=1, mailbox_ranges_to[]=2', '200; next available number = 7')] });

add({ type: 'API', priority: 'Medium', labels: 'API, Positive', covers: ['AC-05'],
  title: '[Operator][API] check that the system should return the revalidated next number after the ranges are updated with POST /stores/{id}',
  preconditions: BASE + ' Operator token for ' + A6 + '.',
  steps: [s('Update ranges to two ranges', 'POST ' + API + '/stores/6 form-data _method=PUT, is_mailbox_sequential=1, mailbox_ranges_from[]=1, mailbox_ranges_from[]=21, mailbox_ranges_to[]=6, mailbox_ranges_to[]=28', '200; status 1; store_mailbox_number_ranges = [1–6, 21–28]'),
    s('Read the next number', 'Same request as TC-31 step 2', 'next available number = 21'),
    s('Send an overlapping range', 'mailbox_ranges_from[]=7,15; mailbox_ranges_to[]=20,30', '422 with a validation error; ranges unchanged'),
    s('Restore range 1–2', 'mailbox_ranges_from[]=1, mailbox_ranges_to[]=2', '200; next available number = 7')] });

add({ type: 'API', priority: 'Medium', labels: 'API, Edge', covers: ['AC-03'],
  title: '[Operator][API] check that the system should not reserve or change any number or range when the next available number is read',
  preconditions: BASE + ' Operator token for ' + A6 + '.',
  steps: [s('Read the next number 5 times', 'Same request as TC-31 step 2, 5 calls', 'Every call returns 7'),
    s('(Read-only DB, beta) Check reservations', 'SELECT * FROM released_mailbox_numbers WHERE instore_id=6 AND reserved_by_id IS NOT NULL', 'No new reservation row was created by the reads'),
    s('(Read-only DB, beta) Check ranges and subscriptions', 'SELECT * FROM instore_mailbox_number_ranges WHERE instore_id=6; SELECT COUNT(*) FROM account_instore_subscription WHERE instore_id=6', 'Range still 1–2; subscription count unchanged')] });

add({ type: 'API', priority: 'High', labels: 'API, Negative', covers: ['REQ-02'],
  title: '[Operator][API] check that the system should return 401 when the store settings API is called without a token',
  preconditions: 'Beta environment with the PSM-12773 change deployed.',
  steps: [s('Call the store settings without Authorization', 'GET ' + API + '/stores/6?with_extra_details=1', '401; no store data in the body'),
    s('Call it with an invalid token', 'Authorization: Bearer invalid', '401'),
    s('Call the next-number request (TC-31) without a token', 'No Authorization header', '401; no mailbox number returned'),
    s('Try to change the range without a token', 'POST ' + API + '/stores/6 _method=PUT, mailbox_ranges_from[]=21, mailbox_ranges_to[]=28', '401; range unchanged (still 1–2)')] });

add({ type: 'API', priority: 'High', labels: 'API, Negative', covers: ['REQ-01'],
  title: '[Operator][API] check that the system should return 403 when an operator requests another store\'s settings',
  preconditions: 'Beta environment with the PSM-12773 change deployed. Operator ' + A6 + ' (store 6) and ' + A920 + ' (store 920).',
  steps: [s('Get a token for the store-6 admin', 'POST ' + API + '/operators/actions/auth (' + A6 + ')', '200'),
    s('Read store 920 settings with the store-6 token', 'GET ' + API + '/stores/920?with_extra_details=1', '403 "Unauthorized access"; no next number of store 920'),
    s('Change store 920 ranges with the store-6 token', 'POST ' + API + '/stores/920 _method=PUT, mailbox_ranges_from[]=1, mailbox_ranges_to[]=5', '403; store 920 ranges stay 10–99, 103–999'),
    s('Call the next-number request for store 920 with the store-6 token', 'TC-31 request with store 920', '403')] });

// ---------- Responsive / Mobile ----------
add({ type: 'Responsiveness', priority: 'Low', labels: 'Responsiveness, Positive', covers: ['REQ-03'],
  title: '[Operator][Responsiveness] check that operator should see the full Your Address block without overflow at tablet width (768 px)',
  preconditions: BASE,
  steps: [...login(), s('Set the browser width to 768 px (DevTools device toolbar) and open Mailbox Settings', 'Viewport 768 x 1024; URL: ' + MS, 'The page fits the width without horizontal scrolling'),
    s('Look at Your Address', 'N/A', '"1950 W Corporate Way Anaheim 2 PMB 7" is fully visible (wraps if needed, no clipped text)')] });

add({ type: 'Mobile view', priority: 'Low', labels: 'Mobile view, Positive', covers: ['REQ-03'],
  title: '[Operator][Mobile view] check that operator should see the Your Address block readable at mobile width (375 px)',
  preconditions: BASE,
  steps: [...login(), s('Set the browser width to 375 px and open Mailbox Settings', 'Viewport 375 x 812 (iPhone X); URL: ' + MS, 'The page is usable; Random / Sequential radios and range fields are reachable'),
    s('Look at Your Address and toggle Hide mailbox number', 'N/A', 'The address with "PMB 7" is readable without overlap; toggling Hide removes and restores prefix + number')] });

// ---------- Added after rule confirmation ----------
add({ type: 'Functional', priority: 'Medium', labels: 'Functional, Edge', covers: ['AC-G01'],
  title: '[Operator][Functional] check that operator should not see the number of a closed subscription that was not released',
  preconditions: BASE + ' 29 and 30 are held by closed (status 4) store-6 subscriptions that were NOT released; 31 is free. ' + RULE,
  steps: [...login(), openMS(), dbHeld(6, "'29','30','31'"), setRanges('Range 1: From 29, To 35'), yourAddr('31'),
    s('Check the closed numbers are not offered', 'N/A', 'Your Address does not show 29 or 30'), restore()] });

fs.mkdirSync(STORY, { recursive: true });
fs.writeFileSync(path.join(STORY, 'PSM-12773_cases.json'), JSON.stringify(cases, null, 2));
console.log('cases:', cases.length);
