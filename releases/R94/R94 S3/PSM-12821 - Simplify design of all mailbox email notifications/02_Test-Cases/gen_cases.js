// Generates PSM-12821 cases JSON. Usage: node gen12821.js <out.json>
const fs = require('fs');
const out = process.argv[2];

const MB = 'https://appbeta.postscanmail.com/mail/inbox';
const OP = 'https://operatorbeta.postscanmail.com/';
const MG = 'https://managerbeta.postscanmail.com/';
const CATCH = 'https://webmail.softxpertdev.com/?_task=mail&_mbox=INBOX';
const OWNER = 'abdelrhman@softxpertdev.com';
const BASE = 'email.html (PSM-12821 attachment, saved in 01_Gap-Analysis/attachments)';
const COMMON = `Beta environment; the new shared email layout (PSM-12825) is deployed. Catch-all webmail ${CATCH} (catchall@softxpertdev.com) receives every @softxpertdev.com email. Baseline of the old content = ${BASE}. Never use team accounts (Rafik/mona/nada).`;
const SCHED = ' This email is sent only by a scheduled job/command: ask the developer (PSM-12825) to run it for the test account on beta (no Dev Dashboard command without the tester\'s OK).';

const loginMB = (who = OWNER) => [
  { action: 'Open the Mailbox web app', data: `URL: ${MB}`, expected: 'The Mailbox login page is displayed' },
  { action: 'Log in with the test customer credentials', data: `email: ${who}, password: 12345678`, expected: 'Login succeeds and the Inbox is displayed' },
];
const loginOP = [
  { action: 'Open the Operator portal', data: `URL: ${OP}`, expected: 'The Operator login page is displayed' },
  { action: 'Log in as the store operator', data: 'email: anaheim-admin@softxpertdev.com, password: 12345678', expected: 'Login succeeds and the Requests page is displayed' },
];
const loginMG = [
  { action: 'Open the Manager app', data: `URL: ${MG}`, expected: 'The Manager login page is displayed' },
  { action: 'Log in as Super Admin', data: 'username: helmy, password: 1234', expected: 'Login succeeds and the Manager dashboard is displayed' },
];
const s = (action, data, expected) => ({ action, data: data || 'N/A', expected });

const openCatch = (to, subject) => [
  s('Open the catch-all webmail in desktop Chrome (1440 px) and log in', `URL: ${CATCH}; user: catchall@softxpertdev.com; password: <CATCHALL_PASSWORD from .env>`, 'The catch-all Inbox is displayed'),
  s('Search the Inbox for the new email by recipient and subject', `To: ${to}; Subject: ${subject}`, `Exactly one new email is received within 5 minutes; its subject is exactly "${subject}" (same subject as before the redesign, with the store/brand name of the test store)`),
];
const layoutSteps = (heading, rows, mailable, extra) => {
  const st = [
    s('Open the email and check the top of the message', 'N/A', 'There is no blue (#3758a7) header bar; all content is inside a single white card with no gray fill inside the card; the area outside the card is either light gray or white, the same as the other emails'),
    s('Check the heading inside the card', `Expected heading: ${heading}`, `The heading "${heading}" is the first element inside the card, left-aligned, bold, dark text, with the same notification-specific wording as before`),
  ];
  st.push(rows
    ? s('Check the mail details area', `Rows: ${rows}`, `Each detail is a row with the label on the left and the value on the right (${rows}); rows are separated by thin 1 px light-gray dividers with equal vertical spacing; no gray fill behind the rows`)
    : s('Check the body below the heading', 'N/A', 'The email has no label/value rows; the intro text and body paragraphs sit inside the card under the heading with the same spacing as other emails; no empty row/table area is shown'));
  st.push(s('Compare the full email content with the baseline', `Baseline: ${mailable} in ${BASE}`, `Greeting, intro and body wording, values, image/preview, link texts and destinations, sign-off, support email and phone number, footer and disclaimers are identical to the baseline${extra ? '; ' + extra : ''}; no new icons, banners or buttons are added`));
  return st;
};

// [no, mailable, subject, heading, rows|null, recipient, priority, trigger steps, precondition extra, title, extraContent]
const E = [];
const add = (o) => E.push(o);
const NEWC = (n) => `qa12821.${n}@softxpertdev.com`;

add({ m: 'AccountCreatedMail', subj: 'Welcome to <Store name>!', head: 'Welcome to <Store name>', rows: null, to: NEWC('created'), p: 'Normal',
  title: 'check that the system should send the "Welcome to <Store>!" account-created email in the new white-card layout with unchanged content and subject',
  pre: `Operator store Anaheim on beta; address ${NEWC('created')} is not used by any account.`,
  trig: [...loginOP, s('Open Customers → Add Customer and create a Personal customer', `First name: QA, Last name: Created, email: ${NEWC('created')}, plan: any active plan`, 'The customer is created and listed on the Customers page'), ],
  extra: 'mailbox address block (address, PMB number when shown) is unchanged' });
add({ m: 'AccountTransferredMail', subj: 'Welcome to <New store name>', head: 'Welcome to <New store name>', rows: null, to: NEWC('created'), p: 'Normal',
  title: 'check that the system should send the account-transferred welcome email in the new layout with unchanged content and subject',
  pre: `Test customer ${NEWC('created')} (from the account-created case) exists on store Anaheim; a second active store exists on beta.`,
  trig: [...loginMG, s('Open Transfer Account, select the test customer and transfer it to the second store', `Customer: ${NEWC('created')}; target store: any other active store`, 'A success message is shown and the account belongs to the new store'), ],
  extra: '"Your new mailing address" block with PMB is unchanged' });
add({ m: 'UserCreatedMail', subj: 'Welcome to <Store name>', head: 'Welcome to <Store name>!', rows: null, to: NEWC('user'), p: 'Normal',
  title: 'check that the system should send the user-created welcome email in the new layout with unchanged content and subject',
  pre: `Mailbox owner ${OWNER} on beta; ${NEWC('user')} is not an existing user.`,
  trig: [...loginMB(), s('Open Settings → Users → Add User and save a new user', `Name: QA User, email: ${NEWC('user')}`, 'The user is added and listed under Users'), ],
  extra: '"Your Login Information" (Username) and the set-up-password link are unchanged' });
add({ m: 'NotifyUserWithCompleteRegisterationMail', subj: 'Welcome to <Store name>', head: 'Welcome to <Store name>', rows: null, to: NEWC('reg'), p: 'Low',
  title: 'check that the system should send the complete-registration reminder email in the new layout with unchanged content and subject',
  pre: `A store registration URL exists (Manager → Registration URLs).${SCHED} KB notes the finish-registration reminder can crash — a missing email is reported as pre-existing.`,
  trig: [s('Open the store registration URL and fill step 1 (email) without completing payment', `email: ${NEWC('reg')}`, 'The incomplete registration is saved'), s('Ask the developer to run the finish-registration reminder for this email', `email: ${NEWC('reg')}`, 'The developer confirms the job ran without errors')],
  extra: '"Complete Sign Up" link text and destination are unchanged' });
add({ m: 'RetailAccountCreatedMail', subj: 'Welcome to ShipDesk!', head: 'Welcome to ShipDesk!', rows: null, to: NEWC('shipper'), p: 'Normal',
  title: 'check that the system should send the "Welcome to ShipDesk!" retail-account email in the new layout with unchanged content and subject',
  pre: `ShipDesk online-shipper registration URL from Manager → ShipDesk → Shipper registration URLs; ${NEWC('shipper')} unused.`,
  trig: [s('Open the ShipDesk shipper registration URL and sign up', `email: ${NEWC('shipper')}, password: 12345678`, 'Sign-up succeeds and asks to activate the account by email')],
  extra: '"Activate your account" link and "— The ShipDesk Team" sign-off are unchanged' });
add({ m: 'ForgotPasswordMail', subj: 'Password Reset Request – <Store name>', head: 'Password Reset Request – <Store name>', rows: null, to: OWNER, p: 'High',
  title: 'check that the system should send the "Password Reset Request" email in the new layout with unchanged content and subject',
  pre: `Mailbox owner ${OWNER} on beta, logged out.`,
  trig: [s('Open the Mailbox login page and click "Forgot password"', `URL: ${MB}`, 'The forgot-password form is displayed'), s('Submit the account email', `email: ${OWNER}`, 'A confirmation that a reset email was sent is displayed')],
  extra: '"Reset Your Password" link text and the support email/phone lines are unchanged' });
add({ m: 'ChangePasswordMail', subj: '<Store name> Password change', head: '<Store name> Password change', rows: null, to: NEWC('user'), p: 'Normal',
  title: 'check that the system should send the "Password change" email in the new layout with unchanged content and subject',
  pre: `Sub-user ${NEWC('user')} exists with password 12345678 (set via the user-created email link).`,
  trig: [...loginMB(NEWC('user')), s('Open Settings → Security and change the password', 'current: 12345678, new: Qa12821!x, confirm: Qa12821!x', 'A success message is shown'), s('Change the password back', 'current: Qa12821!x, new: 12345678', 'A success message is shown (a second email is expected)')],
  extra: '"Best Regards" sign-off is unchanged' });
add({ m: 'ForceResetPasswordMail', subj: '<Store name> - Reset Password', head: '<Store name> - Reset Password', rows: null, to: NEWC('user'), p: 'Normal',
  title: 'check that the system should send the force "Reset Password" email in the new layout with unchanged content and subject',
  pre: `Owner ${OWNER} has sub-user ${NEWC('user')}.`,
  trig: [...loginMB(), s('Open Settings → Users, open the sub-user and use the reset/force password action', `User: ${NEWC('user')}`, 'A success message is shown')],
  extra: 'Username line and "Reset Password" link are unchanged' });
add({ m: 'DeleteUserMail', subj: '<Store name> User Account Deleted', head: '<Store name> User Account Deleted', rows: null, to: NEWC('user'), p: 'Normal',
  title: 'check that the system should send the "User Account Deleted" email in the new layout with unchanged content and subject',
  pre: `Owner ${OWNER} has sub-user ${NEWC('user')}; run this case after the other sub-user cases.`,
  trig: [...loginMB(), s('Open Settings → Users, deactivate the sub-user, then delete it', `User: ${NEWC('user')}`, 'The user is removed from the Users list')],
  extra: 'sentence naming the owner whose mailbox received the mail is unchanged' });
add({ m: 'RetailUserForgotPasswordMail', subj: 'Password Reset – ShipDesk', head: 'Password Reset – ShipDesk (or the existing first line "Hi <name>," if the email has no title today)', rows: null, to: NEWC('shipper'), p: 'Normal',
  title: 'check that the system should send the "Password Reset – ShipDesk" email in the new layout with unchanged content and subject',
  pre: `Activated ShipDesk online shipper ${NEWC('shipper')}.`,
  trig: [s('Open the ShipDesk login page and click "Forgot password"', 'N/A', 'The forgot-password form is displayed'), s('Submit the shipper email', `email: ${NEWC('shipper')}`, 'A confirmation is displayed')],
  extra: '"This link will expire in 7 days" and the reset link are unchanged' });
add({ m: 'BillingStatementSummarizedEmail', subj: 'Receipt for your PostScan Mail subscription', head: 'Receipt for your PostScan Mail subscription', rows: 'existing receipt details, if any', to: OWNER, p: 'High',
  title: 'check that the system should send the "Receipt for your PostScan Mail subscription" email in the new layout with unchanged amounts and line items',
  pre: `Owner ${OWNER} has a valid saved card on beta.`,
  trig: [...loginMB(), s('Trigger a successful charge above $0 (e.g. request a paid Open & Scan / add a paid service), and let the operator complete it if needed', 'Charge amount > $0', 'The charge appears in Settings → Billing Statements')],
  extra: 'the receipt PDF is still attached and its amounts match the statement' });
add({ m: 'CreditCardExpirationMail', subj: 'Your credit card expires soon!', head: 'Your credit card expires soon!', rows: null, to: NEWC('card'), p: 'Normal',
  title: 'check that the system should send the "Your credit card expires soon!" email in the new layout with unchanged content and subject',
  pre: `Test account ${NEWC('card')} with a saved card that expires this month.${SCHED}`,
  trig: [s('Ask the developer to run the card-expiry alert job for the test account', `Account: ${NEWC('card')}`, 'The developer confirms the job ran')],
  extra: 'card last 4 digits and the numbered 1)–4) update instructions are unchanged' });
add({ m: 'AccountFinalNoticeMail', subj: 'Your PostScan Mail account will be closed soon.', head: 'Your PostScan Mail account will be closed soon.', rows: null, to: NEWC('suspended'), p: 'Normal',
  title: 'check that the system should send the "account will be closed soon" final-notice email in the new layout with unchanged content and subject',
  pre: `Test account ${NEWC('suspended')} suspended for non-payment with an overdue balance.${SCHED}`,
  trig: [s('Ask the developer to run the final-notice job for the test account', `Account: ${NEWC('suspended')}`, 'The developer confirms the job ran')],
  extra: 'overdue balance amount and closure date are unchanged' });
add({ m: 'AccountForceCardChangeFinalNoticeMail', subj: 'Your PostScan Mail account is about to be closed', head: 'Your PostScan Mail account is about to be closed', rows: null, to: NEWC('fcc'), p: 'Normal',
  title: 'check that the system should send the force-card-change final-notice email in the new layout with unchanged content and subject',
  pre: `Test account ${NEWC('fcc')} in Payment Issue (Force Card Change).${SCHED}`,
  trig: [s('Ask the developer to run the force-card-change final-notice job for the test account', `Account: ${NEWC('fcc')}`, 'The developer confirms the job ran')], extra: '' });
add({ m: 'AccountTerminationMail', subj: 'Your PostScan Mail account has been closed.', head: 'Your PostScan Mail account has been closed.', rows: null, to: NEWC('close'), p: 'High',
  title: 'check that the system should send the "account has been closed" email in the new layout with unchanged content and subject',
  pre: `Disposable test account ${NEWC('close')} (created in Operator, password 12345678), not a team account.`,
  trig: [...loginMB(NEWC('close')), s('Open Settings → Close Account and confirm closing', 'Reason: Testing PSM-12821', 'The account is closed and the user is logged out')],
  extra: 'recycling/new-mail disclaimer is unchanged' });
add({ m: 'SubscriptionClosedMail', subj: 'Your Store Subscription has been closed.', head: 'Your Store Subscription has been closed.', rows: null, to: NEWC('multi'), p: 'Normal',
  title: 'check that the system should send the "Store Subscription has been closed" email in the new layout with unchanged content and subject',
  pre: `Test account ${NEWC('multi')} with two active store subscriptions.`,
  trig: [...loginMG, s('Open the test customer and close one of its store subscriptions', `Customer: ${NEWC('multi')}`, 'The subscription status becomes Closed')],
  extra: 'address of the closed subscription and the held-mail sentence are unchanged' });
add({ m: 'NotifyUserWithGracePeriodMail', subj: 'Account in Grace Period', head: 'Account in Grace Period', rows: null, to: NEWC('grace'), p: 'Low',
  title: 'check that the system should send the "Account in Grace Period" email in the new layout with unchanged content and subject',
  pre: `KB: this email is disabled in code (open question #11). Run only if the developer can send it for ${NEWC('grace')}; otherwise mark Blocked (pre-existing, not a PSM-12821 defect).`,
  trig: [s('Ask the developer to send the grace-period email to the test account', `Account: ${NEWC('grace')}`, 'The developer confirms the email was sent, or that it is disabled (then stop: Blocked)')], extra: '' });
add({ m: 'NotifyAccountWithSuspensionMail', subj: 'Account Suspension', head: 'Account Suspension', rows: null, to: NEWC('suspended'), p: 'Normal',
  title: 'check that the system should send the "Account Suspension" email in the new layout with unchanged content and subject',
  pre: `Test account ${NEWC('suspended')} whose scheduled charge fails past the grace period.${SCHED}`,
  trig: [s('Ask the developer to run the renewal/suspension job so all subscriptions of the test account are suspended', `Account: ${NEWC('suspended')}`, 'The account status becomes Suspended (Locked)')], extra: '' });
add({ m: 'AlertRecurlyAccountsToUpdate', subj: 'Please update your payment information', head: 'Please update your payment information', rows: null, to: NEWC('recurly'), p: 'Low',
  title: 'check that the system should send the "Please update your payment information" email in the new layout with unchanged content and subject',
  pre: `Legacy Recurly-alert command.${SCHED}`,
  trig: [s('Ask the developer to run the Recurly update alert for the test account', `Account: ${NEWC('recurly')}`, 'The developer confirms the command ran')], extra: '' });
add({ m: 'SubscribeToAddressMail', subj: 'New Address Notification', head: 'New Address Notification', rows: null, to: NEWC('multi'), p: 'Normal',
  title: 'check that the system should send the "New Address Notification" email in the new layout with unchanged content and subject',
  pre: `Test account ${NEWC('multi')} active on beta.`,
  trig: [...loginOP, s('Open the test customer profile and add a new address/mailbox to the account', `Customer: ${NEWC('multi')}`, 'The new address is listed on the customer profile')],
  extra: 'new address block is unchanged' });
add({ m: 'EditAccountAddressMail', subj: 'Address Change Notification', head: 'Address Change Notification', rows: null, to: NEWC('multi'), p: 'Normal',
  title: 'check that the system should send the "Address Change Notification" email in the new layout with unchanged content and subject',
  pre: `Test account ${NEWC('multi')} with at least one address.`,
  trig: [...loginOP, s('Edit one address of the test customer and save', 'Change: suite/PMB value', 'A success message is shown')], extra: '' });
add({ m: 'DeactivateAddressMail', subj: 'Address Removal Notification', head: 'Address Removal Notification', rows: null, to: NEWC('multi'), p: 'Normal',
  title: 'check that the system should send the "Address Removal Notification" email in the new layout with unchanged content and subject',
  pre: `Test account ${NEWC('multi')} with two addresses.`,
  trig: [...loginOP, s('Deactivate one address of the test customer', 'Address: the one added in the New Address case', 'The address shows as deactivated/pending removal')],
  extra: 'removal date sentence is unchanged' });
add({ m: 'RestoreAccountAddressMail', subj: 'Address Restoring Notification', head: 'Address Restoring Notification', rows: null, to: NEWC('multi'), p: 'Normal',
  title: 'check that the system should send the "Address Restoring Notification" email in the new layout with unchanged content and subject',
  pre: `The address deactivated in the previous case on ${NEWC('multi')}.`,
  trig: [...loginOP, s('Restore the deactivated address of the test customer', 'N/A', 'The address is active again')], extra: '' });
add({ m: 'AssignCompletedMail', subj: '<Store name> – New Mail Delivered', head: 'New Mail Delivered', rows: 'Mail ID | Mail Sender | Receiving Cost', to: OWNER, p: 'High',
  title: 'check that the system should send the "New Mail Delivered" email matching the reference layout with Mail ID, Mail Sender and Receiving Cost rows',
  pre: `Owner ${OWNER} has an active mailbox on store Anaheim; New Mail email notification is enabled with envelope image.`,
  trig: [...loginOP, s('Open Upload New Mail, upload an envelope image and assign it to the test mailbox', 'Sender: PSM12821 Sender, item type: Letter', 'The item is assigned and shown as delivered')],
  extra: 'intro "You have new mail for <Store> Mailbox #<n>", the envelope image and the "log in to your account" link are unchanged' });
add({ m: 'ScanCompletedMail', subj: '<Store name> – Scan Complete', head: 'Scan Complete', rows: 'existing mail details', to: OWNER, p: 'High',
  title: 'check that the system should send the "Scan Complete" email in the new layout with unchanged mail details and links',
  pre: `Owner ${OWNER} has an unopened letter in the Inbox.`,
  trig: [...loginMB(), s('Request Open & Scan on an unopened letter', 'Scan type: Black & White', 'The request is pending'), s('In the Operator portal, complete the Open & Scan request with a PDF', 'Operator: anaheim-admin@softxpertdev.com', 'The request is completed')],
  extra: 'scanned PDF is still attached' });
add({ m: 'AiSummaryCompletedMail', subj: '<Store name> – AI Summary', head: 'AI Summary Complete (current title wording, not "AI Summary Ready" if that differs)', rows: 'Sender | Mail ID | Received', to: OWNER, p: 'Normal',
  title: 'check that the system should send the "AI Summary" email in the new layout with Sender, Mail ID and Received rows and the "View Summary" link',
  pre: `Owner ${OWNER} has a scanned item eligible for AI summary.`,
  trig: [...loginMB(), s('Open a scanned item and request AI Summary', 'N/A', 'The summary is generated and shown on the item')],
  extra: '"View Summary" link, "If you didn\'t request this summary…" line and "Thanks, <Store> Support" sign-off are unchanged' });
add({ m: 'ForwardCompletedMail', subj: '<Store name> – Forward Complete', head: 'Forward Complete', rows: 'Tracking No. and existing shipment details', to: OWNER, p: 'High',
  title: 'check that the system should send the "Forward Complete" email in the new layout with unchanged shipment and tracking details',
  pre: `Owner ${OWNER} has a mail item and a saved shipping address. KB: Forward Complete already misses envelope details (pre-existing, not a PSM-12821 defect).`,
  trig: [...loginMB(), s('Request Forward on one item to a saved address', 'Carrier: any, address: saved address', 'The request is pending'), s('In the Operator portal, complete the shipment with an automated label', 'N/A', 'The shipment is completed with a tracking number')],
  extra: 'tracking number and its link are unchanged' });
add({ m: 'ConsolidationCompleteMail', subj: 'Consolidate Complete', head: 'Consolidate Complete', rows: 'Mail ID and existing details', to: OWNER, p: 'Normal',
  title: 'check that the system should send the "Consolidate Complete" email in the new layout with unchanged content and subject',
  pre: `Owner ${OWNER} has at least 2 packages.`,
  trig: [...loginMB(), s('Request Consolidate for 2 packages', 'N/A', 'The request is pending'), s('In the Operator portal, complete the consolidation', 'Weight: 2 lb', 'A consolidated package is created')], extra: '' });
add({ m: 'ConsolidationCancellationMail', subj: 'Your Consolidation Request is Cancelled', head: 'Your Consolidation Request is Cancelled', rows: 'existing request details', to: OWNER, p: 'Normal',
  title: 'check that the system should send the "Consolidation Request is Cancelled" email in the new layout with unchanged content and subject',
  pre: `Owner ${OWNER} has a pending consolidation request.`,
  trig: [...loginOP, s('Cancel the pending consolidation request with a reason', 'Reason: PSM-12821 test cancellation', 'The request is cancelled')],
  extra: 'cancellation reason text is shown unchanged' });
add({ m: 'MailOperationCancellationMail', subj: 'Request cancelled', head: 'Request cancelled', rows: null, to: OWNER, p: 'Normal',
  title: 'check that the system should send the "Request cancelled" email in the new layout with unchanged content and subject',
  pre: `Owner ${OWNER} has a pending Open & Scan request.`,
  trig: [...loginOP, s('Cancel the pending Open & Scan request with a reason', 'Reason: Item damaged during processing', 'The request is cancelled')],
  extra: 'operation name and reason sentence are unchanged' });
add({ m: 'UndoOperationMail', subj: 'Operation-specific subject (e.g. Scan Undone)', head: 'Scan Undone (operation-specific)', rows: 'Mail Item | Operation | Date', to: OWNER, p: 'Normal',
  title: 'check that the system should send the undo-operation email in the new layout with its operation-specific subject and heading',
  pre: `Owner ${OWNER} has a completed Open & Scan.`,
  trig: [...loginOP, s('Open Search Mail, find the scanned item and Undo the completed scan', 'Mail ID: the scanned item', 'The operation is undone')], extra: '' });
add({ m: 'TransferItemsMail', subj: 'Item Transferred', head: 'Item Transferred', rows: 'Mail ID | Mail Sender and existing details', to: OWNER, p: 'Normal',
  title: 'check that the system should send the "Item Transferred" email in the new layout with unchanged content and subject',
  pre: `Owner ${OWNER} has a second active user on the account.`,
  trig: [...loginMB(), s('Select one item and Transfer it to the other user', 'Target user: the second user', 'The item leaves the Inbox')],
  extra: '"moved from your inbox to <user>\'s inbox" sentence is unchanged' });
add({ m: 'ItemContentMail', subj: 'PSM-12821 email as PDF', head: 'PSM-12821 email as PDF (the user-entered subject) — or no heading if Product decides so', rows: null, to: NEWC('pdf'), p: 'Normal',
  title: 'check that the system should send the Email-as-PDF email in the new layout with the user-entered subject and the PDF attached',
  pre: `Owner ${OWNER} has a scanned item; the mailbox is not HIPAA-restricted.`,
  trig: [...loginMB(), s('Open a scanned item → Email as PDF and send it', `To: ${NEWC('pdf')}; Subject: PSM-12821 email as PDF`, 'A success message is shown')],
  extra: '"Please find the requested document attached." and the PDF attachment are unchanged' });
add({ m: 'ConsentFormStatusEmail', subj: 'Existing 1583 accepted subject', head: 'Existing 1583 accepted/declined title', rows: null, to: NEWC('f1583'), p: 'Normal',
  title: 'check that the system should send the Form 1583 accepted/declined status email in the new layout with unchanged content and subject',
  pre: `Test account ${NEWC('f1583')} with Form 1583 in Received status.`,
  trig: [...loginOP, s('Open the customer Form 1583 and Accept it', `Customer: ${NEWC('f1583')}`, 'Status becomes Accepted')], extra: '' });
add({ m: 'ConsentFormDeclinedReasonsMail', subj: 'Existing form-declined subject', head: 'Existing form-declined title', rows: 'decline reasons list', to: NEWC('f1583b'), p: 'Normal',
  title: 'check that the system should send the "Form declined" reasons email in the new layout with every decline reason listed',
  pre: `Test account ${NEWC('f1583b')} with Form 1583 in Received status.`,
  trig: [...loginOP, s('Decline the customer Form 1583 selecting 2 fixable reasons', 'Reasons: any 2 non-ID reasons', 'Status becomes Declined')],
  extra: 'both selected reasons are listed in full' });
add({ m: 'NotifyUserWithReceivedConsentFormMail', subj: 'Thank you for completing Form 1583', head: 'Thank you for completing Form 1583', rows: null, to: NEWC('f1583'), p: 'Normal',
  title: 'check that the system should send the "Thank you for completing Form 1583" email in the new layout with unchanged content and subject',
  pre: `Test account ${NEWC('f1583')} with Form 1583 not yet received.`,
  trig: [s('Complete the Form 1583 notarization/submission for the test account until the form is Received', `Account: ${NEWC('f1583')}`, 'Form 1583 status becomes Received')], extra: '' });
add({ m: 'NotifyToComplete1583Mail', subj: 'Submit your USPS Form 1583', head: 'Submit your USPS Form 1583', rows: null, to: NEWC('f1583c'), p: 'Low',
  title: 'check that the system should send the "Submit your USPS Form 1583" reminder email in the new layout with unchanged content and subject',
  pre: `Test account ${NEWC('f1583c')} with blank Form 1583.${SCHED} KB #10: the reminder command name does not match the registered command (pre-existing).`,
  trig: [s('Ask the developer to run the Form 1583 reminder for the test account', `Account: ${NEWC('f1583c')}`, 'The developer confirms the reminder ran')], extra: '' });
add({ m: 'NotifyCustomerWithNewRecipientMail', subj: 'New Recipient Added', head: 'New Recipient Added', rows: null, to: OWNER, p: 'Normal',
  title: 'check that the system should send the "New Recipient Added" email in the new layout with unchanged content and subject',
  pre: `Owner ${OWNER} on store Anaheim.`,
  trig: [...loginOP, s('Add a new recipient to the test customer', 'Recipient: PSM12821 Recipient', 'The recipient is added to the customer profile')], extra: '' });
add({ m: 'TrustpilotInvitationMail', subj: 'How has your experience been with PostScan Mail?', head: 'How has your experience been with PostScan Mail?', rows: null, to: OWNER, p: 'Low',
  title: 'check that the system should send the Trustpilot "How has your experience been" email in the new layout with unchanged content and subject',
  pre: `Trigger rule not documented.${SCHED}`,
  trig: [s('Ask the developer to send the Trustpilot invitation to the test account', `Account: ${OWNER}`, 'The developer confirms it was sent')],
  extra: 'review link and destination are unchanged' });
add({ m: 'SubmitGuestShipmentMail', subj: 'Shipment Confirmation - ShipDesk', head: 'Shipment Confirmation - ShipDesk (existing title)', rows: 'existing shipment details', to: NEWC('guest'), p: 'Normal',
  title: 'check that the system should send the "Shipment Confirmation - ShipDesk" email in the new layout with unchanged content and subject',
  pre: 'An approved ShipDesk retail store operator account on beta.',
  trig: [s('As the ShipDesk store operator, create a guest shipment with a guest email and pay', `Guest email: ${NEWC('guest')}`, 'The shipment is created and the label is printed')],
  extra: 'shipment receipt attachment is unchanged' });

const cases = [];
E.forEach((e, i) => {
  const isNoRows = !e.rows;
  const covers = ['AC-01', 'AC-02', 'AC-03', 'AC-04', 'AC-08', 'AC-09', 'AC-G01'];
  if (isNoRows) covers.push('AC-G03');
  cases.push({
    id: `TC-${String(i + 1).padStart(2, '0')}`, covers, type: 'UI',
    title: `[Mailbox][UI] ${e.title}`,
    preconditions: `${COMMON} ${e.pre} Email: ${e.m}.`,
    priority: e.p, component: 'Email Notifications', labels: `UI, ${e.m === 'NotifyUserWithGracePeriodMail' ? 'Edge' : 'Positive'}`,
    steps: [...e.trig, ...openCatch(e.to, e.subj), ...layoutSteps(e.head, e.rows, e.m, e.extra)],
  });
});

// ---- cross-cutting cases ----
const C = (id, covers, type, tag, title, pre, priority, labels, steps) => cases.push({ id, covers, type, title: `[Mailbox][${tag}] ${title}`, preconditions: `${COMMON} ${pre}`, priority, component: 'Email Notifications', labels, steps });
const catchLogin = s('Open the catch-all webmail and log in', `URL: ${CATCH}; user: catchall@softxpertdev.com; password: <CATCHALL_PASSWORD from .env>`, 'The catch-all Inbox is displayed');
const SIX = 'New Mail Delivered, Scan Complete, Receipt for your PostScan Mail subscription, Password Reset Request, Address Change Notification, Item Transferred';

C('TC-41', ['AC-05', 'AC-G01'], 'UI', 'UI', 'check that the system should use the same outer frame, card width and spacing on every email',
  `The emails from TC-01..TC-40 are in the catch-all inbox. Outer frame decision (Product): gray frame or none is accepted, but it must be identical on every email.`, 'Normal', 'UI, Positive', [
  catchLogin,
  s('Open the six sample emails one after another in desktop Chrome at 1440 px', `Emails: ${SIX}`, 'All six open with the new white-card layout'),
  s('Compare the area outside the card across the six emails', 'N/A', 'Every email uses the same outer frame treatment (all light gray, or all white) — no mix'),
  s('Measure the card width with DevTools on each email', 'DevTools → Inspect the card container', 'The card width is the same on all six emails (± 2 px)'),
  s('Compare the spacing heading → intro text → first row/paragraph on each email', 'DevTools → computed margin/padding', 'The vertical gaps between heading, intro and details are the same on all six emails (± 2 px)'),
  s('Compare the card inner padding (left/right) on each email', 'N/A', 'Left and right padding are equal inside the card and identical across the six emails'),
]);
C('TC-42', ['AC-07'], 'UI', 'UI', 'check that the system should show no new icons, banners or buttons compared with the old design',
  `The emails from TC-01..TC-40 are received; baseline ${BASE}.`, 'Normal', 'UI, Negative', [
  catchLogin,
  s('Open each of the 40 received emails next to its baseline section in email.html', 'Baseline: email.html sections 1–40', 'Each email opens'),
  s('List every icon/emoji/image in the new email and compare with the baseline', 'e.g. ForgotPasswordMail baseline has 📧 and 📞', 'No icon, emoji or image exists that is not in the baseline'),
  s('Check for banners or colored strips', 'N/A', 'No banner, colored strip or header bar appears (the old blue header is gone and nothing replaces it)'),
  s('Check links rendered as buttons', 'e.g. "Reset Your Password", "Complete Sign Up", "View Summary"', 'Links keep their baseline style (text link vs button); no plain link has become a new button'),
]);
C('TC-43', ['AC-06'], 'UI', 'UI', 'check that the system should render every text color with contrast of at least 4.5:1 on the white card',
  'New Mail Delivered, Receipt and Request cancelled emails are received.', 'Normal', 'UI, Positive', [
  catchLogin,
  s('Open New Mail Delivered and inspect the heading, intro, row labels, row values, link and footer text colors', 'DevTools → computed color', 'All text colors are recorded'),
  s('Check each text color against the white card background with a contrast checker', 'Tool: WebAIM contrast checker; background #FFFFFF', 'Every normal-size text color has contrast ≥ 4.5:1 (light-gray row labels included); dividers are exempt'),
  s('Repeat for the Receipt and Request cancelled emails', 'N/A', 'Every text color has contrast ≥ 4.5:1'),
  s('Check the footer/disclaimer small text', 'N/A', 'Footer and disclaimer text also have contrast ≥ 4.5:1'),
]);
C('TC-44', ['AC-04', 'AC-G04'], 'UI', 'UI', 'check that the system should list several items in rows in a multi-item Forward Complete email',
  `Owner ${OWNER} has 3 mail items and a saved address.`, 'Normal', 'UI, Edge', [
  ...loginMB(),
  s('Select 3 items and request one Forward shipment', 'Items: 3 letters; address: saved address', 'One forward request with 3 items is pending'),
  s('In the Operator portal, complete the shipment with an automated label', 'N/A', 'The shipment is completed'),
  catchLogin,
  s('Open the "Forward Complete" email', `To: ${OWNER}`, 'The email is in the new layout'),
  s('Check the details of the 3 items', 'N/A', 'All 3 items are listed (same data as before the redesign); each detail uses label-left/value-right rows with thin gray dividers and equal spacing; nothing overlaps or is cut'),
]);
C('TC-45', ['AC-04', 'AC-11', 'AC-G05'], 'UI', 'UI', 'check that the system should wrap a 100-character sender name and long address values without breaking the label/value alignment',
  `Owner ${OWNER} on store Anaheim.`, 'Low', 'UI, Boundary', [
  ...loginOP,
  s('Upload and assign a mail item with a 100-character sender name', 'Sender: PSM12821-LongSenderName-ABCDEFGHIJKLMNOPQRSTUVWXYZ-abcdefghijklmnopqrstuvwxyz-0123456789-ABCDEFGH (100 chars)', 'The item is assigned'),
  catchLogin,
  s('Open the New Mail Delivered email at 1440 px', 'N/A', 'The full sender name is shown in the Mail Sender value; it wraps inside the value column; the label stays on the left and the divider stays under the row'),
  s('Resize the message window to 390 px (DevTools device iPhone 13)', 'N/A', 'The long value wraps; no horizontal scroll; label and value remain aligned on the same row'),
  s('Check the card edges', 'N/A', 'No text overflows outside the white card'),
]);
C('TC-46', ['AC-G06', 'AC-08'], 'UI', 'UI', 'check that the system should send New Mail Delivered without an empty image box when the envelope image setting is off',
  `Owner ${OWNER}; the New Mail email setting can be switched to "without envelope image".`, 'Normal', 'UI, Edge', [
  ...loginMB(),
  s('Open Settings → Email Notifications and turn off the envelope image for New Mail', 'Setting: include envelope image = Off', 'The setting is saved'),
  s('In the Operator portal, assign a new mail item to the test mailbox', 'Sender: PSM12821 NoImage', 'The item is assigned'),
  catchLogin,
  s('Open the New Mail Delivered email', 'N/A', 'No envelope image and no empty box, border or blank gap where the image was; the link and sign-off follow the rows with normal spacing'),
  s('Turn the envelope image setting back on', 'Setting: include envelope image = On', 'The setting is restored'),
]);
C('TC-47', ['REQ-02', 'AC-08'], 'UI', 'UI', 'check that the system should keep the store/brand name and signature in emails from a second brand',
  'A test account on a store of a second brand (not PostScan Mail) exists on beta, with an @softxpertdev.com email.', 'Low', 'UI, Positive', [
  s('Trigger a New Mail Delivered email for the second-brand account from that store\'s Operator portal', 'Account: second-brand test account', 'The item is assigned'),
  catchLogin,
  s('Open the email and check the subject and heading', 'N/A', 'Subject and intro use the second brand/store name exactly as before the redesign'),
  s('Check the sign-off, support email and phone', 'N/A', 'The brand\'s own support email/phone and store signature appear as before; no PostScan Mail branding replaces them'),
  s('Check the layout', 'N/A', 'The same white-card layout as PostScan Mail emails is used'),
]);
C('TC-48', ['REQ-01', 'AC-01'], 'UI', 'UI', 'check that the system should send the same new layout to a notification CC address',
  `Owner ${OWNER}.`, 'Low', 'UI, Positive', [
  ...loginMB(),
  s('Open Settings → Email Notifications and add a CC address for New Mail', 'CC: qa12821.cc@softxpertdev.com', 'The CC address is saved'),
  s('In the Operator portal, assign a new mail item to the test mailbox', 'Sender: PSM12821 CC', 'The item is assigned'),
  catchLogin,
  s('Open the copy sent to the CC address and the copy sent to the owner', 'To: qa12821.cc@softxpertdev.com and abdelrhman@softxpertdev.com', 'Both copies have the same subject, white-card layout and content'),
  s('Remove the CC address', 'N/A', 'The CC address is removed'),
]);
const REF1 = 'image - 2026-11-28T132947.760.png (story attachment, saved in 01_Gap-Analysis/attachments)';
C('TC-49', ['AC-02', 'AC-03', 'AC-04'], 'Figma', 'Figma', 'check that the system should render New Mail Delivered matching the reference screenshot: card, heading, divided rows, no header bar',
  `No Figma frame exists; the reference is ${REF1}, compared in reference mode (structure, not pixels). A New Mail Delivered email is received.`, 'High', 'Figma, Positive', [
  catchLogin,
  s('Open the New Mail Delivered email in desktop Chrome at 1440 px', 'N/A', 'The email is displayed'),
  s('Compare the top of the email with the reference', `Reference: ${REF1}`, 'Like the reference: no header bar; a white card; "New Mail Delivered" heading at the top left inside the card'),
  s('Compare the intro line and the rows', 'N/A', 'Like the reference: intro line under the heading, then a divider; rows Mail ID / Mail Sender / Receiving Cost with label left (regular, gray) and value right (bold, dark) and thin dividers between rows'),
  s('Compare the envelope image, link and sign-off area', 'N/A', 'Like the reference: envelope image inside a thin border below the rows; link line; divider; sign-off block with support email and phone (the greeting/sign-off wording stays as before, per the AC-wins decision)'),
]);
C('TC-50', ['AC-02', 'AC-03', 'AC-04'], 'Figma', 'Figma', 'check that the system should render AI Summary Ready in the reference layout instead of the old blue-header design',
  'Old design reference: image-20261129-125054.png; new reference: image - 2026-11-28T132947.760.png. An AI Summary email is received (TC-26).', 'Normal', 'Figma, Positive', [
  catchLogin,
  s('Open the AI Summary email', 'N/A', 'The email is displayed'),
  s('Compare with the old design screenshot', 'Old: image-20261129-125054.png', 'The blue "AI Summary Ready" header bar and the gray details band are gone'),
  s('Compare with the reference layout', `Reference: ${REF1}`, 'The title is a left-aligned heading inside the white card; Sender / Mail ID / Received are label-left/value-right rows with thin dividers, like the reference'),
  s('Check the remaining content', 'N/A', '"Hi <name>,", the intro sentence, "View Summary" link, support sentence and sign-off are still present with the same wording'),
]);
C('TC-51', ['AC-08'], 'Functional', 'Functional', 'check that user should open the same mail-item page from the "View this mail" link in New Mail Delivered as before the redesign',
  `A New Mail Delivered email for ${OWNER} is received; the user is logged in to Mailbox in the same browser.`, 'High', 'Functional, Positive', [
  ...loginMB(),
  catchLogin,
  s('Open the New Mail Delivered email and hover the account/view link', 'N/A', 'The link URL points to appbeta.postscanmail.com (same host/path pattern as the baseline link)'),
  s('Click the link', 'N/A', 'The Mailbox opens the inbox / mail item of the delivered Mail ID'),
  s('Check the Mail ID on the opened page', 'Mail ID from the email row', 'The Mail ID matches the email row value'),
]);
C('TC-52', ['AC-08'], 'Functional', 'Functional', 'check that user should get working mailto/tel links for the support email and phone in the footer',
  'Any received email with the support block (e.g. New Mail Delivered).', 'Normal', 'Functional, Positive', [
  catchLogin,
  s('Open the email and inspect the support email link', 'N/A', 'It is a mailto: link to the same support address as the baseline (e.g. support@postscanmail.com for PostScan Mail)'),
  s('Inspect the phone number', 'N/A', 'The phone (e.g. (800) 624-5866 / 1 (800) 624-5866) is the same as the baseline and, if it was a tel: link before, still is'),
  s('Click the support email link', 'N/A', 'A new-message compose window opens addressed to the support email'),
  s('Check the footer and disclaimers', 'N/A', 'Footer and disclaimer text are present and identical to the baseline'),
]);
C('TC-53', ['AC-G02'], 'Functional', 'Functional', 'check that user should download a billing statement PDF in the new white-card layout with unchanged amounts, dates and line items',
  `Owner ${OWNER} has at least one billing statement on beta. Billing PDFs are in scope (tester decision 2026-11-30); no separate PDF reference exists — judge against the same white-card/rows layout. Before deploy, keep one old PDF as baseline.`, 'High', 'Functional, Positive', [
  ...loginMB(),
  s('Open Settings → Billing Statements', 'N/A', 'The list of statements is displayed'),
  s('Download the latest statement PDF', 'N/A', 'The PDF downloads and opens'),
  s('Check the PDF layout', 'N/A', 'No blue header bar; content in a white card with a left-aligned heading; details in label/value rows with thin light-gray dividers'),
  s('Compare amounts, dates, statement number and line items with the old PDF / statement on screen', 'Baseline: old PDF of the same statement', 'All amounts, taxes, totals, dates, statement number and line items are identical'),
  s('Open the receipt PDF attached to the "Receipt for your PostScan Mail subscription" email (TC-11)', 'N/A', 'It uses the same new layout and the same values'),
]);
C('TC-54', ['AC-G02'], 'Functional', 'Functional', 'check that user should get the new layout on billing PDFs for both an account statement and a per-store statement',
  `Test account ${NEWC('multi')} with two store subscriptions and statements.`, 'Normal', 'Functional, Edge', [
  ...loginMB(NEWC('multi')),
  s('Open Settings → Billing Statements and download the account (summarized) statement', 'N/A', 'The PDF uses the new white-card layout'),
  s('Download a per-store statement', 'Store: each of the 2 stores', 'Each PDF uses the new layout and shows the correct store name and amounts'),
  s('Check a statement with many line items (multi-page if available)', 'N/A', 'Rows continue across pages without overlap; dividers and alignment are kept; totals are on the last page'),
  s('Compare totals with the screen values', 'N/A', 'Totals match exactly'),
]);
C('TC-55', ['AC-08'], 'Authentication', 'Authentication', 'check that user should be sent to the login page when opening an email\'s mail link while logged out',
  `A New Mail Delivered email for ${OWNER} is received; no Mailbox session in the browser (private window).`, 'Normal', 'Authentication, Negative', [
  catchLogin,
  s('Copy the "log in to your account"/view link from the New Mail Delivered email', 'N/A', 'The link URL is copied'),
  s('Open the link in a new private window', 'N/A', 'The Mailbox login page is displayed (no mail data shown before login), same as before the redesign'),
  s('Log in', `email: ${OWNER}, password: 12345678`, 'Login succeeds and the Mailbox opens (same landing page as before the redesign)'),
]);
C('TC-56', ['AC-08'], 'Authentication', 'Authentication', 'check that user should reset the password from the redesigned reset email, and that a used reset link should be rejected',
  `Owner ${OWNER} logged out.`, 'High', 'Authentication, Negative', [
  s('Request a password reset on the Mailbox login page', `URL: ${MB}; email: ${OWNER}`, 'A confirmation is shown'),
  catchLogin,
  s('Open the new "Password Reset Request" email and click "Reset Your Password"', 'N/A', 'The reset-password page opens for this user'),
  s('Set the password', 'new: 12345678, confirm: 12345678', 'A success message is shown'),
  s('Click the same "Reset Your Password" link again', 'N/A', 'The link is rejected (expired/invalid message) and the password is not changed — same behavior as before the redesign'),
  s('Log in with the password', `email: ${OWNER}, password: 12345678`, 'Login succeeds'),
]);
C('TC-57', ['AC-08'], 'Authorization', 'Authorization', 'check that user should not see another account\'s mail item when opening that account\'s email link',
  `A New Mail Delivered email for ${OWNER} is received; a second customer ${NEWC('multi')} can log in.`, 'Normal', 'Authorization, Negative', [
  catchLogin,
  s('Copy the mail/view link from the New Mail Delivered email of the owner account', `To: ${OWNER}`, 'The link URL is copied'),
  ...loginMB(NEWC('multi')),
  s('Paste the owner\'s link into the address bar', 'N/A', 'The other account\'s mail item is not shown: 401/403 or redirect to the default page, same as before the redesign'),
]);
C('TC-58', ['AC-10'], 'UI', 'UI', 'check that the system should render New Mail Delivered and the billing receipt correctly in the catch-all webmail on desktop Chrome',
  'Agreed client (tester decision): the catch-all webmail. New Mail Delivered and Receipt emails are received.', 'High', 'UI, Positive', [
  catchLogin,
  s('Set the Chrome window to 1440×900 and open New Mail Delivered', 'Browser: Chrome latest, Windows', 'The white card is centered with the outer frame; nothing overlaps'),
  s('Check the rows and the envelope image', 'N/A', 'Rows aligned label-left/value-right with dividers; image fits inside the card'),
  s('Open the Receipt for your PostScan Mail subscription email', 'N/A', 'Card, heading and any rows render correctly; the PDF attachment is listed'),
  s('Resize the window to 1024 px width', 'N/A', 'The card stays fully visible without horizontal scroll'),
]);
C('TC-59', ['AC-10'], 'UI', 'UI', 'check that the system should render New Mail Delivered and the billing receipt correctly in the catch-all webmail on desktop Edge',
  'New Mail Delivered and Receipt emails are received.', 'Normal', 'UI, Positive', [
  s('Open the catch-all webmail in Microsoft Edge and log in', `URL: ${CATCH}; user: catchall@softxpertdev.com; password: <CATCHALL_PASSWORD from .env>`, 'The Inbox is displayed'),
  s('Open New Mail Delivered at 1440×900', 'Browser: Edge latest, Windows', 'Same rendering as in Chrome: white card, heading, divided rows, image'),
  s('Open the Receipt email', 'N/A', 'Same rendering as in Chrome'),
  s('Open the message in a new window ("Open in new window")', 'N/A', 'The layout is unchanged in the standalone view'),
]);
C('TC-60', ['AC-11'], 'Mobile view', 'Mobile view', 'check that the system should show the card at full screen width with equal side padding and no horizontal scroll on a mobile viewport',
  'New Mail Delivered email received. Mobile check = catch-all webmail in Chrome DevTools device mode (tester decision).', 'High', 'Mobile view, Positive', [
  catchLogin,
  s('Open New Mail Delivered in a new window and switch DevTools device toolbar to iPhone 13', 'Viewport: 390×844', 'The email is shown at mobile width'),
  s('Check the card width and side padding', 'N/A', 'The card fills the screen width; left and right padding are equal'),
  s('Scroll horizontally', 'N/A', 'No horizontal scrolling is possible'),
  s('Check rows, image and text', 'N/A', 'Text, rows and the envelope image stack vertically and fit the width; dividers and label-left/value-right alignment are the same as desktop'),
]);
C('TC-61', ['AC-11', 'AC-G04'], 'Mobile view', 'Mobile view', 'check that the system should keep label/value alignment and dividers for the billing receipt and Forward Complete on a mobile viewport',
  'Receipt and Forward Complete (3 items, TC-44) emails are received.', 'Normal', 'Mobile view, Positive', [
  catchLogin,
  s('Open the Receipt email in a new window at iPhone 13 size', 'Viewport: 390×844', 'The card fills the width with equal padding'),
  s('Check the receipt details', 'N/A', 'Labels left, values right, thin dividers; no value is cut or pushed out of the card'),
  s('Open the 3-item Forward Complete email at the same size', 'N/A', 'All item rows keep alignment and dividers; tracking number fully visible'),
  s('Switch to Android size', 'Viewport: Pixel 7 (412×915)', 'Same result as on iPhone 13; no horizontal scroll'),
]);
C('TC-62', ['AC-11'], 'Responsiveness', 'Responsiveness', 'check that the system should stack text, rows and images without horizontal scroll at 320 px and 375 px widths',
  'New Mail Delivered, AI Summary and Password Reset emails are received.', 'Normal', 'Responsiveness, Boundary', [
  catchLogin,
  s('Open New Mail Delivered in a new window at 375 px', 'Viewport: 375×667 (iPhone SE)', 'No horizontal scroll; card full width with equal padding'),
  s('Reduce to 320 px', 'Viewport: 320×568', 'No horizontal scroll; values wrap; image scales to the card width'),
  s('Repeat for AI Summary and Password Reset Request at 320 px', 'N/A', 'No horizontal scroll; heading and links wrap inside the card'),
  s('Increase to 768 px (tablet)', 'Viewport: 768×1024', 'The card has its desktop max width and is centered'),
]);
C('TC-63', ['AC-06'], 'Mobile view', 'Mobile view', 'check that the system should keep the card and text readable in the catch-all webmail dark mode',
  'New Mail Delivered email received.', 'Low', 'Mobile view, Edge', [
  catchLogin,
  s('Switch the webmail to dark mode', 'Settings → Preferences → User Interface → dark mode (or the dark-mode toggle)', 'The webmail UI is dark'),
  s('Open New Mail Delivered at desktop and at 390 px', 'N/A', 'The email card is either kept white or fully inverted; text stays readable (no dark text on dark background)'),
  s('Check dividers and the envelope image', 'N/A', 'Dividers remain visible and the image is shown'),
  s('Switch dark mode off', 'N/A', 'The webmail returns to light mode'),
]);

fs.writeFileSync(out, JSON.stringify(cases, null, 2));
console.log(cases.length + ' cases');
