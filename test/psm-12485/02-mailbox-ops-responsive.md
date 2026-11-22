Target: https://appbeta.postscanmail.com/login
Type: Zephyr PSM-12485 — Rename "Official Mail" to "Government Mail" and update icon
env: beta
Source: zephyr/PSM-12485_Government_Mail_Rename_Zephyr.csv (scenario names = Zephyr case names, keep them verbatim)

> Story ACs: the classification name changes from "Official Mail" to "Government Mail" across Mailbox and Operator; it uses the new government building icon (attachment "image (102).png" on PSM-12485); name and icon consistent everywhere; existing Official Mail items show as Government Mail without losing classification; mail details and existing operations work; Standard Mail and Service of Process unaffected.
> App facts: Mailbox login https://appbeta.postscanmail.com/login (Email + Password, "Log in"); 2FA popup → Cancel, "Share Your Feedback" → X. abdelrhman@softxpertdev.com (account 600811, password 12345678 — never print; user change 2026-10-18, was tj@) is the Mailbox test account: the inbox list renders /assets/images/icons/items/government-mail.svg (and government-mail-opened.svg once opened) and service-of-process(-opened).svg as per-item classification icons; the words "Official"/"Government" are NOT in the list text, so look in tooltips (title), alt/aria-label, item details, filters/search options and action dialogs. Mail item API: GET ml-api-beta.maillabs.com/api/v2/items?… — record the classification field name/value it returns for government items (e.g. "official" vs "government") as evidence for the PO gap "is only the label renamed or the stored value too".
> Operator portal: https://operatorbeta.postscanmail.com/ (operator_admin anaheim-admin@softxpertdev.com). Remote login: Customers → Search → "Remote Login" icon in the row.
> Sweep for the old term with a case-insensitive search of document text + title/alt/aria-label/placeholder/option text for "official".
> Known console noise (record, do not raise): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, HelpScout Beacon init failure; login reCAPTCHA "Invalid domain for site key".
> Keep traffic light: ~3 s between page loads, no polling loops (beta rate-limits). If ml-api-beta stops answering, stop and report BLOCKED.
> SAFETY: only reversible actions — Favorite then un-Favorite; move to a folder then move back to the Inbox. Open the Scan / Forward / Shred / Pickup dialogs but NEVER submit them.

## Scenario 8: check that user should filter or search mail items by the Government Mail classification
1. Log in as abdelrhman@softxpertdev.com. Open the search dropdown / filter options; look for a classification filter. If it exists, select Government Mail and verify only government items are returned and the option reads "Government Mail". If no classification filter exists, try searching "Government" and record the result; report the absence as an observation (verdict PASS if no filter exists by design is unknown → BLOCKED with "no classification filter in the UI").

## Scenario 9: check that user should perform existing mail operations on a Government Mail item and keep its classification
1. On a government item: Favorite → verify → un-Favorite. Move to an existing folder → verify → move back to Inbox. After each, verify the icon/tooltip still read Government Mail.
2. Open the action dialogs (Scan, Forward, Shred, Pickup) without submitting; verify no errors and record any classification text shown in them.

## Scenario 13: check that the system should keep Government Mail displayed correctly after refreshing the page
1. With a government item visible, reload; verify icon and tooltip unchanged.

## Scenario 25: check that the system should display the Government Mail icon and label correctly at desktop resolutions
1. At 1920x1080, 1366x768, 1280x720 screenshot the list row of a government item; verify the icon is not clipped, distorted or misaligned.

## Scenario 26: check that the system should display Government Mail correctly in the Mailbox mobile web view
1. At 390x844 open the inbox (mobile layout) and a government item details; verify the icon and label render correctly.
