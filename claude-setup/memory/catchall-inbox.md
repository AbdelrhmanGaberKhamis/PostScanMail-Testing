---
name: catchall-inbox
description: All @softxpertdev.com test emails land in one Roundcube catch-all inbox; creds in .env (CATCHALL_*)
metadata:
  node_type: memory
  type: reference
  originSessionId: 58079ce6-09d9-46bc-83b8-93858fe33f66
  modified: 2026-11-30T15:43:32.369Z
---

Every email sent to any @softxpertdev.com test account (beta/prestage/stage) can be read in the catch-all webmail:
URL https://webmail.softxpertdev.com/?_task=mail&_mbox=INBOX, login catchall@softxpertdev.com, password in `.env` as CATCHALL_PASSWORD (also CATCHALL_EMAIL, CATCHALL_WEBMAIL_URL). Never print the password.

Use it to verify email notifications (layout, subject, content) — first used for PSM-12821 (email redesign, 2026-11-30). Filter by the To: address of the test account.
Related: [[postscanmail-beta-env-facts]], [[prestage-env]], [[stage-env]]
