# D1 — Double divider lines with an empty gap in redesigned emails — FILED as PSM-12865 (2026-12-03)

**Title:** [Mailbox][Emails] Two divider lines with an empty gap appear before the footer in Consolidation Cancelled, Request cancelled, Item Transferred and Form 1583 accepted emails

**Description:**
The PSM-12821 email layout shows two thin divider lines one after the other, with an empty band between them, just above the footer (support email and phone). This happens when the last block of the email body ends with a bottom border (the reason block, the last label/value row or the address block) and the footer row starts with its own top border. The new design should show only one divider before the footer.

Affected emails on beta, in the new design:
| Email | Subject | Example (UTC) | Recipient |
|---|---|---|---|
| Consolidation cancelled | Your Consolidation Request is Cancelled | 2026-12-02 22:14:31 | monatest6@softxpertdev.com |
| Operation cancelled | Your scan request has been cancelled | 2026-12-02 19:48:14 | monatest6@softxpertdev.com |
| Item transferred | Item Transferred | 2026-12-03 00:23:39 | psm12822.36312@softxpertdev.com |
| Form 1583 accepted | Your USPS Form 1583 has been accepted! | 2026-12-03 11:17:14 | qa.r94reg.q3b@softxpertdev.com |

The emails I checked that don't show the problem: New Mail Delivered, Scan Complete, Forward Complete, Consolidate Complete, Undo, Welcome, Password, Billing and Account emails (18 compared in total).

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/ and sign in as anaheim-admin@softxpertdev.com.
2. Go to **Requests** and open a pending **Scan** request of any customer of the Anaheim store.
3. Click **Cancel**, type the reason "QA double line test" and confirm.
4. Open the email "Your scan request has been cancelled" that the customer receives (catch-all inbox for @softxpertdev.com).
5. Look at the area between the cancellation reason and the support email/phone at the bottom.

You can reproduce the same with any of the following:
- cancelling a consolidation request (Requests → Consolidation → Cancel);
- transferring a mail item to another recipient with a comment;
- accepting a Form 1583 (Customers → customer → Form 1583 → Accept).

**Expected Results:**
Only one thin divider line separates the email body from the footer, with no empty band.

**Actual Results:**
Two divider lines appear one after the other with an empty gap (about 20 px) between them: the bottom border of the last body block and the top border of the footer.

**Attachments:**
- ConsolidationCancellationMail.png
- MailOperationCancellationMail.png
- TransferItemsMail.png
- ConsentFormStatusEmail.png

These are renders of the received emails. The user's own screenshots of Consolidation Cancelled and Form 1583 are also available.

**Environments:** Beta (appbeta / operatorbeta, mail server 98.93.164.254). Seen in the email HTML itself, so it shows in every email client.

**Reproducibility:** Always. It shows in every received email of these 4 types since the redesign deploy (2026-12-02 17:20 UTC).

**Severity:** Low (cosmetic)

**Priority:** Low

**Related Test Case(s) / Requirement(s):**
- PSM-12821, AC "Email Layout": clean card with single thin dividers.
- Zephyr cycle PSM-R12: the Consolidation cancelled, Operation cancelled, Item Transferred and Form 1583 status cases.

**Technical Details:**
These are email templates, so there is no failing request and nothing in the console. In the HTML, the last body block has `border-bottom: 1px solid #E5E7EB` (for example the 1583 address `<div>` and the last label/value `<tr>`). The footer `<td>` that follows has `padding: 20px 0 0 0; border-top: 1px solid #E5E7EB`. The fix is to remove one of the two borders.

**Jira fields (on approval):**
| Field | Value |
|---|---|
| Type | Bug |
| Is Live | No |
| Reported by Tester | Yes |
| Reported By Developer | No |
| Sprint | R94 S3 (11180) |
| Link | Relates to PSM-12821 |

**Assignee + Caused By (suggested):** nader.hany. He is the assignee of the story's Development sub-task, PSM-12825.

---

## PO question — posted on PSM-12821 (comment 61518, 2026-12-03)

Two redesigned emails use a title that is not the subject. The old emails had no title. Which title should each email show?
1. **Password change:** the title is "Password Changed" but the subject is "PostScan Mail Password change". Keep "Password Changed", or use the subject?
2. **Email as PDF (item content):** the title is always "Item Content", but the subject is user-defined ("Scanned Mail Item: Mail ID …"). Keep "Item Content", or use the subject?

Also, minor: in the **Account closed** email, the title "Your PostScan Mail account has been closed." is followed by the first sentence "Your PostScan Mail account has been closed, any mail…", so the same line appears twice. Is that acceptable?
