// Builds PSM-12791 (Operator - Disable Print Customer Label) Phase 2 cases JSON.
// Usage: node tools/build_12791_cases.js  → writes <story>/02_Test-Cases/PSM-12791_cases.json
const fs = require('fs');
const path = require('path');

const STORY = path.join(__dirname, '..', 'releases', 'R94', 'R94 S3', 'PSM-12791 - Operator - Disable Print Customer Label', '02_Test-Cases');
const OP = 'https://operatorbeta.postscanmail.com';
const API = 'https://ml-api-beta.maillabs.com/api/v2';
const CREDS = 'URL: ' + OP + '/; email: anaheim-admin@softxpertdev.com, password: 12345678';
const ACTIVE = { name: 'QA Single12734', acct: '236217', mb: '25533' };
const CLOSED = { name: 'QA Close12734', acct: '159797', mb: '41922' };
const INVITED = { name: 'QA A6PSM12534', acct: '160892', mb: '14913' };
const BUSINESS = { name: 'Abdelrhman Is1 Testing1', acct: '900386', mb: '19172' };
const COMPONENT = 'Customer Details';
const PRE = 'Beta environment with the PSM-12791 change deployed. Operator admin anaheim-admin@softxpertdev.com (Anaheim store, service site 101) is active.';

const s = (action, data, expected) => ({ action, data: data || 'N/A', expected });
const login = (creds = CREDS, who = 'operator admin') => [
  s('Open the Operator portal login page', 'URL: ' + OP + '/', 'The Operator login page is displayed with Email and Password fields'),
  s('Log in as the ' + who, creds.replace(/^URL: [^;]+; /, ''), 'Login succeeds and the Operator home page (Mail → Requests) is displayed; close the 2FA recommendation / feedback popups if shown'),
];
const openCustomer = (c) => [
  s('Click Customers in the top menu', 'N/A', 'The Customers list is displayed with the Search field, Status and HIPAA Status filters'),
  s('Search the customer in the Search field and click the customer row', 'Search: ' + c.mb + ' (' + c.name + ')', 'The customer details page opens at ' + OP + '/customers/' + c.acct + ' with the Profile tab selected'),
];
const noIcon = (c) => s('Look at the page header to the right of the customer name', 'N/A',
  'The header shows only the customer name "' + c.name + '"; no printer icon (printing.png) is displayed next to it');

const cases = [];
const add = (o) => cases.push({ status: 'Draft', component: COMPONENT, ...o, id: 'TC-' + String(cases.length + 1).padStart(2, '0') });

// ---------- UI / Functional ----------
add({ covers: ['AC-01'], type: 'UI', priority: 'High', labels: 'UI, Positive',
  title: '[Operator][UI] check that operator should not see the printer icon beside the customer name on the customer details page',
  preconditions: PRE + ' Active customer ' + ACTIVE.name + ' (account #' + ACTIVE.acct + ', mailbox ' + ACTIVE.mb + ') exists in the Anaheim store.',
  steps: [...login(), ...openCustomer(ACTIVE), noIcon(ACTIVE),
    s('Hover over the area right of the customer name and inspect it with browser DevTools (Elements)', 'Selector: img.printer / img[src*="printing.png"]',
      'The cursor does not change to a pointer and no element img.printer or img[src*="printing.png"] exists in the page header')] });

add({ covers: ['AC-02'], type: 'Functional', priority: 'High', labels: 'Functional, Negative',
  title: '[Operator][Functional] check that operator should not be able to open the Print Customer Label dialog from the customer details page',
  preconditions: PRE + ' Active customer ' + ACTIVE.name + ' (account #' + ACTIVE.acct + ', mailbox ' + ACTIVE.mb + ') exists in the Anaheim store.',
  steps: [...login(), ...openCustomer(ACTIVE),
    s('Click the customer name and the empty area to its right in the page header', 'N/A', 'Nothing opens; no "Print Customer Label" dialog is displayed'),
    s('Press Tab repeatedly from the "< Customers" back link through the header and press Enter on each focused element in the header', 'N/A', 'Focus moves from the back link to the tabs (Profile, Billing, Users, Notes, Subscription); no print control receives focus and no "Print Customer Label" dialog opens'),
    s('Search the whole page for the text "Print Customer Label" (Ctrl+F)', 'Text: Print Customer Label', '0 matches on the page')] });

add({ covers: ['AC-01'], type: 'UI', priority: 'Normal', labels: 'UI, Positive',
  title: '[Operator][UI] check that operator should not see the printer icon on any customer details tab (Profile, Billing, Users, Notes, Subscription)',
  preconditions: PRE + ' Active customer ' + ACTIVE.name + ' (account #' + ACTIVE.acct + ') exists in the Anaheim store.',
  steps: [...login(), ...openCustomer(ACTIVE), noIcon(ACTIVE),
    s('Click the Billing tab and look at the header', 'N/A', 'The Billing tab content loads; the header shows the customer name with no printer icon'),
    s('Click the Users tab and look at the header', 'N/A', 'The Users tab content loads; no printer icon in the header'),
    s('Click the Notes tab and look at the header', 'N/A', 'The Notes tab content loads; no printer icon in the header'),
    s('Click the Subscription tab and look at the header', 'N/A', 'The Subscription tab content loads; no printer icon in the header'),
    s('Click the Profile tab again', 'N/A', 'The Profile tab content loads; no printer icon in the header')] });

add({ covers: ['AC-01', 'AC-G01'], type: 'Functional', priority: 'High', labels: 'Functional, Positive',
  title: '[Operator][Functional] check that operator should not see the printer icon for Active, Invited and Closed customers',
  preconditions: PRE + ' Customers in the Anaheim store: Active ' + ACTIVE.name + ' (#' + ACTIVE.acct + ', mailbox ' + ACTIVE.mb + '), Invited ' + INVITED.name + ' (#' + INVITED.acct + ', mailbox ' + INVITED.mb + '), Closed ' + CLOSED.name + ' (#' + CLOSED.acct + ', mailbox ' + CLOSED.mb + ').',
  steps: [...login(),
    s('Click Customers, set the Status filter to Active and open the Active customer', 'Search: ' + ACTIVE.mb, 'The details page of ' + ACTIVE.name + ' opens with Status Active; no printer icon next to the name'),
    s('Go back to Customers, set the Status filter to Invited and open the Invited customer', 'Search: ' + INVITED.mb, 'The details page of ' + INVITED.name + ' opens with Status Invited; no printer icon next to the name'),
    s('Go back to Customers, set the Status filter to Closed and open the Closed customer', 'Search: ' + CLOSED.mb, 'The details page of ' + CLOSED.name + ' opens with Status Closed; no printer icon next to the name'),
    s('Repeat for one customer of every other status available in the Status filter (e.g. Suspended / Pending), if any exist', 'Status filter: each remaining value', 'No customer details page shows the printer icon, whatever the status')] });

add({ covers: ['AC-01', 'AC-G01'], type: 'Functional', priority: 'Normal', labels: 'Functional, Positive',
  title: '[Operator][Functional] check that operator should not see the printer icon for Individual and Business customer accounts',
  preconditions: PRE + ' Individual customer ' + ACTIVE.name + ' (#' + ACTIVE.acct + ') and Business customer ' + BUSINESS.name + ' (business name "aa", #' + BUSINESS.acct + ', mailbox ' + BUSINESS.mb + ') exist in the Anaheim store.',
  steps: [...login(), ...openCustomer(ACTIVE),
    s('Check the Account card Type and the header', 'N/A', 'Type = Individual; no printer icon next to the customer name'),
    s('Go back to Customers and open the Business customer', 'Search: ' + BUSINESS.mb, 'The details page of ' + BUSINESS.name + ' opens at ' + OP + '/customers/' + BUSINESS.acct),
    s('Check the Account card Type and the header', 'N/A', 'Type = Business; no printer icon next to the customer name')] });

add({ covers: ['REQ-01'], type: 'UI', priority: 'Normal', labels: 'UI, Positive',
  title: '[Operator][UI] check that the system should keep the customer name header position and style with no empty gap after the icon removal',
  preconditions: PRE + ' Active customer ' + ACTIVE.name + ' (#' + ACTIVE.acct + ') exists. Desktop browser at 1600×1000.',
  steps: [...login(), ...openCustomer(ACTIVE),
    s('Compare the header with another customer page header style (e.g. Customers page title)', 'N/A', 'The customer name keeps its font, size, weight and left alignment under the "< Customers" back link'),
    s('Check the space to the right of the customer name', 'N/A', 'No empty clickable placeholder, broken image, border or extra spacing where the printer icon used to be'),
    s('Check the tabs row and the Add Recipient / Remote Login / Close Account buttons below the header', 'N/A', 'Tabs and buttons keep their position; nothing shifts or overlaps')] });

add({ covers: ['REQ-02'], type: 'Functional', priority: 'Normal', labels: 'Functional, Regression',
  title: '[Operator][Functional] check that operator should still use the other customer details actions (Add Recipient, Remote Login, Mailbox save, tabs) after the icon removal',
  preconditions: PRE + ' Active customer ' + ACTIVE.name + ' (#' + ACTIVE.acct + ', mailbox ' + ACTIVE.mb + ') exists.',
  steps: [...login(), ...openCustomer(ACTIVE),
    s('Check the Account card values', 'N/A', 'Account # ' + ACTIVE.acct + ', Name ' + ACTIVE.name + ', Status Active, Plan, Plan Type, Type and Source are displayed'),
    s('Click Add Recipient, then Cancel / close the dialog', 'N/A', 'The Add Recipient dialog opens and closes without errors'),
    s('Click Remote Login', 'N/A', 'A new tab opens the customer Mailbox (appbeta) in a remote session; close that tab'),
    s('Click the ✓ next to the Mailbox field without changing the value', 'Mailbox: ' + ACTIVE.mb, 'The mailbox number stays ' + ACTIVE.mb + ' and no error is shown'),
    s('Open each tab (Billing, Users, Notes, Subscription)', 'N/A', 'Each tab loads its content without console or API errors')] });

add({ covers: ['AC-02'], type: 'Functional', priority: 'Normal', labels: 'Functional, Edge',
  title: '[Operator][Functional] check that operator should not reach the Print Customer Label dialog through page refresh, browser Back/Forward or a direct customer URL',
  preconditions: PRE + ' Active customer ' + ACTIVE.name + ' (#' + ACTIVE.acct + ') exists.',
  steps: [...login(),
    s('Open the customer details URL directly in the address bar', 'URL: ' + OP + '/customers/' + ACTIVE.acct, 'The details page of ' + ACTIVE.name + ' opens; no printer icon and no Print Customer Label dialog'),
    s('Press F5 to refresh the page', 'N/A', 'The page reloads with no printer icon and no dialog'),
    s('Click Billing, then press browser Back and Forward', 'N/A', 'Navigation between Profile and Billing works; no printer icon and no dialog at any point'),
    s('Open the URL with print-like suffixes', 'URLs: ' + OP + '/customers/' + ACTIVE.acct + '/print; ' + OP + '/customers/' + ACTIVE.acct + '?print=1', 'Neither URL opens a Print Customer Label dialog (Not Found page or the normal details page without the icon)')] });

add({ covers: ['AC-02'], type: 'Functional', priority: 'Normal', labels: 'Functional, Negative',
  title: '[Operator][Functional] check that operator should not find a Print Customer Label action on any other Operator page (Customers list row, Mail, Upload Mail)',
  preconditions: PRE,
  steps: [...login(),
    s('Click Customers and check the actions of a customer row (envelope / remote login icons and the expand arrow)', 'N/A', 'Row actions show no printer icon and no "Print Customer Label" option'),
    s('Expand a customer row with the arrow', 'N/A', 'The expanded row shows no printer icon / print label action'),
    s('Open Mail → Requests and Mail → Upload Mail', 'URL: ' + OP + '/upload-mail', 'No "Print Customer Label" button or dialog; Upload Mail shows only "1. Label Mail Items" (mail barcode labels)'),
    s('Open Settings and Reports and search each page for "Print Customer Label"', 'Text: Print Customer Label', '0 matches on every page')] });

add({ covers: ['AC-G01'], type: 'Functional', priority: 'Normal', labels: 'Functional, Positive',
  title: '[Operator][Functional] check that operator should not see the printer icon after switching to another store',
  preconditions: PRE + ' The operator has access to at least two stores (store switcher in the user menu). If the operator has only one store, mark Blocked.',
  steps: [...login(),
    s('Open the user menu (anaheim admin ▾) and switch to the second store', 'Store: second store in the list', 'The Operator portal reloads for the second store'),
    s('Click Customers and open any Active customer of that store', 'N/A', 'The customer details page opens'),
    noIcon({ name: '<customer of the second store>' }),
    s('Switch back to the Anaheim store and open ' + ACTIVE.name, 'Search: ' + ACTIVE.mb, 'The details page opens with no printer icon')] });

add({ covers: ['AC-01'], type: 'Functional', priority: 'Low', labels: 'Functional, Edge',
  title: '[Operator][Functional] check that operator should not see the old printer icon after a hard refresh following the deployment (cached front end)',
  preconditions: PRE + ' The same browser profile was used to open a customer details page before the PSM-12791 deployment (old bundle cached).',
  steps: [...login(),
    s('Open the customer details page without clearing the cache', 'URL: ' + OP + '/customers/' + ACTIVE.acct, 'The page loads; note whether the printer icon is shown'),
    s('Press Ctrl+F5 (hard refresh)', 'N/A', 'The page reloads with the new main/chunk files (new hashes in DevTools Network)'),
    noIcon(ACTIVE)] });

add({ covers: ['AC-02'], type: 'Functional', priority: 'Low', labels: 'Functional, Edge',
  title: '[Operator][Functional] check that the system should no longer load the Print Customer Label dialog in the Operator front-end bundle',
  preconditions: PRE + ' Browser DevTools available.',
  steps: [...login(), ...openCustomer(ACTIVE),
    s('Open DevTools → Sources/Network, press Ctrl+Shift+F and search all loaded scripts', 'Text: Print Customer Label', '0 results in the loaded JS files (before the change the customer-details chunk contained the dialog)'),
    s('Search all loaded scripts for the customer label print method', 'Text: printCustomerFolderLabel', '0 results'),
    s('Search all loaded scripts for the printer icon image', 'Text: assets/img/printing.png', '0 results in the customer-details chunk')] });

// ---------- Regression: Upload Mail "1. Label Mail Items" ----------
add({ covers: ['AC-G02'], type: 'Functional', priority: 'High', labels: 'Functional, Regression',
  title: '[Operator][Functional] check that operator should still see the "1. Label Mail Items" section on the Upload Mail page',
  preconditions: PRE,
  steps: [...login(),
    s('Open Mail → Upload Mail', 'URL: ' + OP + '/upload-mail', 'The Upload Mail page is displayed'),
    s('Check the first section of the page', 'N/A', 'Heading "1. Label Mail Items" is displayed with the barcode number field and a Print button'),
    s('Check the remaining upload sections', 'N/A', 'The following upload sections keep their numbering and fields (unchanged from before the release)')] });

add({ covers: ['AC-G02'], type: 'Functional', priority: 'High', labels: 'Functional, Regression',
  title: '[Operator][Functional] check that operator should still be able to start barcode label printing from "1. Label Mail Items" (printer connection check)',
  preconditions: PRE + ' No DYMO printer / DYMO Connect service on the test PC (if one is connected, the label prints instead).',
  steps: [...login(),
    s('Open Mail → Upload Mail', 'URL: ' + OP + '/upload-mail', '"1. Label Mail Items" is displayed'),
    s('Enter a barcode number in the barcode field', 'Barcode: 1', 'The value is accepted and the Print button becomes enabled'),
    s('Click Print', 'N/A', 'The DYMO printer check runs: without a printer a "printer not connected"-type message is shown (with a printer the label prints); no JS error in the console'),
    s('Check the Print button after the check', 'N/A', 'The spinner / "printing in progress" state ends and the Print button is usable again')] });

add({ covers: ['AC-G02'], type: 'Functional', priority: 'Normal', labels: 'Functional, Negative',
  title: '[Operator][Functional] check that operator should not be able to click Print in "1. Label Mail Items" while the barcode field is empty',
  preconditions: PRE,
  steps: [...login(),
    s('Open Mail → Upload Mail', 'URL: ' + OP + '/upload-mail', '"1. Label Mail Items" is displayed'),
    s('Leave the barcode field empty and check the Print button', 'Barcode: (empty)', 'The Print button is disabled'),
    s('Type a value, then delete it', 'Barcode: 5 → (empty)', 'The Print button becomes enabled and then disabled again')] });

// ---------- Responsiveness / Mobile view ----------
add({ covers: ['AC-01', 'REQ-03'], type: 'Responsiveness', priority: 'Normal', labels: 'Responsiveness, Positive',
  title: '[Operator][Responsiveness] check that operator should not see the printer icon on the customer details page at tablet width (768 px)',
  preconditions: PRE + ' Browser DevTools device toolbar set to 768×1024.',
  steps: [s('Set the browser viewport to tablet size', 'Viewport: 768×1024', 'The viewport is resized'), ...login(), ...openCustomer(ACTIVE), noIcon(ACTIVE),
    s('Rotate to landscape', 'Viewport: 1024×768', 'The header shows the customer name only; layout has no overlap or horizontal scroll')] });

add({ covers: ['AC-01', 'REQ-01', 'REQ-03'], type: 'Mobile view', priority: 'Normal', labels: 'Mobile view, Positive',
  title: '[Operator][Mobile view] check that operator should not see the printer icon and the header should wrap correctly at mobile width (375 px)',
  preconditions: PRE + ' Browser DevTools device toolbar set to iPhone SE / 375×667.',
  steps: [s('Set the browser viewport to mobile size', 'Viewport: 375×667', 'The viewport is resized'), ...login(), ...openCustomer(ACTIVE), noIcon(ACTIVE),
    s('Check the header and tabs layout', 'N/A', 'A long customer name wraps inside the page width; no empty icon space, no overlap with the tabs, no horizontal scroll')] });

// ---------- Authentication / Authorization ----------
add({ covers: ['AC-G01'], type: 'Authorization', priority: 'Normal', labels: 'Authorization, Positive',
  title: '[Operator][Authorization] check that a non-admin operator user should not see the printer icon on the customer details page',
  preconditions: PRE + ' A non-admin operator user of the Anaheim store exists (<NON_ADMIN_OPERATOR_EMAIL>, password 12345678; create it in Operator → Settings → Users if missing).',
  steps: [...login('email: <NON_ADMIN_OPERATOR_EMAIL>, password: 12345678', 'non-admin operator user'), ...openCustomer(ACTIVE), noIcon(ACTIVE),
    s('Search the page for the dialog title', 'Text: Print Customer Label', '0 matches')] });

add({ covers: ['REQ-04'], type: 'Authentication', priority: 'Normal', labels: 'Authentication, Negative',
  title: '[Operator][Authentication] check that the system should redirect to the login page when a logged-out operator opens a customer details URL',
  preconditions: PRE + ' Active customer ' + ACTIVE.name + ' (#' + ACTIVE.acct + ') exists.',
  steps: [...login(), ...openCustomer(ACTIVE),
    s('Log out from the user menu (anaheim admin ▾ → Logout)', 'N/A', 'The Operator login page is displayed'),
    s('Paste the customer details URL in the address bar', 'URL: ' + OP + '/customers/' + ACTIVE.acct, 'The login page is displayed; customer details are not shown and the account API call returns 401'),
    s('Log in again', CREDS.replace(/^URL: [^;]+; /, ''), 'After login the customer details page (or the home page) opens with no printer icon')] });

add({ covers: ['REQ-04'], type: 'Authorization', priority: 'Normal', labels: 'Authorization, Negative',
  title: '[Operator][Authorization] check that the system should block the operator from opening the customer details of a customer in another store',
  preconditions: PRE + ' Account number of a customer that belongs to a store the operator has no access to (<OTHER_STORE_ACCOUNT_NO>, taken from Manager).',
  steps: [...login(),
    s('Open the other store customer URL directly', 'URL: ' + OP + '/customers/<OTHER_STORE_ACCOUNT_NO>', 'The customer details are not displayed (empty / not found state or redirect to the default page); no customer name, no printer icon'),
    s('Check the account request in DevTools Network', 'GET ' + API + '/service-sites/101/accounts?filter_account_number=<OTHER_STORE_ACCOUNT_NO>', 'The response returns no account of the other store (empty data) or 401/403')] });

// ---------- API ----------
add({ covers: ['REQ-02'], type: 'API', priority: 'Normal', labels: 'API, Positive',
  title: '[Operator][API] check that the system should still return the customer name and mailbox number in the customer details endpoint',
  preconditions: PRE + ' API client (Postman / curl). Active customer ' + ACTIVE.name + ' (#' + ACTIVE.acct + ', mailbox ' + ACTIVE.mb + ').',
  steps: [
    s('Log in as the operator through the API', 'POST ' + API + '/operators/actions/auth; body: {"email":"anaheim-admin@softxpertdev.com","password":"12345678","rememberMe":true}', '200; data contains the Bearer token'),
    s('Send the customer details request used by the page', 'GET ' + API + '/service-sites/101/accounts?filter_account_number=' + ACTIVE.acct + '&page=1&with_latest_account_store_subscription=1&with_plan=1; header Authorization: Bearer <token>', '200; one account with account_number ' + ACTIVE.acct),
    s('Check the returned fields', 'N/A', 'main_user.first_name + last_name = "' + ACTIVE.name + '"; latest_account_store_subscription.mailbox_number = ' + ACTIVE.mb + ' (same values the old label used)'),
    s('Check the response for errors', 'N/A', 'No errors[] array; response time under 3 s')] });

add({ covers: ['REQ-04'], type: 'API', priority: 'Normal', labels: 'API, Negative',
  title: '[Operator][API] check that the system should return 401 for the customer details endpoint without a valid token',
  preconditions: PRE + ' API client (Postman / curl).',
  steps: [
    s('Send the customer details request without an Authorization header', 'GET ' + API + '/service-sites/101/accounts?filter_account_number=' + ACTIVE.acct, '401 Unauthorized; no account data in the response'),
    s('Send the same request with an invalid token', 'Authorization: Bearer invalid.token.value', '401 Unauthorized; no account data'),
    s('Send the same request with a customer (Mailbox) token instead of an operator token', 'Token from POST ' + API + '/users/actions/auth with abdelrhman@softxpertdev.com / 12345678, brand_id 6', '401 or 403; no account data of the Anaheim store'),
    s('Record errors[].uuid of each rejected response', 'N/A', 'Each error response contains errors[].code, msg and uuid')] });

fs.mkdirSync(STORY, { recursive: true });
const out = path.join(STORY, 'PSM-12791_cases.json');
fs.writeFileSync(out, JSON.stringify(cases, null, 2));
console.log('wrote', cases.length, 'cases →', out);
