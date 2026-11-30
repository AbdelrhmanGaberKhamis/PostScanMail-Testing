# Gap Analysis: PSM-12821 – Simplify design of all mailbox email notifications

**Summary:** The story describes the new shared layout well (white card, heading inside the card, label/value rows, no blue header), but its scope ("mailbox" in the title vs "all platform emails" in the description), the target email clients and the outer frame are undefined, and the design reference contradicts the "content unchanged" AC. QA also has no defined way to trigger and receive all 40 email types on beta.
**Readiness:** Not ready
**Sources reviewed:** Story description + AC, 1 comment (billing PDFs question, unanswered), attachments `image - 2026-11-28T132947.760.png` (new design, "New Mail Delivered"), `image-20261129-125054.png` (current "AI Summary Ready" email), `email.html` (catalog of 40 current mailbox-user emails with subjects and templates), KB sections on notifications (D.x Notifications, mail lifecycle, known issues #10–11).

## Email inventory (from email.html — 40 mailbox-user mailables)
| Group | Emails |
|---|---|
| Account & onboarding (5) | AccountCreatedMail, AccountTransferredMail, UserCreatedMail, NotifyUserWithCompleteRegisterationMail, RetailAccountCreatedMail (ShipDesk) |
| Password & security (5) | ForgotPasswordMail, ChangePasswordMail, ForceResetPasswordMail, DeleteUserMail, RetailUserForgotPasswordMail (ShipDesk) |
| Billing & lifecycle (9) | BillingStatementSummarizedEmail, CreditCardExpirationMail, AccountFinalNoticeMail, AccountForceCardChangeFinalNoticeMail, AccountTerminationMail, SubscriptionClosedMail, NotifyUserWithGracePeriodMail (disabled in code per KB), NotifyAccountWithSuspensionMail, AlertRecurlyAccountsToUpdate |
| Address changes (4) | SubscribeToAddressMail, EditAccountAddressMail, DeactivateAddressMail, RestoreAccountAddressMail |
| Mail operations (10) | AssignCompletedMail (New Mail Delivered), ScanCompletedMail, AiSummaryCompletedMail, ForwardCompletedMail, ConsolidationCompleteMail, ConsolidationCancellationMail, MailOperationCancellationMail, UndoOperationMail, TransferItemsMail, ItemContentMail (Email as PDF) |
| Consent / Form 1583 (4) | ConsentFormStatusEmail, ConsentFormDeclinedReasonsMail, NotifyUserWithReceivedConsentFormMail, NotifyToComplete1583Mail |
| Other (3) | NotifyCustomerWithNewRecipientMail, TrustpilotInvitationMail, SubmitGuestShipmentMail (ShipDesk) |

## Missing Acceptance Criteria
- **[High] Email scope is contradictory:** The title says "mailbox email notifications", the description says "all PostScan Mail emails … and all other platform emails". The KB lists ~66 transactional emails (incl. operator, store, manager alerts and ShipDesk); the attached catalog has 40 mailbox-user emails, 3 of them ShipDesk-branded. *Suggested AC:* "The new layout applies to the 40 mailbox-user emails listed in email.html; operator, manager, store and ShipDesk emails are out of scope (or listed explicitly)."
- **[High] Target email clients undefined:** "Agreed desktop email clients" and the mobile clients are not named, so AC-Desktop/Mobile and the DoD cannot pass or fail. Outlook desktop (Word engine) commonly breaks card widths, padding and divider styling. *Suggested AC:* "Layout verified in Gmail web, Outlook web, Outlook desktop (Windows) and Gmail/Apple Mail on iOS and Android."
- **[High] Design reference contradicts "content unchanged":** The reference screenshot has no "Hi <name>," greeting, a different sign-off ("PostScan Mail Team" only vs current "Thanks, PostScan Mail Support" + team footer) and a sentence-style link instead of "View Summary". AC says greeting, sign-off and links stay unchanged. *Suggested AC:* "The screenshot defines layout only; all existing wording (greeting, intro, CTA text, sign-off, footer) is preserved."
- **[High] Outer frame is an open Product decision:** The screenshot shows a light-gray outer frame around the white card; the description says it is undecided. Not testable until decided. *Suggested AC:* "The card sits on a #F5F6F8 outer background" or "no outer frame (white edge-to-edge)".
- **[Medium] No measurable design specs:** Card width, padding, heading size/weight, divider color, row height, link color and the mobile breakpoint are not given; "dark enough for normal readability" is not measurable. *Suggested AC:* "Body text contrast ≥ 4.5:1 (WCAG AA); card max-width 560–600 px; dividers 1 px light gray" — or a Figma frame to compare against.
- **[Medium] Title source for emails without a fixed title:** ItemContentMail uses a user-defined subject and UndoOperationMail uses operation-dependent subjects; some emails (welcome, password) have no current header title. *Suggested AC:* "Where an email has no existing header title, the heading is <subject / fixed text>."
- **[Medium] Billing PDFs:** Comment from 29-11 asks whether billing PDFs are included — unanswered. *Suggested AC:* "Billing statement PDFs are out of scope" (or in scope with their own reference).

## Uncovered Scenarios
- **[Medium] Emails with no detail rows:** Password reset, welcome, Form 1583 reminder, Trustpilot invitation have no label/value rows — expected layout (heading + intro + body inside the card) is not described.
- **[Medium] Multi-item and table emails:** Billing statement summary (line items, totals), Forward/Consolidation complete and Transfer with several items, Form declined reasons (list). How rows/lists render in the new row style is not defined.
- **[Medium] Long values and wrapping:** Long sender names, long addresses, long mailbox names, large amounts — right-aligned values must wrap without breaking alignment or forcing horizontal scroll on mobile.
- **[Medium] Optional envelope image missing:** "New Mail Delivered" image is setting-dependent; layout without the image (no empty box/gap) is not defined.
- **[Medium] Brand / white-label identity:** Emails use the brand/store name (e.g. "Sample Mail Center") and store signature partial; whether a brand logo existed in the removed blue header and where it goes now is not stated.
- **[Low] Dark mode:** Gmail/Apple Mail dark mode may invert the white card and gray dividers; expected behavior not stated.
- **[Low] CC recipients and inactive-user fallback:** Notification CC addresses and owner fallback receive the same email — should be the same layout (likely, but unstated).
- **[Low] Plain-text part:** If emails have a text/plain alternative, it should stay unchanged.
- **[Low] Accessibility:** Heading as a real heading, image alt text kept, links distinguishable from body text.

## Potential Risks
- **[High] No way to receive emails on beta:** No mail catcher (Mailtrap/Mailpit) is documented for beta; several emails are triggered only by scheduled jobs (card expiry on the 1st, final notice, Form 1583 reminder — known broken per KB #10) or destructive actions (account termination, user delete). *Mitigation:* dev provides a rendered-preview endpoint/command or a mail catcher; prepared test accounts per email (never team accounts).
- **[High] Shared-layout change regresses every email at once:** One partial change affects 40+ templates; content can be lost silently (missing variable, dropped footer/disclaimer). *Mitigation:* capture a before baseline of every email on beta now (email.html catalog + live samples), then compare content field-by-field after deploy.
- **[Medium] Email-client CSS support:** Modern CSS (flex, border-radius, max-width, media queries) is unsupported in Outlook desktop and partially in Gmail app; layout may collapse. *Mitigation:* table-based layout + Litmus/Email on Acid or real-client checks.
- **[Medium] Known pre-existing issues may be mistaken for regressions:** KB: Forward Complete emails miss envelope details; "Account in Grace Period" email disabled in code; Form 1583 reminder command not registered. *Mitigation:* record them as pre-existing, not new defects.
- **[Low] Subject lines regress through the same change:** subjects are separate from the layout but in the same mailables. *Mitigation:* verify every subject against the catalog list.

## Questions for PO/BA
- **Scope:** Only the 40 mailbox-user emails in email.html, or also operator/manager/store/ShipDesk emails?
- **Email clients:** Which desktop and mobile clients are "agreed"?
- **Test access:** How will QA receive each email on beta (real inbox, mail catcher, preview endpoint)?
- **Reference vs content:** Is the screenshot layout-only, with greeting/sign-off/CTA wording kept as today?
- **Outer frame:** Light-gray frame as in the screenshot, or none?
- **Billing PDFs:** In or out of scope?
- **Specs:** Is there a Figma frame or measurable spec (widths, colors, contrast), or is the screenshot the only baseline?

## Decisions (tester, 2026-11-30)
- **Scope:** The 40 mailbox-user emails in email.html (incl. 3 ShipDesk). Operator/manager/store emails out of scope.
- **Email clients:** Desktop = Gmail web + Outlook web (Chrome); Mobile = Gmail app (iOS via BrowserStack) + mobile-width web view.
- **Email access on beta:** Catch-all Roundcube inbox (catchall@softxpertdev.com, creds in .env CATCHALL_*) receives every @softxpertdev.com email.
- **Reference vs content:** AC wins — screenshot is layout-only; greeting, intro, CTA text, sign-off, footer stay exactly as today.
- **Outer frame:** Accept either (gray frame or none), but it must be the same on every email.
- **Billing PDFs:** IN scope — billing statement PDFs get the new design too (no separate reference given: judge against the same white-card/rows layout).
- **Visual checks:** Screenshot in reference mode (card, heading, rows, dividers); measurable: text contrast ≥ 4.5:1 (WCAG AA), no horizontal scroll on mobile.
- Gap analysis not posted to Jira.
