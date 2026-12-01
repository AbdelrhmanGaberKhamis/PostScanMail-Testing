# PSM-12552 — Mobile cases on BrowserStack App Live (beta)

Tester drives the device on App Live; Claude checks the server side for each step.
Account: owner abdelrhman@softxpertdev.com (account 600811, user 577211).
Builds: Android "Mailbox - debug" 5.14.0 (418) · iOS: version to be confirmed.

Server-side checks (Claude, read-only):
- `device` table: a row for user 577211 with the device type (gate G0).
- `push_notification` table: rows for user 577211 in the test window, by title
  ("AI Summary Ready" must be absent; "New Mail Delivered" / "Scan Complete" must be present where expected).
- Developer dashboard Logs > Queued Events: no AI Summary PushNotificationEvent.

## G0 — Register the device (do once per device)
1. App Live → Android device → open Mailbox - debug 5.14.0 (418).
2. Log in as abdelrhman@softxpertdev.com and **Allow** notifications.
3. Tell Claude "Android registered" → Claude confirms the `device` row exists.

## PSM-T38395 — no "AI Summary Ready" push on Android (new build)
1. Background the app, lock the screen.
2. Tell Claude "go T38395" → you (or Claude) request an AI summary on a scanned item on the web; note the barcode.
3. Watch the lock screen / notification shade for 10 minutes after the summary appears.
4. Report: any notification received? (screenshot) → Claude checks the DB and Queued Events.

## PSM-T38398 — AI summary visible on item details in the app
1. Open the same item in the app → the AI summary text shows (screenshot).

## PSM-T38400 — in-app notification list / badge
1. Open the in-app notifications list → no "AI Summary Ready" entry; badge did not increase (screenshot).

## PSM-T38399 — other pushes still arrive
1. Keep the app in the background.
2. Tell Claude "go T38399" → a new mail item is assigned and an Open & Scan is completed by the operator.
3. Report: "New Mail Delivered" and "Scan Complete" pushes received (screenshots) → Claude confirms the DB rows.

## PSM-T38396 — older build gets no AI push
Needs an older Android/iOS build installed (e.g. iOS 5.9 on App Automate). Same steps as T38395.

## PSM-T38394 — iOS (new build) — after the iOS version is confirmed. Same steps as T38395.
## PSM-T38397 — iOS + Android at the same time — both devices registered (G0), then T38395 steps; no AI push on either.
