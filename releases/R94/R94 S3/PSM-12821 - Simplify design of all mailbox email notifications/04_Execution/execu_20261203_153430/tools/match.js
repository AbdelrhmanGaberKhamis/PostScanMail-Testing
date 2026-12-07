// node match.js <junk.json> <out.json>  -> per mailable: candidate UIDs (latest 6 by date)
const fs = require('fs');
const rows = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const B = "(?:PostScan Mail|DEMO|[A-Za-z0-9&'. ]{2,40}?)";
const M = [
  ['AccountCreatedMail', `^Welcome to ${B}!$`],
  ['AccountTransferredMail', `^Welcome to ${B}$`],
  ['UserCreatedMail', `^(You have been invited to access .+ on PostScan Mail|Welcome to ${B})$`],
  ['NotifyUserWithCompleteRegisterationMail', `^Welcome to ${B}$`],
  ['ForgotPasswordMail', `^Password Reset Request ?[–-] ?${B}$`],
  ['ChangePasswordMail', `^${B} Password change$`],
  ['ForceResetPasswordMail', `^${B} - Reset Password$`],
  ['DeleteUserMail', `^${B} User Account Deleted$`],
  ['BillingStatementSummarizedEmail', '^Receipt for your PostScan Mail subscription$'],
  ['CreditCardExpirationMail', '^Your credit card expires soon!$'],
  ['AccountFinalNoticeMail', '^Your PostScan Mail account will be closed soon\\.?$'],
  ['AccountForceCardChangeFinalNoticeMail', '^Your PostScan Mail account is about to be closed$'],
  ['AccountTerminationMail', '^Your PostScan Mail account has been closed\\.?$'],
  ['SubscriptionClosedMail', '^Your Store Subscription has been closed\\.?$'],
  ['NotifyUserWithGracePeriodMail', '^Account in Grace Period$'],
  ['NotifyAccountWithSuspensionMail', '^Account Suspension$'],
  ['AlertRecurlyAccountsToUpdate', '^Please update your payment information$'],
  ['SubscribeToAddressMail', '^New Address Notification$'],
  ['EditAccountAddressMail', '^Address Change Notification$'],
  ['DeactivateAddressMail', '^Address Removal Notification$'],
  ['RestoreAccountAddressMail', '^Address Restoring Notification$'],
  ['AssignCompletedMail', `^${B} – New Mail Delivered$`],
  ['ScanCompletedMail', `^${B} – Scan Complete$`],
  ['AiSummaryCompletedMail', `^${B} – AI Summary`],
  ['ForwardCompletedMail', `^${B} – Forward Complete$`],
  ['ConsolidationCompleteMail', '^Consolidate Complete$'],
  ['ConsolidationCancellationMail', '^Your Consolidation Request is Cancelled$'],
  ['MailOperationCancellationMail', '^(Request cancelled|Your .+ request has been cancelled)$'],
  ['UndoOperationMail', '^(Your .+ has been (undone|restored)|.+ Undone|Undo .+)$'],
  ['TransferItemsMail', '^Item Transferred$'],
  ['ItemContentMail', '^Scanned Mail Item: Mail ID'],
  ['ConsentFormStatusEmail', '^Your USPS Form 1583 has been (accepted|declined)!?$'],
  ['ConsentFormDeclinedReasonsMail', '^Your USPS 1583 Form has been declined$'],
  ['NotifyUserWithReceivedConsentFormMail', '^(Thank you for completing Form 1583|We’ve received a notarized USPS Form 1583)'],
  ['NotifyToComplete1583Mail', '^Submit your USPS Form 1583$'],
  ['NotifyCustomerWithNewRecipientMail', '^New Recipient Added$'],
  ['TrustpilotInvitationMail', '^How has your experience been with PostScan Mail\\?$'],
];
const t = (d) => { const x = Date.parse(d); return isNaN(x) ? 0 : x; };
const out = M.map(([m, re]) => {
  const r = new RegExp(re, 'i');
  const hits = rows.filter((x) => r.test(x.subject.trim())).sort((a, b) => t(b.date) - t(a.date));
  return { mailable: m, pattern: re, total: hits.length, latest: hits.slice(0, 120).map((h) => ({ uid: h.uid, date: h.date, to: h.to, subject: h.subject })) };
});
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
for (const o of out) console.log(String(o.total).padStart(5), o.mailable, o.latest[0] ? `| ${o.latest[0].date.slice(0, 25)} | ${o.latest[0].subject}` : '| NONE');
