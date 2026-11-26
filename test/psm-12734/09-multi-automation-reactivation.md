Target: https://appbeta.postscanmail.com/login
Type: PSM-12734 — automations / Auto Scan skip covered items, HIPAA remote view, then reactivation of Store B (no retroactive rules, pending requests kept), Cleveland 1583 cycle
env: beta

FINAL WAVE — runs alone after every other qa12734_multi spec. Stateful, in order, one session. Account: qa12734_multi (814092, user 806713, alias 837573). Destructive actions approved for this account.
Reserved pending ops: Store B Anaheim (site 101, operator anaheim-admin@): **20818673** (859978), **20816289** (859620) while Store B is still unsubscribed; **20816287** (859619) after reactivation. Store A Albuquerque (site 1022, operator albuquerque-admin@): **20823468** (116518), **20823469** (116519).
Assign: `MSYS_NO_PATHCONV=1 node tools/psm12734_data.js assign <operatorEmail> <opId> 806713 837573`.

## Part 1 — rules ON, then new items arrive
1. Settings → automation / Mail Handling rules: enable "Enable Auto Scan" (scan all incoming mail) and create a user rule acting on ALL items: "Star / add to favorites" (or "Move to folder QA12734") for every new item. If there is a system rule for auto-discard / auto-shred / avoid storage, record which exist; enable one "avoid storage"-type rule only if it does not destroy Store A items (otherwise record as not run). Screenshot the settings.
2. Assign 20818673 + 20816289 to Store B (anaheim-admin@) and 20823468 + 20823469 to Store A (albuquerque-admin@). Record UTC times.
3. Wait ~2 min, refresh.

## TC-38 (PSM-T38445) — Auto Scan skips covered items, scans Store A items
859978 / 859620: no Open & Scan request; 116518 / 116519: Open & Scan request created.
## TC-39 (PSM-T38446) — user automation rule not applied to covered items (Store B not starred/moved; Store A yes)
## TC-40 (PSM-T38447) — auto-discard / auto-shred / avoid-storage not applied to covered items (record what could be tested; BLOCKED parts with reason)
## TC-41 (PSM-T38448) — no automatic AI summary for covered items (record if AI summary automation exists; else BLOCKED)
## TC-42 (PSM-T38449) — Active part: covered items skipped while the account is Active (Suspended part BLOCKED, Closed part in spec 07)

## TC-62 (PSM-T38470) — Manager remote login keeps HIPAA restrictions on covered items
Manager → Customers → 814092 → is there a HIPAA setting for the account/store? If HIPAA can be enabled without affecting other accounts, enable it, Remote Login, check covered item content/visibility, then disable HIPAA again. If HIPAA is only a store-level setting for Anaheim (shared by every customer) → do NOT change it → BLOCKED (record where it lives).

## Part 2 — reactivation of Store B
## TC-45 (PSM-T38452) — resubscribe to Store B → operations return
Settings → Manage Addresses → Add Address → California → Anaheim → Starter → Add (card 4111 1111 1111 1111, 12/2030, 123 if asked). Expect same sub 467219 / mbx 27199 Active (`node tools/psm12734_data.js subs qa.psm12734.multi@softxpertdev.com`). Then 859270 → Open & Scan → normal behaviour (request created, or the CURRENT 1583 rule for Anaheim whose form was never submitted — record exact message).
## TC-43 (PSM-T38450) — "all items" rules not applied retroactively
Right after the reactivation: 859978 / 859620 / 859270 / 859336 still not starred and no scan request (re-check once more at the end of the spec). Then assign 20816287 to Store B → new item 859619 IS starred and gets an Open & Scan request (subject to 1583 — record).
## TC-44 (PSM-T38451) — "upcoming items" rule ignores old items after reactivation (if the rule UI has "upcoming items only" option; record)
## TC-48 (PSM-T38456) — pending requests and item-status rules kept after reactivation
859123 (old item with pending automatic Discard): Discard still pending after reactivation; Open & Scan on it → "already has a pending request"-type validation (not the subscription message). Do NOT cancel it unless the TC step requires (TC step 6: cancel → record current behaviour).

## Part 3 — TC-56 (PSM-T38464) steps 3–6 (Cleveland)
Settings → Manage Addresses → "Deactivate this address" on Cleveland → confirm → 1583 wizard: Cleveland not offered → Add Address → Ohio → Cleveland → Starter → Add → same mbx 537 → wizard lists Cleveland again. Do not submit the 1583 form.

## Clean-up
Turn Auto Scan and the user rule OFF at the end. Record final subscription statuses.
