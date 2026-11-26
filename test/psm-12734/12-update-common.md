# PSM-12734 – UPDATE 2026-11-26 (tester): new expected behaviour
For a customer with a deactivated / closed store subscription these actions are now ENABLED (front + backend), on items assigned BEFORE and AFTER the deactivation:
- Move to folder · Star (favorite) · Download content · Email as PDF
Every other operation on items assigned AFTER the deactivation/closure stays restricted ("Action Not Allowed" — "This mail item cannot be processed because it belongs to a closed or deactivated store subscription."):
Open & Scan, Rescan, Forward, Pickup, Discard, Shred, Return to Mailroom, Transfer, Consolidate, AI summary, Move to Trash.
Items assigned BEFORE keep today's behaviour (the request dialog opens normally / or the item's existing pending-request rule).
Rules: NEVER submit a real request (Open & Scan, Forward, Pickup, Discard, Shred, Return, Transfer, Consolidate): open the dialog/wizard, record what you see, Cancel. NEVER Transfer anything.
The 4 enabled actions you DO perform for real, then undo: star → unstar; Move To QA12734 → move back to Inbox; Download → record the file name/size (or the download request); Email as PDF → open the dialog, send to the account's own email if the form asks, record the success toast.
Record per item × action: "allowed (what happened)" / "Action Not Allowed — exact text" / "disabled/hidden" / other message (exact). Screenshot every unexpected result.
Mailbox: https://appbeta.postscanmail.com/login — close 2FA / "Share Your Feedback" popups. Barcodes are not unique system-wide: identify rows by barcode in the account's own inbox + the address pill.
Never cd into the session folder (MAX_PATH); use absolute paths. Never use playwright-cli run-code.
