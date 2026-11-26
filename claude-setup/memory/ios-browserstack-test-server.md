---
name: ios-browserstack-test-server
description: "iOS mobile testing runs on BrowserStack App Automate against the PSM TEST server; app id, account, driver script and popup gotchas"
metadata:
  node_type: memory
  type: reference
  originSessionId: 6ebb728b-28b6-422f-925e-03be922ab0cf
  modified: 2026-11-25T11:44:20.890Z
---

iOS mobile testing setup, from 2026-11-25:
- This PC is Windows, so iOS runs on **BrowserStack App Automate**. The account is Helmy's (helmyelmangoury1), on the **Free plan (100 minutes, shared with Helmy, 5 parallel sessions)**. The keys are in .env as BROWSERSTACK_USERNAME and BROWSERSTACK_ACCESS_KEY.
- **App:** custom_id `mailbox-ios-test-5.11-992` (5.11 build 992, TEST server). Also uploaded: `mailbox-ios-5.12-995`.
- **Device:** iPhone 15, iOS 17. BrowserStack project "PMM - Mailbox iOS".
- **Driver:** `node tools/bs_ios.js start|shot|src|tap|type|tapxy|status|stop`. The session id goes to .bs_session, which is gitignored. `type ... @PW` types the password without printing it.
- **Environment file:** environments/test.json.
- **Test Manager:** https://manager-test.postscanmail.com (helmy / 1234).
  - Add Customer fails there: the Plan list is empty for every store tried (6, 8, 11, 102, 109).
  - The user picked existing customer **593241**: Amr.Ibrahim.mohamed1997+demo1118@softxpertdev.com, password 12345678, Daniel Carter (Business), stores 6 and 568.
- **Popup gotchas:**
  - Never set autoAcceptAlerts. It taps "Update Now" on the 5.12 update popup and opens the App Store.
  - Tap "Later" by coordinates (130,495), then "Allow" for notifications. The update popup can show again after Allow.
- **Login screen ids:** `login.email`, `login.password`, then the "LOG IN" button. After login the app lands on the HomePageView (New / Opened / Saved tabs).
- The user wants to watch runs: open the session's browser_url (from the sessions API) at the start.

See [[faster-execution]], [[no-team-accounts]].
