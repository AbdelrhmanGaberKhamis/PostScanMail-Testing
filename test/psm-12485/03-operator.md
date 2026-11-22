Target: https://operatorbeta.postscanmail.com/
Type: Zephyr PSM-12485 — Rename "Official Mail" to "Government Mail" and update icon
env: beta
Source: zephyr/PSM-12485_Government_Mail_Rename_Zephyr.csv (scenario names = Zephyr case names, keep them verbatim)

> Story ACs: the classification name changes from "Official Mail" to "Government Mail" across Mailbox and Operator; it uses the new government building icon (attachment "image (102).png" on PSM-12485); name and icon consistent everywhere; existing Official Mail items show as Government Mail without losing classification; mail details and existing operations work; Standard Mail and Service of Process unaffected.
> App facts: Mailbox login https://appbeta.postscanmail.com/login (Email + Password, "Log in"); 2FA popup → Cancel, "Share Your Feedback" → X. abdelrhman@softxpertdev.com (account 600811, password 12345678 — never print; user change 2026-10-18, was tj@) is the Mailbox test account: the inbox list renders /assets/images/icons/items/government-mail.svg (and government-mail-opened.svg once opened) and service-of-process(-opened).svg as per-item classification icons; the words "Official"/"Government" are NOT in the list text, so look in tooltips (title), alt/aria-label, item details, filters/search options and action dialogs. Mail item API: GET ml-api-beta.maillabs.com/api/v2/items?… — record the classification field name/value it returns for government items (e.g. "official" vs "government") as evidence for the PO gap "is only the label renamed or the stored value too".
> Operator portal: https://operatorbeta.postscanmail.com/ (operator_admin anaheim-admin@softxpertdev.com). Remote login: Customers → Search → "Remote Login" icon in the row.
> Sweep for the old term with a case-insensitive search of document text + title/alt/aria-label/placeholder/option text for "official".
> Known console noise (record, do not raise): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, HelpScout Beacon init failure; login reCAPTCHA "Invalid domain for site key".
> Keep traffic light: ~3 s between page loads, no polling loops (beta rate-limits). If ml-api-beta stops answering, stop and report BLOCKED.
> SAFETY: the user ALLOWED saving ONE test mail item classified as Government Mail (Scenario 17). Record the created item's mail ID. Everything else is read-only: no deleting, shipping, shredding, or editing other items or customers.

## Scenario 14: check that operator should see "Government Mail" instead of "Official Mail" in the Operator mail lists
1. Log in as operator_admin. Find the store's mail items list(s); locate government items; record the classification label/tooltip. Expected "Government Mail".

## Scenario 15: check that operator should see the government building icon for Government Mail in the Operator app
1. Record the icon src for government items in the Operator lists and describe it (government building).

## Scenario 16: check that operator should see "Government Mail" in the Operator mail item details
1. Open a government item's details; record classification label + icon.

## Scenario 17: check that operator should select "Government Mail" as the classification when processing a new mail item
1. Start the operator flow for adding/processing a new incoming mail item for customer abdelrhman@softxpertdev.com (account 600811). Open the classification options: verify "Government Mail" is listed (with the new icon) and "Official Mail" is not; also record the other options (Standard Mail, Service of Process…).
2. Select "Government Mail" and save the test item (minimal required fields; sender e.g. "QA Test Gov Agency"). Record its mail ID.
3. Log in to the Mailbox as abdelrhman@softxpertdev.com (or use remote login) and verify the new item shows the government icon / "Government Mail".

## Scenario 18: check that the system should display existing Official Mail items as Government Mail in the Operator app
1. Find government items created before 2026-10-14 in the Operator; verify they show Government Mail + new icon.

## Scenario 19: check that the system should not display "Official Mail" anywhere in the Operator application
1. Sweep for "official" on the Operator mail lists, filters, item details and classification dropdowns. Expected 0 hits.

## Scenario 20: check that operator should filter mail items by the Government Mail classification
1. In Operator mail list filters select the government classification; verify the option name "Government Mail" and that results are government items only. If no such filter exists, BLOCKED with that reason.

## Scenario 21: check that the system should keep Standard Mail and Service of Process unchanged in the Operator app
1. Record label + icon of a Standard Mail and a Service of Process item in the Operator.

## Scenario 22: check that operator should see Government Mail in the customer Mailbox during remote login
1. Customers → search abdelrhman@softxpertdev.com → Remote Login icon. In the new tab, find a government item; verify icon + tooltip "Government Mail". Remote login may stall on /login (known bug): wait 30 s and retry once.

## Scenario 27: check that the system should display Government Mail correctly in the Operator web at tablet width
1. At 1024x768 open the Operator mail list with a government item; verify the icon/label are not clipped.
