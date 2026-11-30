# Gap Analysis: PSM-12791 – Operator - Disable Print Customer Label

| Item | Value |
|---|---|
| Sprint / Status | R94 S3 (active) / To Do; Story; priority Medium; 0.5 SP; reporter Amr Ibrahim mohamed |
| Readiness | **Ready for test design** (2026-11-30): questions answered (see Answers) |
| Developer | Nada Rabea (Developed By; PSM-12792 Technical Document — In Progress, PSM-12793 Development — To Do) |
| QA sub-tasks | PSM-12797 Writing, PSM-12798 Execution, PSM-12799 Bug Closing |

## Sources reviewed

| Source | Result |
|---|---|
| Story description + ACs | 2 ACs + affected area (Operator → Customers → Customer details) |
| Comments | Nada Rabea 11-30: "@Amr also disable '1. Label Mail Items'?" + screenshot (not readable here) — **unanswered** |
| Technical Document (PSM-12792) | In Progress — no content yet |
| Live beta baseline (2026-11-30, anaheim-admin) | Customer details `/customers/364470`: printer icon (`assets/img/printing.png`, class `printer`) right of the customer name. Click → modal **Print Customer Label** showing customer name + mailbox number (Nada Rabea62 / 22151) with **Print** / **Cancel** / ×. Opening the modal sends no API request |
| Operator front-end bundle (beta) | The modal exists once (customer-details chunk); no route/URL opens it. **Print** calls the local **DYMO** printer service (`dymoPrinterService.checkIfPrinterConnected` → `prepareAndPrint`, label 30252 Address with CUSTOMER_NAME + mailbox). No backend endpoint → nothing server-side to block. "**1. Label Mail Items**" is a different feature: Mail → **Upload Mail** (`/upload-mail`), barcode form + Print button, same DYMO service |
| Knowledge base | No entry for customer labels / DYMO (only shipment label printing, lines 641, 658–659) |

## Acceptance criteria summary

| ID | Acceptance criterion |
|---|---|
| AC-01 | The printer icon beside the customer's name is removed from the customer details page |
| AC-02 | The Print Customer Label dialog and its printing action are no longer accessible in Operator |

## Missing Acceptance Criteria
- **[High] Scope of "1. Label Mail Items" (dev question open):** Nada asks whether the Upload Mail barcode label printing ("1. Label Mail Items") is also removed. It is a separate feature (mail-item barcode labels on Mail → Upload Mail), not the customer label. Test design for Upload Mail depends on the answer. *Suggested AC:* "1. Label Mail Items" on Upload Mail stays unchanged and still prints barcode labels (or, if in scope: the section is removed and upload steps renumber).
- **[Medium] Removal vs store setting:** The title says "Disable" but the ACs say "removed". *Suggested AC:* The icon and dialog are removed for every store and every Operator role; no store setting brings them back.
- **[Low] Header layout after removal:** *Suggested AC:* The customer name keeps its position and style; no empty gap or broken alignment where the icon was.

## Uncovered Scenarios
- **[Medium] All customer states:** Icon must be gone for Active, Invited, Closed, Pending/Suspended customers and for business/individual accounts (all reach customer details).
- **[Medium] All Operator roles / stores:** Admin and staff operators, multiple stores (store switcher) — icon absent everywhere.
- **[Medium] Other tabs of customer details:** Profile, Billing, Users, Notes, Subscription — the header (with the old icon) is shared by all tabs.
- **[Low] Cached front end:** A browser with the old bundle cached — after deploy, a hard refresh should not show the icon (cache-busting of the new build).
- **[Low] Responsive / mobile view:** Icon absent on tablet/mobile widths; header wraps correctly.
- **[Low] Old deep links / keyboard:** No URL, query parameter or keyboard shortcut reopens the dialog (it has no route today).

## Potential Risks
- **[Medium] Shared DYMO printer service:** Removing the customer-label code could break the DYMO service still used by Upload Mail barcode labels ("1. Label Mail Items") and other label printing. Mitigation: regression of Upload Mail label printing (printer-connection check message, Print button state).
- **[Medium] Removing the wrong label feature:** Nada's question shows the scope can be misread; removing "Label Mail Items" by mistake would stop operators labelling incoming mail. Mitigation: get the PO answer before development starts.
- **[Low] No server-side part:** Printing is fully client-side, so there is no API to test for AC-02; verification is UI + bundle check (dialog component/text no longer reachable).
- **[Low] Physical print not testable on beta:** No DYMO printer in the test setup; regression of printing is limited to the UI flow up to the printer-connection check.

## Questions for PO/BA
- **"1. Label Mail Items" (Blocking):** Also remove the Upload Mail barcode label section, or keep it unchanged?
  - Keep it unchanged — out of scope (Recommended) / Remove it too / Ask the PO
- **Removal vs setting:** Permanent removal for all stores and roles, or a store-level setting?
  - Permanent removal for all stores/roles (Recommended) / Store-level setting / Ask the PO
- **Other platforms:** Does any other place print the customer label (Manager, Operator mobile app) that must also be removed?
  - Operator web only (Recommended) / Also Manager / Ask the PO

## Answers (tester, 2026-11-30)
- **"1. Label Mail Items":** Keep it unchanged — out of scope. Upload Mail barcode label printing is covered by regression test cases only.
- **Removal vs setting:** Permanent removal for every store and every Operator role; no setting.
- **Other platforms:** Operator web only.

**Readiness:** Ready for test design.
