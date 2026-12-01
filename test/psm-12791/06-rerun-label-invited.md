Target: https://operatorbeta.postscanmail.com/mail/upload-mail
Type: PSM-12791 — re-run after the user's data changes: Upload Mail "1. Label Mail Items" (barcode labels now ON for site 101) + Invited customer (TC-04 part)
env: beta

Login as operator_admin. Read-only except typing into the barcode field and clicking its Print button. Do NOT upload any mail. Read each TC's steps/expected in PSM-12791_cases.json.
Context: the first run found the section hidden because service_site 101 had is_barcode_enabled = 0. The user turned it on (verified is_barcode_enabled = 1 at 2026-12-01 ~13:05Z). Log out/in fresh so the operator profile (userData.Me.service_site) is reloaded.

## TC-13 (PSM-T38926) — section visible
Mail → Upload New Mail (/mail/upload-mail): heading "1. Label Mail Items", barcode field, Print button. Record ALL section headings verbatim (expected: "1. Label Mail Items", then "2. Choose Mail Type"…). Check the Bulk Upload and Upload By Customer tabs too and record where the section appears.

## TC-15 (PSM-T38928) — Print disabled while empty
Empty → disabled; type 5 → enabled; clear → disabled (record the `disabled` property each time).

## TC-14 (PSM-T38927) — Print still starts the DYMO check
Enter barcode 1 → Print enabled → click Print → record the exact message/toast (no DYMO printer on this PC → printer-not-connected / install-DYMO type message expected, e.g. "Please install a compatible DYMO printer."), console messages (failed connections to the local DYMO web service on localhost/127.0.0.1 are expected noise — list them separately; a JS TypeError / undefined dymoPrinterService error IS a defect), any API call made (e.g. barcode generation) with status, and that the button returns to a usable state.

## TC-04 (PSM-T38917) — Invited status (read-only)
The user approved viewing (read-only, change nothing, no resend invite) the existing Invited customer "Noha A", mailbox 24414. Customers → Status filter Invited → search 24414 → click the row (if the row opens no details page, record that and what the row shows). On the details page record Status and printer icon count (`img.printer, img[src*="printing.png"]`) = 0, page text has no "Print Customer Label". Screenshot.
