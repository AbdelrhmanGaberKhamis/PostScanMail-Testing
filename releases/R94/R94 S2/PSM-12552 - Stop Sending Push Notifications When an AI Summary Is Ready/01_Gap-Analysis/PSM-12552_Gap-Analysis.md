# Gap Analysis: PSM-12552 – Stop Sending Push Notifications When an AI Summary Is Ready

**Summary:** A small removal story (5 AC) that only names the push channel. It does not say whether the other "summary ready" signals (in-app notification, real-time update, email, notification-settings toggle) stay or go, which AI Summary triggers it covers, or how QA can prove a push was *not* sent on beta.
**Readiness:** Ready with clarifications (updated 2026-11-11). All 4 Blocking questions are answered (see "Answers" below); the 3 High items in Missing AC are settled by Q1–Q3, and the non-blocking ones are still open.

## Answers to the Blocking questions (2026-11-11, from the tester)
- **Q1 Channels:** All "summary ready" signals are removed: push, in-app notification and any AI-summary email. Only the summary appearing on the item stays. *Impact:* this is wider than the story's AC (push only), so ask the PO to add an AC for it. The tests check that no in-app or email "ready" notification is sent either.
- **Q2 Settings:** No "AI Summary" push option exists, so there is no settings or UI change and no Figma check.
- **Q3 Triggers:** All sources (manual request, re-summarize, the automation rule after scanning, Account API) send no notification.
- **Q4 Evidence:** Backend logs and the developer dashboard, plus a mobile build on a real device.

## Answers to the Non-blocking questions (2026-11-11, from the tester)
- **Zapier:** The "AI Summary Completed" trigger (PSM-12169) keeps firing as today and is regression-tested.
- **Failure:** No notification of any kind (push, in-app or email) is sent when a summary fails or is refused.
- **AC3 scope:** Listing every push type is out of scope. Instead, check that notifications for other requests still work (a sample regression).
- **AC5 flow:** The AI Summary section on the item details screen, in the Mailbox web app and the iOS/Android apps.
- **Change site:** Backend plus a mobile release, so test both the new mobile build and an older installed build.
- **In-flight jobs:** Summaries queued before the deploy may still notify. This is acceptable and is not tested.

**Sources read:** Story description + AC (Jira), sprint R94 S2, parent epic PWTB-9 "Mailbox Enhancements (Labels, Navigation, and UI)", 8 process sub-tasks (all To Do), related PSM-12169 (Zapier "AI Summary Completed" trigger, Done), PSM-12013 (cancelled bug, AI summary automation), `knowledge-base/01_PSM_System_Overview.md` (D.13 Mail operations, D.15 Notifications, Firebase integration, mail lifecycle).
**Limitations:** The story has no comments, attachments, issue links, remote links or Figma link. There is no UI change (Q2), so a Figma check does not apply.

## Missing Acceptance Criteria
- **[High] Scope of channels other than push:** The story only says "push notification". The KB (D.15) lists push, in-app notifications, real-time socket/Pusher events and email for the mailbox. Nobody can test "nothing else changed" until the PO says which of these stay. *Suggested AC:* Given an AI Summary is generated, then no push notification is sent, AND the in-app notification / real-time item update / email (if any) still behave as before [PO to confirm each one].
- **[High] Which AI Summary triggers are covered:** The KB lists manual "AI summary" requests, re-summarize, the automation rule "Generate AI summaries after scanning" and API-key/Zapier usage. AC1 says "when an AI Summary is ready" but names no source. *Suggested AC:* No push notification is sent for an AI Summary created by a manual request, a re-summarize, an automation rule, or an Account API call.
- **[High] Notification-settings toggle for this push type:** If the mobile app or Mailbox notification settings have an "AI Summary ready" push option, the story doesn't say whether it is removed, hidden or left without effect. *Suggested AC:* The "AI Summary" push option is removed from notification settings on Web/iOS/Android; saved values for it are ignored [or: stays visible and has no effect — PO to choose].
- **[Medium] Definition of "existing supported flow" (AC5):** The flow isn't named, so AC5 can't pass or fail. *Suggested AC:* The generated summary is shown on the item details screen (AI Summary section) in the Mailbox web app and the iOS/Android apps, and on the Zapier "AI Summary Completed" trigger payload.
- **[Medium] List of push types for AC3:** "All other push notification types" has no list, so the regression scope is open. *Suggested AC:* Name the push types that must still fire (e.g. New Mail Delivered, Scan Complete, shipment/pickup updates) [PO/dev to provide the list].
- **[Medium] Server-side removal:** The story doesn't say where the change is made. If it's only in the app, older installed app versions will still show the push. *Suggested AC:* The backend no longer sends the "AI Summary Ready" message to Firebase/APNs, so no app version (current or older) receives it.

## Uncovered Scenarios (missing negative / edge paths)
- **[High] AI Summary failure or rejection:** Is a "summary failed" push (or any other push) sent when generation fails, is cancelled, or is refused for oversized content (see PSM-12013)? The story only covers the "Ready" push.
- **[Medium] Jobs in flight at deployment:** Summaries queued before the release but finished after it. Should they still push? This is a one-off risk at deploy time.
- **[Medium] Bulk generation by automation:** One scan batch or automation run creates many summaries. The expected result is zero AI-summary pushes and no delayed burst later, while the "New Mail Delivered" / "Scan Complete" pushes for the same items still arrive.
- **[Medium] Multi-user accounts and fallback:** Today, notifications fall back to the owner when the recipient's user is inactive (KB D.15). Check that the push isn't sent to the owner, sub-users or access users through the fallback path.
- **[Medium] Multiple devices / both platforms on one user:** A user signed in on iOS and Android, or on two devices, gets no AI-summary push on any of them.
- **[Medium] Re-summarize of an existing item:** Gets no push, and the summary updates in place.
- **[Low] Old app versions:** A device on a previous app build gets no push (this confirms the server-side change).
- **[Low] Account states:** An AI summary created for a Suspended / Payment Issue account (where generation is still allowed) gets no push, and the other pushes for that account are unchanged.
- **[Low] Operator remote login:** If an operator who remote-logged into the mailbox requests an AI summary, the customer gets no push.
- **[Low] API-triggered summary:** A summary requested through the Account API key gets no push, and the API response and Zapier trigger are unchanged.

## Affected Areas (regression scope)
- **AI Summary generation:** Manual request, re-summarize, the "Generate AI summaries after scanning" automation rule, and the summary after Open & Scan (Mailbox web, iOS, Android).
- **AI Summary display:** Item details AI Summary section on web and mobile; real-time (Pusher) refresh of the item when the summary completes.
- **Other push notifications:** New Mail Delivered, Scan Complete and the other operation-completion pushes (Firebase), plus device registration for iOS/Android.
- **In-app notifications / bell and badge count (mobile):** No stale "AI Summary Ready" entries, and the iOS badge count is correct.
- **Email notifications:** The "Scan Complete" email and any AI-summary email (if one exists) are unchanged.
- **Notification settings:** Mailbox Settings → Notifications and the mobile app's push settings (if a toggle exists).
- **Zapier "AI Summary Completed" trigger (PSM-12169):** Must still fire with the same payload. It probably uses the same "summary completed" event as the push, so it can easily break by accident.
- **Billing:** The AI-summary fee is still recorded per summary (KB: mail operation fees).
- **Push notification records / clean-up job:** Whether push records are still written for this type (DB, checked only on request).

## Potential Risks
- **[High] Shared completion event:** If the push, the Zapier trigger, the Pusher update and the in-app notification all hang off one "summary completed" event, removing the push could also stop the others. *Mitigation:* the dev should confirm in the tech doc (PSM-12553) that only the push dispatch is removed, and QA should regression-test Zapier and the real-time update.
- **[High] Verification of a "non-event":** Proving no push arrives needs a beta mobile build registered to a test account, or access to push logs/records. Without that, AC1–AC3 can only be checked indirectly. *Mitigation:* agree on the evidence source before execution (real devices on beta, a Firebase/push log, or a DB push-records table).
- **[Medium] Users lose their only "ready" signal:** Summaries can take time, and users who relied on the push may not know a summary is ready. This is a product/UX risk. *Mitigation:* PO confirms the in-app/real-time indicator stays.
- **[Low] App-side handlers left behind:** Leftover notification categories and deep-link handlers in the apps do no harm, but they could reactivate if the backend ever sends the type again.

## Questions for PO/BA
*All questions below were answered on 2026-11-11 (see the Answers sections at the top).*
- **[Blocking] Other channels:** Besides push, should the in-app notification, the real-time item update and any AI-summary email stay exactly as they are? Is any of them removed too?
- **[Blocking] Settings toggle:** Is there an "AI Summary" push option in the Mailbox or mobile notification settings? If so, should it be removed, hidden, or kept with no effect? (If the UI changes, please attach the Figma.)
- **[Blocking] Trigger scope:** Does the change apply to every way a summary is created: manual request, re-summarize, the automation rule after scanning, and the Account API?
- **[Blocking] Test evidence:** How can QA confirm on beta that no push was sent? Options: a beta iOS/Android build on a test account, a Firebase/push log, or a DB push-records table.
- **[Non-blocking] Failure push:** Is there a "summary failed" push, and does it stay?
- **[Non-blocking] AC3 list:** Which push types must be regression-tested under "all other push notifications"?
- **[Non-blocking] AC5 flow:** Is "existing supported flow" the item details AI Summary section on web and mobile (plus the Zapier trigger)?
- **[Non-blocking] Where the change lives:** Backend only, or also a mobile app release? Will older app versions stop getting the push without an app update?
- **[Non-blocking] In-flight jobs:** Is it acceptable for summaries queued before the deploy to still send a push after it?
