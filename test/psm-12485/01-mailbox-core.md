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
> SAFETY: read-only. Do not move, forward, scan, shred or delete mail.

## Scenario 1: check that user should see "Government Mail" instead of "Official Mail" for government mail items in the Inbox
1. Log in as abdelrhman@softxpertdev.com, find an Inbox item using the government-mail icon.
2. Hover the icon; record its tooltip (title / aria-label / custom tooltip). Expected "Government Mail", never "Official Mail".

## Scenario 2: check that the system should display the new government building icon for Government Mail items in the Inbox
1. Screenshot the icon close-up (crop) and record its src (government-mail.svg). Download the PSM-12485 attachment is not possible — describe the icon shape and compare with "government building" (columns + pediment).

## Scenario 3: check that the system should display the opened state of the government building icon after a Government Mail item is opened
1. Find a government item that is still unread (or note one already opened). Open it, return to the list; verify the icon switches to government-mail-opened.svg (government building style). Record both icons.

## Scenario 4: check that user should see "Government Mail" in the mail item details
1. Open a government mail item's details; record how the classification is shown (label text + icon). Expected "Government Mail".

## Scenario 5: check that the system should display existing Official Mail items as Government Mail without losing their classification
1. In All Mail Items find government-classified items received BEFORE 2026-10-14 (pre-release); verify they show the government icon/label and that the API classification field is still the government/official class (not standard). Record the API field name/value.

## Scenario 6: check that the system should not display "Official Mail" anywhere in the Mailbox application
1. Visit Inbox, All Mail Items, a folder, Scan Archive, Outgoing Mail lists, Quick Filters, Trash, one government item details, and the search dropdown; run the "official" sweep on each. Expected 0 hits.

## Scenario 7: check that the system should display the Government Mail name and icon consistently in all mail lists
1. For the same government item (by mail ID) compare icon + tooltip in Inbox, All Mail Items and any other list where it appears.

## Scenario 10: check that the system should not change Standard Mail items after the rename
1. Find a Standard Mail item; record its icon src and tooltip/label (must not be government).

## Scenario 11: check that the system should not change Service of Process items after the rename
1. Find a Service of Process item; record icon src (service-of-process.svg) and tooltip/label ("Service of Process").

## Scenario 12: check that the system should show "Government Mail" as the tooltip and alternative text of the new icon
1. Inspect the government icon element: alt, title, aria-label. Expected "Government Mail" (no "Official").
