Target: https://operatorbeta.postscanmail.com/mail/upload-mail
Type: PSM-12791 — regression: Upload Mail "1. Label Mail Items" stays unchanged
env: beta

Login as operator_admin. Do NOT upload any mail (no image upload, no submit of sections 2+). Read each TC's steps/expected in PSM-12791_cases.json.

## TC-13 (PSM-T38926) — section still visible
Mail → Upload New Mail (/mail/upload-mail; section only shows when service_site.is_barcode_enabled = 1 — the user turned it on for site 101 on 2026-12-01): heading "1. Label Mail Items", barcode field, Print button; record the other section headings verbatim (numbering).

## TC-14 (PSM-T38927) — Print still starts the DYMO check
Enter barcode 1 → Print enabled → click Print → record the exact message/toast (no DYMO printer here → printer-not-connected type message expected), console messages (failed connections to the local DYMO web service on localhost/127.0.0.1 are expected noise — list them separately; a JS TypeError / undefined service error IS a defect), and that the button returns to a usable state.

## TC-15 (PSM-T38928) — Print disabled while empty
Empty → disabled; type 5 → enabled; clear → disabled (record the `disabled` property each time).
