# Gap Analysis: PSM-12561 – Registered Agent – Display Brand Support Email Instead of Store Email in Web Mailbox

| Item | Value |
|---|---|
| Sprint / Status | R94 S3 (active) / In Progress; type Customer FeedBack; priority Medium; 1 SP; reporter Amr Ibrahim mohamed; epic PWTB-9 |
| Readiness | **Ready for test design** (2026-11-30): questions answered (see Answers) |
| Developer | mostafa ahmed (PSM-12562 Technical Document — Done, PSM-12563 Development — Done) |
| QA sub-tasks | PSM-12567 Writing, PSM-12568 Execution, PSM-12569 Bug Closing |

## Sources reviewed

| Source | Result |
|---|---|
| Story description + ACs | 7 ACs (numbering repeats "4"; renumbered below) |
| Comments / attachments / links | None / none / none (no Figma — no new UI) |
| Technical Document (PSM-12562) | Read. Email = `store.brand_store.support_email` when the store has a brand store, else `store.support_email` (the current "store contact email"). API: new optional `with_brand_store` flag on `GET` user-alias store subscriptions eager-loads `accountStoreSubscription.store.brandStore`. Front end: both fetches in `registered-agent.component.ts` (single-address details and `getUserAliasStoreSubscriptions()`) send `with_brand_store=1`; the resolved value is used for the field **and** the email copy-to-clipboard. A brand store pointing at itself returns its own email |
| Knowledge base | `01_PSM_System_Overview.md` line 321: stores belong to a brand; support details use the brand's identity (**Confirmed**). Line 571: Registered Agent is a recipient add-on at stores that offer it (**Confirmed**) |

## Acceptance criteria summary

| ID | Acceptance criterion |
|---|---|
| AC-01 | Registered Agent details → Email shows the support email of the store's brand instead of the store contact email |
| AC-02 | Each store shows the support email of its own brand |
| AC-03 | The updated email shows when the customer opens Registered Agent details in Web Mailbox |
| AC-04 | Store without a brand store → store support email (fallback) |
| AC-05 | Name, physical address, phone, annual fees and renewal date unchanged |
| AC-06 | Existing Registered Agent functionality, layout and behavior unchanged |
| AC-07 | Email field keeps its position, label and presentation |

## Missing Acceptance Criteria
- **[Medium] Brand has no support email:** The tech doc shows `brand_store.support_email` whenever a brand store exists — an empty/null brand support email would show a blank Email field. *Suggested AC:* If the brand's support email is empty, display the store support email (same fallback as AC-04).
- **[Medium] Copy-to-clipboard:** The Email field has a copy action (tech doc). *Suggested AC:* Copying the Email copies the brand support email shown.
- **[Low] Brand email changed in Manager:** *Suggested AC:* After the brand's support email is edited in Manager, the next opening of Registered Agent details shows the new value (no caching).

## Uncovered Scenarios
- **[Medium] Multiple addresses / stores of different brands:** One account with RA on addresses at stores of different brands — each address's details must show its own brand's email (two front-end fetch paths: single-address and multi-address).
- **[Medium] Account transferred to another store / store moved to another brand:** Email should follow the current store's brand.
- **[Low] Brand store that is its own brand:** Store whose brand store is itself → its own support email (tech doc).
- **[Low] RA subscription states:** Cancelled / expired RA or deactivated store subscription — is the details view still reachable, and which email shows?
- **[Low] Responsive / mobile web:** Same value in the modal on small viewports.

## Potential Risks
- **[Medium] Data exposure in the API:** `with_brand_store=1` serializes the whole brand `Store` resource (all non-hidden columns) to the customer, not only `support_email`. Mitigation: check the response for internal brand-store fields (payout, settings, internal emails) during the API test.
- **[Medium] Mobile apps out of scope:** Story is Web Mailbox only; iOS/Android RA details will still show the store email → inconsistent contact info across platforms.
- **[Low] Other callers of the endpoint:** Without the flag the response must stay unchanged (`brand_store` omitted) — regression for other consumers.
- **[Low] Test data:** Needs beta stores with RA enabled under at least two brands, one store without a brand store, and a brand with an empty support email.

## Questions for PO/BA
- **Empty brand support email:** Fall back to the store support email, or show it empty?
- **Mobile apps:** Web Mailbox only, or iOS/Android in the same release?
- **API payload:** Is exposing the full brand-store object to the customer acceptable, or only `support_email`?

## Answers (tester, 2026-11-30)
- **Empty brand support email:** Not possible — the brand support email is mandatory. No empty-email scenario.
- **Mobile apps:** In scope — Web Mailbox **and** iOS/Android apps show the brand support email in Registered Agent details.
- **API payload:** Returning the full brand-store object is acceptable; the API test checks only that `support_email` is correct.

**Readiness:** Ready for test design.

**Phase 2 title review (tester, 2026-11-30):** an account cannot be transferred to a store of another brand → no account-transfer scenario. The customer subscriptions list `GET /user-alias-store-subscriptions` returning rows of many accounts is **known / by design** → not tested. Navigation: Web Mailbox → Settings → Registered Agent → details on the address row.
