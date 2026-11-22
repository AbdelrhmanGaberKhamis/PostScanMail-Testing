# 01 — PostScan Mail (PSM) & ShipDesk: System Overview

| | |
|---|---|
| **Purpose** | System-level business overview for the PSM knowledge base. Read this before any module analysis, reverse analysis or affected-area analysis. |
| **Audience** | Product Owners, System Analysts, Business Analysts, and AI assistants (Claude, ChatGPT) using the knowledge base. |
| **Scope** | PostScan Mail (Mailbox, Operator, Manager, Mailbox mobile app) and ShipDesk (Web), plus the shared platform behind them. |
| **Evidence base** | Code on branch `release/team-b-8` of the dev server (`/home/ola.ahmed/psm`, read through the `remote-psm` mount on 2026-10-25): `ml_api` (API), `psm-frontend-mailbox`, `op_api_fend`, `psm-fend-manager`, `psm-shipper`. Supporting team docs in `remote-psm/docs/` and earlier project analyses (emails, payments, deactivation). |
| **Not available** | Mobile app source code (PSM Mailbox mobile, any ShipDesk mobile), production data, database migrations, company strategy documents. |

**How to read the evidence tags used in this document**

- **Confirmed**: read in code or in a reliable team technical document.
- **Inferred**: strongly suggested by the code (naming, data flow, settings), but the full behavior was not traced end to end.
- **Assumption**: used to explain the picture, not verified.
- **Open question**: needs confirmation from the product team, production data, or code that is not available.

- **Product owner (Mayar)**: stated by the product owner during review; the code path may not be fully traced.

Untagged statements in this document are **Confirmed**.

---

## Contents

- [How PostScan Mail Works: A Plain-Language Walkthrough](#how-postscan-mail-works-a-plain-language-walkthrough)
- [A. What Is PostScan Mail?](#a-what-is-postscan-mail)
- [B. Main User Groups](#b-main-user-groups)
- [C. Main Applications](#c-main-applications)
- [D. Main Business Domains](#d-main-business-domains)
- [E. High-Level Mail Lifecycle](#e-high-level-mail-lifecycle)
- [F. High-Level Shipping and ShipDesk Behavior](#f-high-level-shipping-and-shipdesk-behavior)
- [G. High-Level Billing Behavior](#g-high-level-billing-behavior)
- [H. High-Level Verification Behavior](#h-high-level-verification-behavior)
- [I. System-Wide Business Rules and Dependencies](#i-system-wide-business-rules-and-dependencies)
- [J. System-Wide Business Goals](#j-system-wide-business-goals)
- [K. High-Level Cross-Application Relationships](#k-high-level-cross-application-relationships)
- [L. System Boundaries and External Dependencies](#l-system-boundaries-and-external-dependencies)
- [M. Assumptions, Unknowns, and Areas Requiring Investigation](#m-assumptions-unknowns-and-areas-requiring-investigation)
- [Appendix 1. Glossary](#appendix-1-glossary)
- [Appendix 2. Final Validation](#appendix-2-final-validation)

---

## How PostScan Mail Works: A Plain-Language Walkthrough

*This is a five-minute read for anyone new to PostScan Mail. It follows one customer and one store from sign-up to the end of a typical month, with no technical detail. The sections after it explain each step in depth.*

### The idea in two sentences

PostScan Mail gives a customer a real postal address at a partner location called a **store**. The store receives the customer's mail, the customer sees it online and decides what to do with it, and the store carries out that decision.

### Meet the people involved

| Who | Role in the story | App they use |
|---|---|---|
| **Sara, the customer** | Rents an address and manages her mail from anywhere. | Mailbox (web or mobile app) |
| **The store team** | Receives Sara's mail, uploads it, and carries out her requests. | Operator |
| **PostScan Mail staff** | Run the network: stores, plans, prices, billing, support and verification reviews. | Manager |

### Step 1: Sara signs up

Sara chooses a store location, which gives her a street or PO-box style address, and picks a plan (for example Starter, Standard or Premium, paid monthly or yearly). She enters her card and pays her first bill, and her account becomes **Active**. Her address now has a **mailbox number** that identifies her mail at the store.

A store or PostScan Mail staff can also create the account and invite Sara. In that case the account waits as **Inactive** until Sara accepts the invitation and pays.

### Step 2: Sara proves who she is

Before a store may hand over or act on someone's mail, the law and the store's own rules require proof of identity:

- **At US stores**, each person who will receive mail at the address completes a **USPS Form 1583**. Sara fills it in online, gets it notarized (online in the app, or with a local notary) and submits it. The store or PostScan Mail reviews it and accepts or declines it.
- **At international stores**, and in some higher-risk cases, Sara completes an **online ID check** instead, such as photographing her ID and taking a selfie.

Until this is done, Sara's mail can still arrive and she can see it, but she can't have it opened, shipped, discarded or picked up.

### Step 3: Mail arrives at the store

A letter or package addressed to Sara arrives at the store by USPS, UPS, FedEx, DHL or another carrier. A store team member uploads it in the Operator app. They take pictures of the envelope or package, record the sender, carrier, type, size and weight, and assign it to Sara's mailbox number.

### Step 4: Sara is notified and reviews it

Sara gets a "New Mail Delivered" email and, if she uses the mobile app, a push notification. In her online mailbox she sees the envelope image and details. She can leave the item where it is, file it in a folder, or decide what should happen to it.

If Sara has set up **automatic rules** (for example "always scan mail from my bank"), the system can request that action for her as soon as the item arrives.

### Step 5: Sara decides what happens

| Sara asks to... | What the store does | What Sara gets back |
|---|---|---|
| **Open and scan** | Opens the envelope and scans the contents. | A PDF of the contents in her mailbox. |
| **Forward (ship)** | Packs the items and ships them to an address Sara chose, at a rate she accepted. | Tracking number and status updates. |
| **Consolidate** | Combines several packages into one box before shipping, to save on postage. | One package ready to forward. |
| **Pick up** | Holds the items for Sara to collect at the store. | Item marked as picked up. |
| **Discard or shred** | Recycles or securely destroys the item. | Confirmation in her mailbox. |
| **Return to sender** | Sends the item back. | Confirmation in her mailbox. |

Whether an action is available depends on her account being active, her identity check being complete, the item's current state, and what her plan and the store allow.

### Step 6: The store fulfills the request

The request appears in the store's Operator work queue. A team member takes it, does the physical work (scans, packs, prints the label, hands the item over) and marks it complete. Sara receives a completion email, and the result (a PDF, a tracking number, a pickup record) shows in her mailbox.

For shipping, the store's setting decides between two models. With the **Mailbox Automated Shipping Label**, the store shows live carrier rates and the label is bought as soon as Sara submits. With the **Mailbox Manual Shipping Label**, the store team creates the shipment and adds the label and tracking afterwards. (ShipDesk, described below, is the third model.)

### Step 7: Sara is billed

- **Her plan** renews automatically each month or year.
- **Usage charges**, such as extra scans beyond her plan's allowance, handling or storage, are collected with her next renewal.
- **Shipping postage and fees** are charged straight away when the label is bought.
- She gets a receipt by email after every successful charge.

If a payment fails, the system retries it. After a grace period her mailbox is **suspended**: mail is still received, but chargeable requests stop until she pays. If the problem continues for long enough, the account is eventually **closed**. Sara can recover at any point before closure by updating her card or paying the balance.

### Step 8: The store gets paid

Stores earn a share of the revenue from their customers. PostScan Mail keeps a software license fee and pays stores on a regular cycle (weekly, bi-weekly or monthly) by bank transfer.

### What PostScan Mail staff do behind the scenes

Using the Manager app, PostScan Mail staff:
- approve and configure stores
- set plans and prices
- review identity documents
- handle billing problems, refunds and credits
- support customers
- watch reports

They can also log in as a customer or operator to help troubleshoot.

### Where ShipDesk fits

**ShipDesk** is a sister product on the same platform, built for **sending** shipments rather than receiving mail:
- A pack-and-ship shop uses ShipDesk to create shipping labels for walk-in customers.
- An individual or a small business uses it to ship their own parcels online.
- A PSM store operator or a PSM Mailbox customer can also open ShipDesk through remote login. Operators use it for walk-in customers and the store's own shipments; customers use it for parcels they have in hand. Neither use is linked to mailbox items.

ShipDesk shares PostScan Mail's carriers, rates and billing, and a ShipDesk shop approved by PostScan Mail can become a PostScan Mail store. Section F explains the relationship.

### The whole picture

```
 Sara signs up ─▶ verifies identity ─▶ mail arrives at store ─▶ store uploads it
      ▲                                                               │
      │                                                               ▼
 pays monthly ◀── store completes request ◀── Sara chooses action ◀── Sara notified
```

---

## A. What Is PostScan Mail?

### The business in one paragraph

PostScan Mail (PSM) is a **virtual mailbox service**. A customer rents a real postal address (a street address or PO-box-style address) at a physical location called a **store**. Mail and packages sent to that address are received by the store's staff, recorded in the system with images of the envelope, and placed in the customer's online mailbox. The customer then decides, remotely, what happens to each item: open and scan it, forward (ship) it, pick it up in person, discard (recycle) it, shred it, return it to the sender, or consolidate several packages into one shipment. Store staff carry out those requests and the result (a scanned PDF, a tracking number, a completed pickup) appears back in the customer's mailbox.

### The business problem it solves

People and businesses need a stable postal address and access to their mail without being physically present: travelers, expats, remote businesses, companies that need a business address or a registered agent, and anyone who wants paper mail turned into digital documents. PSM replaces "go to the mailbox" with "look at your mailbox online and decide."

### Services provided (Confirmed from plans, features and operations in code)

| Service | What the customer gets |
|---|---|
| Mailing address | A real address at a store, in the US or in international locations. Several addresses and several stores per account are supported. |
| Mail receipt and notification | Envelope/package images, sender and carrier details, "New Mail Delivered" email and push notification. |
| Open & scan | Item content scanned to a (searchable) PDF; rescan on request. |
| Mail & package forwarding | Shipping to any saved destination with live carrier rates, labels and tracking. |
| Consolidation | Several packages combined into one package before shipping. |
| Local pickup | Customer collects items at the store. |
| Discard (recycle) and shred | Secure disposal. |
| Return to sender | Item returned. |
| Storage | Items held at the store; storage fees can apply after a free period. |
| Add-ons | Additional users and recipients, Registered Agent service (with Service of Process handling), HIPAA-restricted mailbox handling, AI mail summaries, online notarization for USPS Form 1583, API access for automation. |

### How physical mail connects to digital interaction

```
Physical world                          Digital world
--------------                          -------------
Mail arrives at store  ───────────────▶ Operator uploads/keys the item (images, type, sender, carrier, size, weight)
                                        Item is assigned to the customer's mailbox (mailbox number / recipient)
                                        Customer is notified (email, push, web/real-time update)
Customer request       ◀─────────────── Customer reviews the item and requests an operation
Operator acts on item  ───────────────▶ Scan PDF / tracking number / pickup / disposal recorded
                                        Fees recorded and billed; customer notified of completion
```

### Business model (observed)

- **Subscription revenue**: customers subscribe to a plan per store address (monthly or yearly), with optional add-on subscriptions (extra users, extra recipients, Registered Agent, HIPAA, address add-ons).
- **Transaction revenue**: per-operation fees (scans beyond plan limits, forwarding/handling, shipping postage plus markup and material fees, pickups, storage, notarization, ID verification).
- **Network of stores**: stores are partner locations (some company-managed) grouped under **brands** (white-label). Stores earn a share of revenue and receive **payouts**; PSM keeps a software license fee. (Confirmed: store revenue reports, payouts, license fee percentage; the exact commercial terms are an **Open question**.)

### Where ShipDesk fits

**ShipDesk** is a related but separate **shipping product** built on the same platform (same API, same database, same carrier integrations). It lets a **retail store** (for example a pack-and-ship shop) create shipping labels for walk-in customers, and lets **online shippers** (individual or business "retail accounts") create shipments on their own. It does not involve receiving or managing incoming mail.

The two products meet in three places (Confirmed):
1. **Shared shipping engine**: carriers, rates, labels, customs, landed cost, tracking.
2. **Shared store network**: a ShipDesk retail store that PSM approves is converted into a PSM store (it gets mailbox plans and address services). Online shippers are attached to a company-managed PSM store or to a virtual store.
3. **Shared administration and billing platform**: the PSM Manager app administers ShipDesk stores and shippers, and the same billing engine and payout process handle both.

---

## B. Main User Groups

### B.1 Distinguishing user groups, account roles and permissions

| Concept | Meaning in this system |
|---|---|
| **User group** | A kind of person interacting with the ecosystem (customer, operator, admin, shipper). Each logs in through a different application and identity type. |
| **Identity type** | The system has separate login identities: **User** (mailbox customer or online shipper), **Operator** (store staff, PSM or ShipDesk), **Admin** (PSM internal staff, "Manager"), **Application** (system-to-system), and **Account API key** (customer automation). |
| **Account role** | Inside one customer account: the **main user** (owner), **admin sub-users**, **regular sub-users**, and (in development) **Access Users**. Recipients are not users. |
| **Operator role** | Inside one store: **admin operator** (`is_admin`) vs regular operator; one **main operator** per store. |
| **Admin role / permission** | PSM internal admins have one of 7 roles, and each role maps to a set of ~58 named permissions that gate Manager screens and actions. |

### B.1a How an account, its mailboxes, users and recipients fit together

This is the core data structure of PostScan Mail. Each mail item reaches the right person through these links, and Form 1583, billing and plan limits all hang off them.

```
ACCOUNT  (Personal or Business; one billing relationship)
 │
 ├── MAIN USER = account mailbox owner (login; one per account)
 │     ├── System-defined recipient: the owner's own name (always exists; visible)
 │     ├── System-defined business recipient: the business name (Business accounts only)
 │     └── Added recipients (user aliases): spouse, child, employee, individual, business
 │
 ├── SUB-USERS = sub mailboxes (each a separate login with its own mail)
 │     ├── System-defined recipient: the sub-user's own name (created automatically; hidden in lists)
 │     └── Added recipients (user aliases)
 │
 └── STORE SUBSCRIPTIONS  (one per store the account uses)
       ├── Mailbox number  (one per store subscription; shared by all users on it)
       ├── Plan subscription · address subscription(s) · add-ons
       ├── User store subscriptions: which users can receive mail at this store
       └── Recipient store subscriptions: which recipients can receive mail at this store,
           each with its own Form 1583 status
```

| Concept | What it is | Key rules | Evidence |
|---|---|---|---|
| **Account** | The customer relationship: one billing entity with a status (Inactive, Active, Suspended, Payment Issue, Closed) and a type (**Personal** or **Business**). | Owns all users, recipients and store subscriptions. Statements, payment method and suspension apply at the account level, with grace and suspension tracked per store subscription. | Confirmed |
| **Store subscription** (account store subscription) | The account's membership at **one store**: "this account has a mailbox at this location". | One per account per store; an account can hold several (one per store). Carries the plan, address(es), add-ons, billing dates and its own status (Active, Suspended, Transferred, Deactivated, Unsubscribed, Closed). | Confirmed |
| **Mailbox number** | The number that identifies the account's mailbox **at that store**, printed on the mail ("Suite/PMB 1234"). | Stored on the store subscription, so it is **per account per store**, not per user. Assigned automatically or set manually (a custom number at creation). It can be changed by an operator or admin, and released when a subscription closes. A store can hide the mailbox number from the address (store setting). Operators and AI matching use it to find the account when uploading mail. | Confirmed |
| **Account mailbox owner** (main user) | The person who registered the account. Their login is the primary one. | Exactly one per account. The only user who can close the account. Receives account-level emails, and notifications fall back to the owner when a recipient's user is inactive. Plans and subscriptions are created in the owner's name. | Confirmed |
| **Sub mailboxes** (sub-users) | Additional logins on the same account, each with **its own mailbox** of items. They share the account's store subscriptions and mailbox number. | A chargeable add-on (extra user). A sub-user is linked to the store subscriptions they can use (user store subscriptions); can be an account admin (manages users, gets billing receipts) or a regular user; items can be transferred between users of the same account. | Confirmed (user store subscriptions, `is_admin`, extra-user fee). "Sub mailbox" as the business term for a sub-user's mailbox is **Inferred** from how items belong to users. |
| **Recipients** (user aliases) | **Names that may receive mail** at the address. Every recipient belongs to one user, whose mailbox gets that recipient's mail. | Type: Personal or Business. Relation to the user: Individual, Spouse, Child, Employee. **Child and Employee are dependents** of a parent recipient; the others are independent. Each recipient is linked to the store subscriptions where it can receive mail (all stores, or chosen ones). The number of recipients is limited by the plan (maximum recipients); extras are a chargeable add-on. Recipients are not logins. | Confirmed |
| **System-defined recipients** | Recipients the **system creates automatically**, not the customer. | **Every user** (owner and each sub-user) gets one in their own name when the user is created. It is visible for the owner and hidden for sub-users. **Business accounts** also get one in the **business name**, attached to the owner. When the owner adds a business-name recipient, a Personal account becomes Business (the business name is set on the account). These recipients cannot be handled like ordinary added recipients: name changes follow the user or business data. The owner's system-defined recipient is how mail is matched by mailbox number alone. | Confirmed (`isSystemDefined` on user creation and business registration; account switch to Business) |
| **Form 1583 link** | Verification is tracked **per recipient per store** (on the recipient store subscription), not per account. | A new recipient store subscription starts **Blank**. Form 1583 applies to independent individuals and employees and to the business; children do not need their own form. Whether mail for a recipient can be released at a US store depends on that recipient's status there. | Confirmed |

**How an incoming item finds its owner (Confirmed):** the operator, or AI cover reading, identifies the **store** and the **mailbox number** (which gives the **account**) and the **recipient name** on the envelope. The recipient's user is the mailbox the item lands in. With only a mailbox number, the item goes to the account owner's system-defined recipient. AI name matching only auto-assigns when the match is unique.

### B.2 User groups

#### 1. Mailbox customers and account owners (PSM)

| | |
|---|---|
| **Primary role** | Owns a PSM account and its subscriptions; receives and manages mail. |
| **Responsibilities** | Choose store address(es) and plan, keep a valid payment method, complete USPS Form 1583 or ID verification when required, manage users and recipients, request mail operations. |
| **Applications** | PSM Mailbox web app, PSM Mailbox mobile app (code not available), Account API (via API keys). |
| **Capabilities** | View/search mail by folder (new, opened, saved, trash), request operations, manage shipping destinations (address book), folders and automation rules, notification settings, users, recipients, addresses and plans, view billing statements and usage, close the account, 2FA, social login (Google, Facebook, Apple). |
| **Restrictions** | Operations require an account in an allowed status (mostly Active), ownership of the item, plan eligibility, and completed verification when the store requires it. Only the **main user** can close the account. Account type is Personal or Business. |

#### 2. Additional or authorized account users (PSM)

| | |
|---|---|
| **Sub-users** | Extra logins on the same account, each with their own mailbox items; can be admins of the account (`is_admin`) or regular users. Adding a user is a chargeable add-on (`EXTRA_USER_ACCOUNT`). Admin sub-users receive billing receipts. A user deleted within 5 days of being added is deleted immediately; otherwise deactivation takes effect at the end of the billing period. |
| **Recipients (user aliases)** | Names that may receive mail at the address (individuals or businesses), with a relation type (child, spouse, employee, individual). Each recipient has its own subscription at each store and its own Form 1583 status. Extra recipients are a chargeable add-on. Recipients are a mail-routing and compliance concept, not a login. |
| **Access Users** (*in development*, branch `feature/PWTB-3682-access-user-mail-preview`) | Invited users with a role of Admin, Manager or User who can preview other mailbox users' mail and requests on the same account using their own login, without becoming mail owners. Existing users are "Regular". Treat as **not yet released**. |

#### 3. Store operators and mailroom staff (PSM)

| | |
|---|---|
| **Primary role** | Staff at a PSM store (service site) who physically handle mail. |
| **Responsibilities** | Upload/key incoming items, assign them to mailboxes, perform scans and rescans, prepare and complete shipments, hand over pickups, recycle/shred, return mail, run consolidations, review USPS Form 1583 and ID verification for their store, manage store customers. |
| **Applications** | PSM Operator web app. Operators of former ShipDesk stores also use ShipDesk Web for walk-in shipping (**Inferred**). |
| **Capabilities** | Request queues per operation type, lock/unlock work items (30-minute locks), cancel or undo (revert) completed operations, quality-control review, customer list and profile (add customers, bulk invite, reopen), store settings (operators, mailbox settings, notification preferences, store payment/payout info), reports (operations, closed accounts, USPS quarterly report, store statements, activity log). Remote login into a customer's mailbox for support. |
| **Restrictions** | Limited to customers and items of their own store/service site. Admin operators manage other operators and store settings. Operators cannot close an account that has a pending close request (that goes to PSM admins). |

#### 4. System administrators and management personnel (PSM internal, "Manager")

| | |
|---|---|
| **Primary role** | PSM head-office staff administering the whole network. |
| **Roles (Confirmed)** | Super Admin, Billing Admin, Finance, Support Admin, Support, Contractor, Notary. Super Admin, Finance and Support Admin can create admins only within an allowed set of roles. |
| **Capabilities** | Stores (create, edit, plans, settings, carriers, payout info, reactivate), store registration URLs, customers (accounts management, change plan, refunds, add credit/balance, transfer account to another store, release mailbox numbers, HIPAA enablement, assign accounts to admins), Form 1583 management and filtering, billing/monthly/operational/user statistics, quality control, shipments (view, unlock), shipping address blocklist, Registered Agent state regulations, Service of Process dashboard, ShipDesk retail stores (approve/reject/close) and online shippers (manage, close, reopen), admin users, activity logs, remote login. |
| **Restrictions** | Every screen and action is gated by a named permission (`AdminRolePermission`). Some actions (HIPAA changes) are limited to specific roles. Admins use 2FA. |

#### 5. Customer support personnel

Support is not a separate application; it is a set of **Manager roles** (Support, Support Admin, Contractor) plus internal email inboxes. Support staff use the Manager app, remote login into mailboxes, account and store notes, and Help Scout (tickets, FAQ). Some declined Form 1583 cases are routed to support by email instead of to the customer (Confirmed from email analysis).

#### 6. ShipDesk retail store operators

| | |
|---|---|
| **Primary role** | Staff of a shipping/retail store registered on ShipDesk who create shipments for walk-in senders. |
| **Applications** | ShipDesk Web (store login). |
| **Capabilities** | Create shipments (sender and recipient details, packaging, carrier/method selection with rates, customs, landed cost, acknowledgement), choose who pays (the store or the sender), collect payment by card or send a payment link, view and edit past shipments, resend details/receipts, track shipments, manage the store's payment method, carriers and carrier methods, billing statements, personal data, security (2FA). |
| **Restrictions** | A new retail store starts **pending** and must be **approved** by PSM admins. The store must have a funding source for payouts where store payment is involved (Confirmed validation `validateStoreFundingSource`). |

#### 7. ShipDesk online shippers (retail accounts)

| | |
|---|---|
| **Primary role** | Individuals (Personal account type) or small businesses (Business account type) that create their own shipments online without a mailbox. See Section C.6.1 for all five ShipDesk user types, including PSM operators and Mailbox users who reach ShipDesk through remote login. |
| **Applications** | ShipDesk Web (account login). |
| **Capabilities** | Register and activate by email link, create shipments paid with their own saved payment method, address book, past shipments and tracking, billing statements, change ShipDesk location, security. |
| **Restrictions** | Account statuses are only Inactive, Active and Closed (no suspension cycle). An online shipper must belong to a company-managed PSM-brand store or to the virtual store. Closure is blocked while shipments are pending or in transit. |

#### 8. Other actors

| Actor | Role |
|---|---|
| **Walk-in senders (guest users)** | People shipping through a ShipDesk store. They do not log in; they may pay by card at the counter or through an emailed/texted payment link, and receive a shipment confirmation email. |
| **Notaries** | Notary admin role in Manager; external online-notary services notarize Form 1583. |
| **Brands (white-label owners)** | Stores belong to a brand; emails, support details and registration links use the brand's identity. |
| **System (automation)** | Scheduled jobs renew subscriptions, retry charges, suspend/close accounts, renew storage, apply automatic rules, auto-accept documents, cancel stale pickups and send reminders. |
| **External platforms** | Payment, carrier, verification, notary, CRM, support and review services (Section L). |

---

## C. Main Applications

### C.1 Application map

```
                    ┌──────────────────────────────────────────────┐
                    │      Shared platform API (ml_api, Laravel)   │
                    │  accounts · mail · operations · shipping ·   │
                    │  billing · verification · notifications ·    │
                    │  stores · ShipDesk (retail / guest shipment) │
                    └──────────────────────────────────────────────┘
        ▲            ▲             ▲              ▲               ▲             ▲
        │            │             │              │               │             │
  PSM Mailbox   PSM Mailbox    PSM Operator   PSM Manager     ShipDesk Web   Account API
  (web)         (mobile app,   (store staff)  (PSM admins)    (retail stores (customer
  customers     code not                                      + online        automation,
                available)                                    shippers)       API keys)
```

All applications are clients of **one shared API and one shared database**. A change in shared business logic (for example billing, shipping or verification) can affect every application at once.

### C.2 PostScan Mail — Mailbox (`psm-frontend-mailbox`)

| | |
|---|---|
| **Purpose** | Customer self-service for the virtual mailbox. |
| **Main users** | Account owners, sub-users. |
| **Core capabilities** | Registration (choose store address and plan, create account, activate), reactivation after suspension; mail list and details by folder, search, mark, move to folder, consolidation marking; requests (open & scan, rescan, forward, pickup, discard, shred, return, transfer to another user, consolidate, email item as PDF, download, AI summary); settings: personal data, security & 2FA, users and access users, recipients, mailboxes/addresses/plans and plan overview, change of address, store addresses, address book, automations (rules), filters and folders, email notifications, billing statements, current monthly usage, subscription, close account, USPS Form 1583, identity verification, notary, Registered Agent, HIPAA subscription, API keys and API documentation. Real-time updates, push, onboarding, Help Scout FAQ, Trustpilot and review widgets, affiliate tracking. |
| **Functional boundaries** | Acts only on the logged-in customer's account and mailbox. Does not perform physical operations. |
| **Relationships** | Requests flow to the Operator app queues; billing and verification states come from the shared platform; operators and admins can remote-login into it for support. |

### C.3 PostScan Mail — Mailbox mobile app

| | |
|---|---|
| **Evidence** | **Confirmed to exist** (the web app shows a "get the app" banner for iOS, Android and Amazon; the API registers iOS/Android devices for push notifications; team specifications are written "for Mobile and Web clients"). **Source code not available.** |
| **Likely scope** | **Inferred**: the same customer mailbox capabilities as the web app (mail list, requests, Form 1583 and ID verification tabs, banners), driven by the same API flags and real-time events. |
| **Differences from web** | **Open question**. The Access Users story says mobile apps keep their current behavior, so feature parity is not guaranteed. |

### C.4 PostScan Mail — Operator (`op_api_fend`)

| | |
|---|---|
| **Purpose** | Store mailroom operations. |
| **Main users** | PSM store operators and admin operators. |
| **Core capabilities** | Mail: upload, assign mail, assigned mail, all requests and per-customer requests, operation collection (work queues), item popup, edit/cancel operation, consolidated items, customers' pickable items, past pickups and shipments, returned mail, search mail (including undo of completed operations), quality control. Customers: list, add customer, bulk account invitation, customer profile (users, recipients, Form 1583 status, ID verification status, billing summary), reopen customer. Settings: my account, my store, operators (add/edit), mailbox settings, advanced settings, notification settings, store payment, forms, marketing files, video tutorials. Reports: operations, operations by customer and by operator, closed accounts, USPS quarterly report, store statements, activity log. |
| **Functional boundaries** | Restricted to the operator's own store/service site. Cannot change plans and prices or administer other stores. |
| **Relationships** | Receives customer requests from Mailbox; results (scans, tracking, completed pickups) go back to Mailbox; store configuration and payouts are administered from Manager. |

### C.5 PostScan Mail — Manager (`psm-fend-manager`)

| | |
|---|---|
| **Purpose** | PSM internal administration of the whole network (both products). |
| **Main users** | PSM admins by role (Super Admin, Billing Admin, Finance, Support Admin, Support, Contractor, Notary). |
| **Core capabilities** | Dashboard; stores list and store registration; registration URLs; customers and customer statistics; pending requests (for example account close requests); transactions search, refunds, add balance; transfer account; download items; shipments and unlock shipments; shipping address blocklist; quality control; billing, monthly, operational and user statistics and performance metrics; Registered Agent regulations and rules; Service of Process activity dashboard; admin users; my profile, security, notification settings. **ShipDesk administration**: retail stores list, retail store requests (approve/reject), online shippers (retail accounts) and shipper registration URLs. |
| **Functional boundaries** | Permission-gated by admin role. Does not handle physical mail. |
| **Relationships** | Configures what Mailbox, Operator and ShipDesk can do (plans, prices, store settings, carriers, verification requirements). Approving a ShipDesk store creates a new PSM store. |

### C.6 ShipDesk — Web (`psm-shipper`, project name "ShipperWeb")

| | |
|---|---|
| **Purpose** | Direct shipping: create and pay for shipping labels without a mailbox. |
| **Main users** | ShipDesk retail store operators; online shippers (retail accounts). The login screen first asks which user type is signing in. |
| **Core capabilities** | Registration (retail store sign-up with business and address information; retail account sign-up), login, forgot password, 2FA, remember browser. **New shipment**: shipper and recipient info, packaging type, shipment methods (rates per carrier), AI carrier recommendation and AI customs estimation (shared API), specify payer, payment, shipper acknowledgement. **Past shipments**: details, edit, resend details, tracker. Address book. Billing statements. Settings: personal data (account or operator), payment method (account or store), change credit card, change ShipDesk location, shipment carriers and carrier methods, security, FAQ, video tutorials. |
| **Functional boundaries** | No incoming-mail functionality. Shipments are "guest shipments" that are not tied to mail items. |
| **Relationships** | Uses the shared shipping engine, payment gateways and payout process; administered from Manager; ShipDesk stores become PSM stores after approval. |

### C.6.1 Who uses ShipDesk and how they get in

ShipDesk has **five kinds of users**. Two come from PostScan Mail and open ShipDesk through **remote login**. Three are **independent ShipDesk users** with their own ShipDesk login and no PostScan Mail mailbox or operator role.

| ShipDesk user | How they access ShipDesk | What they ship | Linked to mailbox items? | Who pays (typical) | Evidence |
|---|---|---|---|---|---|
| **PSM store operator** | From the Operator app, through **remote login** into ShipDesk. | Shipments for **walk-in customers** at the store counter, and the **store's own** shipments. | **No.** These are ShipDesk shipments, separate from mailbox forwarding. | Store or walk-in guest (**Inferred** from the store payer types). | Product owner (Mayar). Code supports remote-logged-in operators acting on ShipDesk accounts (`validateRemoteLoggedInOperator` in the retail account flows); the full login path from Operator was not traced. |
| **PSM Mailbox user** | From Mailbox, through **remote login** into ShipDesk. | Items the customer **physically has in hand**, not items in their mailbox. | **No.** To ship mailbox items, the customer uses Mailbox forwarding (Section F.0, models 1 and 2). | **Open question** (likely the customer's own payment method). | Product owner (Mayar). The Mailbox-side login path was not traced in code. |
| **Retail ShipDesk user** | Own ShipDesk login as a **retail store** (pack-and-ship shop), approved by PSM. | Shipments for the shop's walk-in customers. | Not applicable (no mailbox). | Store or walk-in guest. | Confirmed (retail store, retail operator, guest shipment code). |
| **Individual ShipDesk Online user** | Own ShipDesk login as an **online shipper**, with a **Personal** account type. | Their own parcels. | Not applicable (no mailbox). | Their saved payment method (account payer). | Confirmed (retail account created with an account type). |
| **Small Business ShipDesk user** | Own ShipDesk login as an **online shipper**, with a **Business** account type and a business name. | The business's parcels. | Not applicable (no mailbox). | Their saved payment method (account payer). | Confirmed (Business account type, business name; business data obscured separately on closure). |

**Key rule:** ShipDesk shipments are never tied to mailbox items, whoever creates them. Mailbox items are shipped only through Mailbox forwarding.

### C.7 ShipDesk — Mobile

**No ShipDesk mobile application code or reference was found** in the available repositories (no app-store links, no mobile-specific ShipDesk endpoints). The API's "Referer" values for mobile map to the Mailbox app only. Whether a ShipDesk mobile app exists, and how it differs from ShipDesk Web, is an **Open question** (Section M).

### C.8 Other applications and interfaces

| Interface | Purpose | Evidence |
|---|---|---|
| **Account API (customer API keys)** | Customers create and revoke API keys in Mailbox and automate actions: list items, open/scan, discard, rescan, shred (and cancel them), manage system automation rules. Includes self-service API documentation and API-error notification emails. | Confirmed (account-docs routes, AccountApiKey). |
| **Application authentication** | System-to-system logins for internal applications. | Confirmed route; consumers unknown. |
| **Developer dashboard** | Internal tool to run commands (for example subscription renewal) on demand. | Confirmed route; internal use. |
| **Webhooks (inbound)** | Online notary, Notary Live, Dwolla, Stripe, Braintree disputes, AfterShip tracking, Help Scout, Persona inquiry status. | Confirmed. |
| **CRM lead endpoint** | Store/website lead capture into Zoho CRM. | Confirmed. |
| **Legacy PSM app (`/home/ola/psm`)** | Older Symfony application on the device. | Not analyzed; assumed legacy. |

### C.9 Shared vs application-specific capabilities

| Capability | Mailbox | Operator | Manager | ShipDesk Web |
|---|:---:|:---:|:---:|:---:|
| Login, 2FA, password reset | ✓ | ✓ | ✓ | ✓ |
| View mail items | ✓ (own) | ✓ (store) | ✓ (all, via customers/QC) | — |
| Request mail operations | ✓ | on behalf (remote login) | on behalf (remote login) | — |
| Perform mail operations | — | ✓ | — | — |
| Form 1583 / ID verification | submit | review | manage/review | — |
| Shipping engine (rates, labels, tracking) | ✓ (forwarding) | ✓ (fulfillment) | view/unlock | ✓ (direct shipments) |
| Billing statements | ✓ | store statements | all, refunds, credits | ✓ |
| Store configuration | — | own store | all stores | own store (carriers, payment) |
| Account administration | own account | store customers | all accounts | own account / store |

---

## D. Main Business Domains

Each domain lists Purpose, Main Capabilities, Primary Actors, Application Coverage and Key Dependencies.

### D.1 Customer registration and account management
1. **Purpose**: Create and maintain PSM customer accounts.
2. **Capabilities**: Self-registration (pick store address and plan, pay, activate); operator- or admin-created accounts and **bulk invitations** (account stays **Inactive** until the customer activates it); activation email and resend; account profile (Personal/Business); account statuses **Inactive → Active → Suspended (Locked) / Payment Issue (Force Card Change) → Closed**, with **reopen**; transfer account to another store; notes; activity and status history; fraud/legit flags; suspicious-data checks and reCAPTCHA on sign-up.
3. **Actors**: Customers, operators, admins, system.
4. **Coverage**: Mailbox, Operator, Manager.
5. **Dependencies**: Billing (activation charge), Subscriptions, Verification, Notifications, CRM.

### D.2 Mailbox subscriptions and store addresses
1. **Purpose**: Link an account to one or more stores and addresses under a plan.
2. **Capabilities**: **Account store subscription** (one per store; holds the **mailbox number**), **plan subscription** (monthly or yearly; default plans Starter, Standard, Premium, plus Free and 30-day Free Trial; mailroom plan types also exist), **address subscriptions** (street address / PO box, premium variants), **feature subscriptions** and plan limits per operation; change plan (upgrade charged in time, prorated), cancel proposed plan, change billing date, add/remove/restore addresses (removal effective at next renewal), deactivate or close a store subscription, release mailbox numbers. Subscription statuses: Active, Suspended, Transferred, Deactivated, Unsubscribed, Closed.
3. **Actors**: Customers, admins (plan changes and price overrides), operators (view), system (renewal).
4. **Coverage**: Mailbox, Operator, Manager.
5. **Dependencies**: Billing, Stores, Verification (per recipient per store), Mail operations (plan limits).

### D.3 Recipients and mailbox assignments
1. **Purpose**: Define who may receive mail at an address and which user's mailbox an item goes to.
2. **Capabilities**: Users (owner, sub-users) and recipients (user aliases) with relation types and business details; recipient subscriptions per store; each item belongs to a user; transfer items between users on the same account; deactivation and restoration of users and recipients; automatic deletion of deactivated users and recipients by a daily job.
3. **Actors**: Customers, operators (assignment), admins.
4. **Coverage**: Mailbox, Operator, Manager.
5. **Dependencies**: Verification (Form 1583 per recipient), Billing (extra user/recipient fees), Mail lifecycle (assignment).

### D.4 Incoming mail management
1. **Purpose**: Turn physical mail into digital mailbox items.
2. **Capabilities**: Upload single items or scanner batch files (OXI), envelope front/back images, item type, sender name (with AI sender suggestion), carrier (USPS or other), dimensions and weight, barcodes; **assign** to the customer (pending assignments are flagged after a configured number of days); folders (new, opened, saved, trash; custom folders); read/unread, importance marks; item history; quality-control review; storage tracking.
3. **Actors**: Operators, customers, admins (QC).
4. **Coverage**: Operator (intake), Mailbox (view), Manager (QC).
5. **Dependencies**: Recipients, Verification (item release), Notifications, Storage billing, Automation rules.

### D.5 Mail item classification and statuses
1. **Purpose**: Drive which operations and prices apply.
2. **Capabilities**: Item types: Envelope (mail), Package, Magazine/Catalog, Postcard, Large Envelope, Official Mail, **Service of Process**. Each operation has its own status family (pending, frozen/in progress, completed, canceled, aborted, unfrozen, reverted). Items can be locked by an operator while being worked on.
3. **Actors**: Operators set types; system tracks statuses.
4. **Coverage**: All PSM apps.
5. **Dependencies**: Operations, Shipping (dimensions and weight defaults by type), Billing (price by operation and type), Verification (carrier and store rules).

### D.6 Customer mail operation requests
1. **Purpose**: Let customers decide what happens to each item.
2. **Capabilities**: Open & scan (black/white or color), rescan (cover, contents, front, back), forward/ship, consolidate, local pickup and pickup requests, discard (recycle) with or without deleting the digital copy, shred, return to sender, transfer to another user, email as PDF, download, AI summary; cancel a pending request; **automation rules** (by sender, item type; actions move, mark, transfer, discard, scan, shred, AI summary) including system rules (auto-scan, auto-discard, auto-shred, avoid storage).
3. **Actors**: Customers, automation, operators/admins via remote login, Account API.
4. **Coverage**: Mailbox, mobile, Account API.
5. **Dependencies**: Subscription status and plan limits, Verification, Billing, Store settings, Notifications.

### D.7 Store operations and fulfillment
1. **Purpose**: Execute requests physically and record results.
2. **Capabilities**: Work queues per operation type and per customer, 30-minute work locks, complete/cancel/flag operations, undo (revert) completed scan, discard, shred, consolidation, pickup and rescan; complete manual shipments; complete pickups; recycle items of closed accounts; delayed-operation alerts (operations pending more than 5 days, emailed daily) and daily pending-operation counts; operator notification preferences per operation; store statistics and USPS quarterly report.
3. **Actors**: Operators, admin operators.
4. **Coverage**: Operator; oversight in Manager.
5. **Dependencies**: Mail operations, Shipping, Billing (fees on completion), Notifications.

### D.8 Shipping and shipment management (PSM forwarding)
1. **Purpose**: Forward mail and packages to customers.
2. **Capabilities**: Shipping destinations (address book with validation), shipment methods and live rates, customs declarations and documents-only international shipments, landed cost (duties/taxes) estimation, AI carrier recommendation and customs estimation, labels and commercial invoices, tracking, transfer or pick up a pending shipment, unlock shipments, blocked shipping addresses.
3. **Actors**: Customers, operators, admins.
4. **Coverage**: Mailbox (request), Operator (fulfill), Manager (oversight).
5. **Dependencies**: Carrier integrations, Billing (in-time charge), Verification, Store carrier configuration.

### D.9 ShipDesk account management
1. **Purpose**: Onboard and manage ShipDesk retail stores and online shippers.
2. **Capabilities**: Retail store sign-up (pending), email activation, admin **approve / reject / close / reopen**; retail store operators; online shipper (retail account) sign-up, activation, close, reopen, transfer (change location); payment methods for accounts and stores.
3. **Actors**: Retail store operators, online shippers, PSM admins.
4. **Coverage**: ShipDesk Web, Manager.
5. **Dependencies**: Stores (approval converts to PSM store), Billing, Notifications.

### D.10 ShipDesk shipping workflows
1. **Purpose**: Create direct (guest) shipments.
2. **Capabilities**: Sender and recipient details, packaging options (carrier packaging, custom packaging, with dimensions), rates, shipment purpose and customs, trade terms (DDU/DDP), landed cost, signature and acknowledgement, payer selection, payment (card or payment link), label and documents, receipt, edit and cancel-edit shipment, cancel/void, tracking updates, history.
3. **Actors**: Retail store operators, online shippers, walk-in senders (payers).
4. **Coverage**: ShipDesk Web.
5. **Dependencies**: Carrier integrations, Payment gateways, Store payouts.

### D.11 Carrier accounts and carrier integrations
1. **Purpose**: Make carriers and services available per store.
2. **Capabilities**: Store shipment carriers and enabled methods (separately for PSM forwarding, ShipDesk guest shipping and custom carriers), store's own carrier accounts (DHL Express, FedEx, UPS, Stamps.com/USPS, Canada Post) or default platform accounts, shipment settings (markup, material fees, unit system), rate display mode (automatic vs manual stores).
3. **Actors**: Admins, admin operators, ShipDesk store operators.
4. **Coverage**: Manager, Operator, ShipDesk Web.
5. **Dependencies**: Shipping (both products), Billing (markup and fees).

### D.12 Billing, payments, credits and statements
1. **Purpose**: Charge customers, pay stores, and keep ledgers.
2. **Capabilities**: Recurring renewals, usage fees, in-time charges, billing statements and summaries (receipts), sales tax, credits and balance, refunds (to card or as credit), retries of failed charges, manual charges, store billing options (automatic vs manual), store credits, store revenue reports and payouts, ShipDesk payouts, guest shipment payments and payment links, disputes.
3. **Actors**: Customers, admins (billing, finance), system, stores (payout recipients).
4. **Coverage**: All apps.
5. **Dependencies**: Payment gateways, Subscriptions, Operations, Shipping, Account status.

### D.13 Identity verification and USPS Form 1583
1. **Purpose**: Legal/regulatory and risk control over who may receive and release mail.
2. **Capabilities**: Form 1583 per recipient per store (generate, notarize online, upload, review accept/decline with reasons, auto-accept after 3 days where enabled, expiry), Persona identity verification (inquiry, resume, documents, manual operator status change), risk thresholds (package volume), store-level requirements for operations and for pickup.
3. **Actors**: Customers, operators, admins (notary/support), system.
4. **Coverage**: Mailbox, mobile, Operator, Manager.
5. **Dependencies**: Mail operations (release gate), Billing (notary and verification fees), Stores (settings), Notifications.

### D.14 Roles, permissions and user access
1. **Purpose**: Control what each identity can do.
2. **Capabilities**: Separate identity types; account admin users; operator admin; admin roles and permissions; remote login (admin or operator into a customer mailbox, with closed-account access in specific cases); 2FA (SMS via Firebase, authenticator app); remember-browser; session sign-out; Access Users (in development).
3. **Actors**: All.
4. **Coverage**: All apps.
5. **Dependencies**: Every domain.

### D.15 Notifications and communications
1. **Purpose**: Keep customers, operators and admins informed.
2. **Capabilities**: ~66 transactional emails (account lifecycle, passwords, addresses, Form 1583, mail handling, undo, billing, store and manager alerts, ShipDesk), push notifications to mobile, in-app notifications and banners, real-time socket events (for example verification tab visibility), customer notification settings (per operation, with CC addresses), operator and manager notification preferences, Trustpilot invitations. Brand-specific sender identity for most customer emails.
3. **Actors**: System; all user groups as recipients.
4. **Coverage**: All apps.
5. **Dependencies**: Every domain that changes state. Detailed list: `/mnt/project-files/emails/`.

### D.16 Account suspension, closure and reactivation
1. **Purpose**: Handle non-payment and customer exits.
2. **Capabilities**: Automatic suspension and closure by the daily renewal job using per-plan grace and suspension periods; final notices; retry card, change card, reactivate (pay outstanding statement); close by customer, operator or admin, with optional deletion (obscuring) of personal data; close individual store subscriptions; close requests from stores to PSM; reopen closed accounts.
3. **Actors**: System, customers, operators, admins.
4. **Coverage**: Mailbox (reactivation area, close account), Operator, Manager.
5. **Dependencies**: Billing, Mail operations (pending items are canceled; items recycled), Shipping (blocks closure while automated shipments are pending), Verification (inquiries invalidated), CRM.

### D.17 System administration and configuration
1. **Purpose**: Configure the network.
2. **Capabilities**: Brands, stores (type PSM, retail or virtual; active/inactive; international; billing option; free trial; verification settings; consent-form rules for pickup; auto-accept; display shipment rates; keying option self vs PSM in-store keying; registered agent; unit system; time zone), service sites and addresses, plans and prices (per store), store extra settings, registration links, operator management, Registered Agent state regulations, blocked addresses, quality control, statistics.
3. **Actors**: Admins, admin operators.
4. **Coverage**: Manager, Operator (own store).
5. **Dependencies**: Every customer-facing domain.

### D.18 External integrations
See Section L.

### D.19 Additional domains found in code

| Domain | Summary |
|---|---|
| **Registered Agent & Service of Process** | Recipients (businesses) can subscribe to Registered Agent service at stores that offer it; state regulations are maintained by admins; Service of Process items have their own status tracking and a Manager activity dashboard. |
| **HIPAA subscription** | Per-mailbox yearly subscription; HIPAA-restricted mailboxes block some features (for example email as PDF) and add HIPAA handling fees. Enabling is limited to Billing Admin, Super Admin and Support Admin. |
| **AI services** | AI mail summaries (per item, or automatic after scan by plan/rule), OCR rating, AI sender-name suggestion, AI carrier recommendation and AI customs estimation for shipments. Provider: Claude (Anthropic) library in the API. |
| **Storage** | Daily storage-fee accrual for items held past the free period; "avoid storage" automation can auto-discard/shred items before fees apply. |

---

## E. High-Level Mail Lifecycle

### E.1 Main flow

| Step | What happens | Who | Notes |
|---|---|---|---|
| 1. Arrival | Physical mail or package arrives at the store address. | Carrier → store | |
| 2. Intake & classification | Operator uploads the item: images, item type, sender, carrier, size, weight, barcode. Batch uploads from scanner files are supported. | Operator | Keying can be done by the store or by PSM ("PSM in-store keying"). |
| 3. Association | Item is assigned to the customer's mailbox (mailbox number) and to a user. Unassigned items stay "pending assign" and are flagged after a configured number of days. | Operator | |
| 4. Availability | Item appears in the customer's "new" folder. Automation rules may act immediately (move, mark, transfer, auto-scan, auto-discard, auto-shred, AI summary). | System | Rules wait if verification is missing. |
| 5. Notification | "New Mail Delivered" email (setting-dependent, optional envelope image), push notification to the mobile app, real-time update. | System | Sent to the recipient's user; if inactive, to the owner. |
| 6. Review | Customer views images, details, history; marks or files the item. | Customer | |
| 7. Request | Customer requests an available operation. | Customer, rule, API, or remote-logged-in staff | Eligibility checks below. |
| 8. Processing | Operator locks the request, performs it, and completes it (or cancels it with a reason). | Operator | Operators can later **undo** completed scan, discard, shred, consolidation, pickup and rescan. |
| 9. Final state | Item reaches a final state: scanned (stays in mailbox), shipped, picked up, recycled, shredded, returned, consolidated into a new package, or held in storage. Fees are recorded. Completion email or notification is sent. | System | Closed accounts: remaining items are recycled. |

### E.2 Operations and their high-level meaning

| Operation | Business meaning | Completion result |
|---|---|---|
| Open & scan | Open the envelope and scan contents (B/W or color). | PDF in mailbox; "Scan Complete" email; optional AI summary. |
| Rescan | Redo cover image, contents, front or back. | Updated images/PDF; "Rescan Complete" email. |
| Shipment (forward) | Ship one or more items, or a consolidated package. | Label and tracking; "Forward Complete" email. |
| Consolidation | Combine at least 2 packages into one before shipping (consolidated packages up to 150 lb are treated as normal size). | New consolidated package item; "Consolidate Complete" email. |
| Pickup | Customer collects in person: requested in advance (with notice period and appointment slots) or local pickup at the counter. Uncollected pickup requests are auto-canceled after 1 week. | Item marked picked up; pickup fees where chargeable. |
| Discard (recycle) | Dispose of the item, optionally deleting the digital copy. | Item recycled. |
| Shred | Secure destruction. | Item shredded. |
| Return to sender | Return the item. Separate "return to post office" also exists. | Item returned. |
| Transfer | Move an item to another user on the same account. | "Item Transferred" email. |
| Email as PDF / download | Share scanned content. | Email to entered addresses (not for HIPAA-restricted mailboxes). |
| Check deposit | Constants and statuses exist (deposit pending, succeeded, failed, returned; "unlimited check deposit" feature). | **Open question**: no current request endpoint was found; possibly legacy. |

### E.3 Conditions controlling operation availability (Confirmed unless tagged)

| Condition | Rule |
|---|---|
| **Ownership** | The requester must own the item (or be authorized for it on the same account); remote-logged-in operators are limited to their service site. |
| **Account status** | Requests generally require an **Active** account. Free local pickup is allowed for Active, Suspended, Payment Issue and even Closed accounts; chargeable pickup requires Active (operators can force it for suspended accounts). Inactive accounts cannot pick up. |
| **Subscription status** | Return requires an active store subscription. Closing an account or mailbox cancels pending requests. |
| **Current item status** | Each operation selects only items in an eligible state (for example "openable", "returnable", "pickable"); items locked or in another pending operation are excluded. |
| **Item type** | Drives available operations, shipping dimensions and prices (for example consolidation applies to packages; Service of Process items have their own handling). |
| **Verification** | Before open, discard, ship, consolidate and pickup, the system checks the item's store: US stores may require an accepted/received **Form 1583** for the recipient; international stores, non-USPS-carrier items (unless the store accepts Form 1583 only) and risk-flagged users may require **Persona ID verification**. Separate store switches apply to pickup. When a rule (automation) triggers the request and verification is missing, the request is skipped silently instead of failing. |
| **Plan eligibility** | Plan features and per-operation limits apply; usage beyond limits is charged. Plan limits per operation can be overridden by admins. |
| **HIPAA** | HIPAA-restricted mailboxes block email-as-PDF and add HIPAA handling. |
| **Store configuration** | Automated vs manual shipping, verification switches, pickup options and storage rules are per store. |

---

## F. High-Level Shipping and ShipDesk Behavior

### F.0 The three shipping models at a glance

The platform has **three shipping models**. Two belong to PostScan Mail forwarding: which one applies is decided by the **store's setting**, not by the customer. The third is ShipDesk.

| | **1. Mailbox Automated Shipping Label** | **2. Mailbox Manual Shipping Label** | **3. ShipDesk Automated Label** |
|---|---|---|---|
| **Product** | PostScan Mail | PostScan Mail | ShipDesk |
| **What is shipped** | Existing mail items or a consolidated package in the customer's mailbox. | Existing mail items or a consolidated package in the customer's mailbox. | A new shipment; no mail items are involved. |
| **Who starts it** | Customer in Mailbox (web or mobile). | Customer in Mailbox (web or mobile). | Any ShipDesk user (Section C.6.1): retail store user, individual or small business online user, or a PSM operator or Mailbox user through remote login. |
| **When it applies** | The store shows live rates (automatic store). | The store does not show live rates (manual store). | Every ShipDesk shipment. |
| **Rates** | Live carrier rates shown to the customer. | No live rate purchase at request time; the operator sets the shipment details. | Live rates from the store's ShipDesk carriers. |
| **Label created** | Immediately when the customer submits, through the platform's carrier gateway. | By the operator, who completes the shipment with the label and tracking number. | Immediately when the shipment is submitted and paid. |
| **When the charge happens** | Immediately, at submission. | When the operator completes the shipment. | At submission, to the store, the guest's card or the shipper's account. With a payment link, the label waits until it is paid. |
| **Operator's job** | Print the label and documents, pack, hand over. | Create the label, enter tracking, pack, complete. | Store operator prints and hands over; online shippers print their own label (**Inferred**). |
| **"Forward Complete" email** | Sent immediately. | Sent 15 minutes after completion, so tracking can be added. | Not applicable; ShipDesk has its own shipment emails and receipts. |
| **Cancel / void** | Label voided automatically; if that fails, support is emailed to void it manually. | Pending shipment canceled before completion. | Voided while not yet in transit; failed voids email support. |
| **Details** | Section F.1 | Section F.1 | Section F.2 |

No **manual-label** model was found for ShipDesk; every ShipDesk label is bought through the carrier gateway.

### F.1 PostScan Mail shipping (forwarding of existing mail items)

| Step | Behavior |
|---|---|
| **Request** | The customer selects one or more items (or a consolidated package) in Mailbox and chooses "ship". |
| **Eligibility** | Items must be shippable (status, ownership, not locked), verification must be satisfied for the store, and the destination must not be on the blocked-address list. |
| **Address selection** | The customer picks a saved shipping destination (address book), validated through address verification. A recipient identification (tax ID or similar) can be required for some destinations. |
| **Method and carrier** | The system returns available methods and rates from the store's enabled carriers (domestic and international). AI can recommend a carrier. |
| **Customs and duties** | International shipments need customs lines and a declared value, except "documents only" shipments. Trade terms DDU or DDP; DDP adds a landed-cost (duties and taxes) estimate; some carriers do not allow DDP. Insurance up to $2,499. |
| **Rate calculation and charges** | Customer pays postage plus handling, markup, shipping material and landed-cost fees (default markup and material fees are configurable per store). |
| **Two store modes** | **Automatic stores** (store shows live rates): the label is purchased immediately when the customer submits, the customer is charged **in time** (immediately), and the operator only prints and hands over the package. **Manual stores**: a pending shipment is created; the operator completes it with the label and tracking number, and the charge happens at completion. |
| **Operator fulfillment** | Operator locks the shipment, prints labels and documents (commercial invoice where needed; a single "print and process" action exists), packs and completes. |
| **Labels and tracking** | Labels come from the carrier gateway; tracking is registered with AfterShip and updated by webhook. |
| **Completion** | "Forward Complete" email (immediately for automated labels; 15 minutes later for manual shipments so tracking can be added). If an automated label cannot be voided on cancellation, PSM support is emailed to void it manually. |

### F.2 ShipDesk shipping (direct shipments)

| Step | Behavior |
|---|---|
| **Who creates** | A **retail store operator** (for a walk-in sender) or an **online shipper** (for themselves). |
| **Sender and recipient** | Sender name, email, phone and company; recipient address (validated) and contact; address book for repeat recipients. For store shipments the origin is the store; online shippers may provide their own origin (**Inferred** from payer rules). |
| **Package details** | Mail type (envelope, large envelope, package, large package, oversized package), packaging option (carrier packaging, carrier packaging with dimensions, or custom), weight and dimensions, documents-only option, shipment purpose and customs lines for international shipments. |
| **Rates and carrier selection** | Rates from the store's ShipDesk carriers (separate from its PSM forwarding carriers); AI carrier recommendation and landed-cost calculation are available. |
| **Payer** | **Store** (the store's saved payment method pays), **Guest user** (the walk-in sender pays by card at the counter, or through a payment link sent by email or SMS), or **Account** (the online shipper's saved payment method). Store operators can choose store or guest payer; online shippers use account payer. |
| **Price build-up** | Carrier rate + handling fees + shipping material fees + landed-cost fees + markup + shipment margin + card processing fees; maximum $2,499. |
| **Label generation** | Label and documents are created when the shipment is submitted and paid. With a payment link, the shipment waits in **Awaiting Payment**; unpaid links expire (daily job) and the shipment may be canceled automatically. |
| **Edit and cancel** | Shipments can be edited while Pending, Awaiting Payment or Awaiting Pickup (cost difference is charged or refunded); canceled/voided while not yet in transit. Labels that cannot be voided automatically trigger a "manual void required" email to support. |
| **Tracking and history** | Statuses: Pending, Awaiting Payment, Awaiting Pickup, In Transit, Out for Delivery, Failed Attempt, Delivered, Exception, Expired, Completed, Voided, Canceled. Tracking via AfterShip; full shipment history and receipts. |
| **Payment and account requirements** | Online shippers must be activated and have a payment method. Retail stores must be approved by PSM, and store payment requires a configured funding source. |
| **Web vs mobile** | Only ShipDesk Web was found. See Section M. |

### F.3 PostScan Mail and ShipDesk relationship

| Topic | Shared or independent |
|---|---|
| **Platform** | Shared: one API, one database, one admin app (Manager). |
| **Users and logins** | Independent identities in practice: PSM customers log in to Mailbox, online shippers to ShipDesk (retail accounts are flagged and blocked from PSM mailbox functions). ShipDesk store operators are operators of a store. Online shipper emails must be unique within the brand. |
| **Accounts** | Online shippers are stored as accounts flagged as retail accounts, attached to a store subscription at a company-managed PSM store or the virtual store. |
| **Stores** | Shared store network. A ShipDesk retail store is created as a "retail" store, pending approval. On **approval** PSM creates plans, address services and in-house (forwarding) carriers for it, turns on live rates, and switches it to a **PSM store**, so it can host mailboxes. Rejecting an approved store reverts it to a retail store. |
| **Permissions** | Shared admin permission model; ShipDesk-specific permissions exist (retail accounts management, close/reopen retail accounts, shipper billing, store shipper billing, retail store management, view stores requests). |
| **Billing** | Shared billing engine and gateways, but different charge flows: PSM uses subscriptions + scheduled/in-time account charges; ShipDesk charges per shipment to a guest card, a store card or a shipper account card. Store payouts exist for both (ShipDesk has its own payout statement email). |
| **Shipping engine** | Shared: carrier gateways, rate retrieval, packaging types, customs, landed cost, AI recommendation, label voiding, tracking. Carrier configuration is kept separately per purpose (in-house PSM forwarding vs guest/ShipDesk vs custom). |
| **Independent workflows** | PSM forwarding always starts from mail items in a mailbox and is fulfilled by store operators; ShipDesk shipments are created directly and have no mail items. |
| **Change impact** | A change to the shared shipping gateway, packaging rules, customs validation, landed-cost logic, carrier configuration or tracking affects **both** PSM forwarding and ShipDesk. A change to guest-shipment payer or payment-link logic affects ShipDesk only. A change to store approval affects both store networks. |

---

## G. High-Level Billing Behavior

### G.1 PostScan Mail billing

| Topic | Behavior |
|---|---|
| **Plans** | Per-store plans (monthly or yearly) with features and per-operation limits; default plan family Starter, Standard, Premium; Free and 30-day Free Trial plans ("demo" accounts); mailroom plan types. Stores can have their own prices; admins can change plan names, prices and limits per account. |
| **Recurring charges** | A daily renewal job charges due plan renewals together with all pending usage fees on the account (**scheduled charge**). Yearly HIPAA subscriptions and add-on subscriptions renew with the account. |
| **Mail operation fees** | Recorded when operations happen (scans beyond limits, handling, pickups, storage, extra users/recipients, AI summaries, HIPAA handling) and collected at the next scheduled charge. |
| **Shipping charges** | Postage and fees are charged **in time** (immediately) when the label is bought (automatic stores) or when the operator completes a manual shipment. A declined card makes the shipment request fail. |
| **Other in-time charges** | Mid-cycle plan upgrade (prorated difference), online notarization (falls back to a scheduled charge if it fails), identity verification fee (**Inferred** from transaction types). |
| **Activation** | Self-registration charges the first statement at activation (or an activation charge when the brand offers a free trial). Accounts created by staff stay inactive until the customer activates. |
| **Payment methods** | Credit cards and PayPal through Braintree (also USAePay); Stripe for link-based payments; Recurly is a legacy gateway ("update your payment information" campaign). |
| **Credits, refunds, adjustments** | Account credit/balance (added by admins, or from refunds and plan downgrades); refunds to the card or as credit; automatic refund if a later step fails after charging; manual charges; store credits (one-time or recurring) that stores can grant. |
| **Statements** | Account billing statements split into per-store statements and summaries; downloadable PDFs; "Receipt for your PostScan Mail subscription" email after every successful charge above $0; sales tax per store/account. |
| **Store billing option** | **Automatic** stores: PSM charges the customer's card. **Manual** stores: the store bills the customer itself and statements are marked paid; card retry and reactivation are not available. |
| **Failed payments** | Failed scheduled charges are retried daily. Each store subscription counts failures; past the plan's **grace period** it is **suspended**; when all of an account's mailboxes are suspended the account is **locked** and a suspension email is sent; final notices go out before closure; past the **suspension period** subscriptions are closed and the account can be closed automatically. Customers recover by retrying the card, changing the card (re-charges the last unpaid statement) or reactivating. |
| **Store side** | Stores receive revenue reports and payouts (Dwolla bank transfers) on monthly, bi-weekly or weekly cycles; payout failures notify managers and operators. |

Detailed reference: `/mnt/project-files/payments/scheduled-vs-in-time-payments.md`.

### G.2 ShipDesk billing

| Topic | Behavior |
|---|---|
| **Account or subscription charges** | No ShipDesk subscription charges were found. Online shippers pay per shipment. **Open question**: whether any ShipDesk plan or fee exists outside per-shipment charges. |
| **Shipment payment** | Charged per shipment to the selected payer: guest card (Braintree), store's saved card, or online shipper's saved payment method; payment links (Stripe, link-based) for guests. Edits charge or refund the cost difference. |
| **Carrier-related charges** | Carrier rate plus PSM/store fees (handling, material, markup, margin, landed cost, card processing). |
| **Store economics** | Retail stores are created with a default **software license fee of 40%** and receive ShipDesk payout statements; PSM keeps the license fee share (**Inferred** from payout and license-fee fields; exact split rules not traced). |
| **Dependencies** | Payment gateways, store payment profiles and funding sources, payout process. |

### G.3 Shared vs independent billing

The **billing engine, gateways, statements and payout process are shared**; the **charging workflows are independent**. PSM charges accounts through scheduled and in-time ledgers with suspension/closure consequences. ShipDesk charges per shipment, with payment failure simply blocking the shipment (no suspension cycle).

### G.4 Impact of payment outcomes

| Outcome | Registration | Subscription eligibility | Shipping | Account status |
|---|---|---|---|---|
| PSM activation charge fails | Account stays Inactive / not activated. | — | — | Inactive (or Payment Issue for registration card problems). |
| Scheduled renewal fails | — | Grace period, then suspended store subscriptions. | Chargeable operations restricted when suspended. | Active → Suspended (Locked) → Closed. |
| In-time shipment charge fails | — | — | Shipment request fails; nothing is created. | Unchanged. |
| ShipDesk guest/store/account charge fails | — | — | Shipment not created (or stays awaiting payment for links). | Unchanged. |
| Payment dispute (Braintree webhook) | — | — | — | Account flagged with payment dispute; affects review invitations (**Inferred** wider impact). |

---

## H. High-Level Verification Behavior

### H.1 Mechanisms

| Mechanism | Purpose | Applies to |
|---|---|---|
| **USPS Form 1583** | US postal requirement authorizing a commercial mail receiving agency to receive mail for a person or business. | Each **recipient** at each **US store** where the store requires it. Applies to individuals and employees; not to children. |
| **Persona identity verification** | Identity check of the **user** (documents, selfie/inquiry). | Users at **international stores** (replaces Form 1583 there), users flagged by **risk thresholds** (for example a number of packages within 30 days), store rules, or operator requirement; also non-USPS-carrier items at US stores that accept both methods. |
| **Notarization** | Form 1583 must be notarized: online notary (in-app), Notary Live, local notary, or manual upload. | Form 1583 submissions. |
| **Email verification** | Email addresses are verified (QuickEmailVerification); unverified addresses do not receive most emails. | Users. |
| **2FA** | SMS or authenticator app. | Users, admins, ShipDesk users. |

### H.2 Triggers and outcomes

| Topic | Behavior |
|---|---|
| **Triggers** | Subscribing to a US store address (Form 1583 required per recipient); subscribing to an international store (ID verification); crossing risk thresholds; store or operator flag. The Form 1583 and ID verification tabs and banners appear and disappear in real time. When all recipients require Form 1583, Form 1583 takes priority over ID verification. |
| **Form 1583 statuses** | Blank → Received → Accepted / Declined; Expired. Received forms can be auto-accepted after 3 days at stores with auto-accept. Declines list fixable reasons to the customer; ID-related declines go to support. Reminder email "Submit your USPS Form 1583" (once per customer). |
| **ID verification statuses** | Blank, Created, Pending, Needs Review, Completed, Approved, Declined, Expired, Failed. Webhooks from Persona update status; operators/admins can set the status manually; a later Persona update overrides a manual change. Some statuses auto-approve after 2 days. |
| **Restrictions when incomplete** | Mail can still arrive and be viewed, but operations on affected items (open/scan, discard, shipping, consolidation, pickup) are blocked until the store's requirement is met; automation rules wait. Whether an item was received after verification also affects release (**Confirmed** check, exact business rule to be documented in the module doc). |
| **Responsibilities** | Customers submit; operators review for their store (accept/decline, set ID status); admins (consent-form management permission, notary role) review and filter; system auto-accepts, expires and reminds. |
| **Closure** | Closing an account invalidates open ID verification inquiries. |

### H.3 ShipDesk approval and verification

ShipDesk has **no Form 1583 or Persona verification** in the code reviewed. Its controls are **account approval and activation**: retail stores are **pending until PSM admins approve them** (and can be rejected or closed); retail stores and online shippers **activate by email link**; sign-up uses reCAPTCHA, signature validation and suspicious-data checks; addresses are validated. Mail-related verification and ShipDesk approval are separate processes.

---

## I. System-Wide Business Rules and Dependencies

| Area | Rule | Influences |
|---|---|---|
| **Account eligibility** | Account statuses: Inactive, Active, Suspended (Locked), Payment Issue (Force Card Change), Closed. "Active-like" statuses (Active, Suspended, Payment Issue) are used for searches, API keys and pickups. Retail accounts use only Inactive, Active, Closed. | Every customer action, billing, notifications. |
| **Subscription states** | Store subscriptions are Active, Suspended, Transferred, Deactivated, Unsubscribed or Closed; an account is locked when all its mailboxes are suspended. | Operations, billing, verification visibility. |
| **Mail item ownership** | Items belong to a user on an account and a store; transfers stay within the account; operators see only their store. | Operations, remote login, reporting. |
| **Recipients** | Recipients need their own subscription and, at US stores, their own Form 1583. | Verification, mail assignment, billing (extra recipients). |
| **Roles and permissions** | Only the main user closes the account; account admins manage users and receive billing; admin operators manage the store; Manager actions require permissions. | All apps. |
| **Verification** | Store settings decide whether Form 1583 or ID verification is required for operations and for pickup; international stores use ID verification. | Operations, shipping, pickup, automation. |
| **Payments** | Scheduled vs in-time ledgers; failed scheduled charges drive suspension and closure; failed in-time charges fail the action. Manual-billing stores bypass card charging. | Account status, shipping, registration. |
| **Shipping eligibility** | Blocked addresses, carrier availability per store, customs requirements, insurance and price caps ($2,499), DDP limits, maximum package weights per gateway. | PSM forwarding and ShipDesk. |
| **Closure guards** | An account cannot be closed while operations are in progress or automated shipments are pending; online shippers cannot close with pending or in-transit shipments; operators cannot close an account with a pending close request. | Account management, shipping. |
| **Statuses** | Operation statuses (pending, in progress/frozen, completed, canceled, aborted, reverted) and shipment statuses drive queues, notifications and billing. Completing or undoing an operation changes fees. | Operator work, billing, notifications. |
| **Store configuration** | Store type, billing option, free trial, international flag, verification settings, live rates, carriers, plans and prices, keying option and pickup options are set per store and inherited by every customer there. | All domains. |
| **Carrier accounts** | A store either uses its own carrier credentials or the platform defaults; one account per carrier per store. | Rates and labels in both products. |
| **Automated operations** | Daily/periodic jobs (Section K.2) change account and item states without user action. | Billing, notifications, items, verification. |
| **Cross-application** | All apps share data in real time; admins and operators can act inside a customer's mailbox through remote login; real-time events update open screens. | Testing and change impact. |

### I.1 Scheduled automation (Confirmed from the scheduler, UTC)

| Time | Job | Business effect |
|---|---|---|
| 04:00 daily | Subscription renewal | Charges renewals and pending usage; suspends and closes on failure. |
| 04:00 daily | Automatic user-defined rules | Applies customer automation rules. |
| 04:30 daily | Flag pending assignments | Flags items not assigned after N days. |
| 05:00 daily | Auto-approve documents | Auto-accepts Form 1583 and ID verification after configured days. |
| 05:00 daily | Complete-registration follow-up | Reminds inactive new accounts (see Section M for a known issue). |
| 06:30 daily | Storage renewal | Accrues storage fees. |
| 08:15 daily | Summarize billing statements | Builds statement summaries and receipts. |
| 11:00 daily | Retry charges; deactivate payment links | Retries failed scheduled charges; expires ShipDesk payment links. |
| 13:00 daily | Trustpilot invitations | Review requests to eligible customers. |
| 14:00 daily / 07:00 daily | Online notary check / delete | Follows up and cleans online notarizations. |
| 16:00 daily | Pending-operation counts | Emails operators. |
| 17:00 daily | Suspended account notices | Final notices before closure. |
| 18:00 daily | Cancel pickups | Cancels uncollected pickup requests. |
| 19:00 daily | Form 1583 reminder | Reminder email (see Section M for a known issue). |
| 21:00 / 22:00 daily | Delete images for closed accounts; delete deactivated users and recipients | Data clean-up. |
| 23:00 daily | Delayed pending operations | Alerts on overdue requests. |
| 1st, 8th, 15th, 22nd | Store revenue | Store revenue statements and payouts by cycle. |
| 1st of month | Monthly statistics; card expiry alerts | Reporting; "card expires soon" email. |
| Weekly | Store weekly statistics | Reporting. |
| Twice a year | Activity log and push notification clean-up | Data retention. |
| Periodic | CRM sync | Zoho CRM updates. |

---

## J. System-Wide Business Goals

These are **observed functional objectives** derived from implemented behavior. No official company strategy document was available, so none of these is a confirmed company strategy.

| Goal | Evidence in the product |
|---|---|
| Remote access to physical mail | Virtual addresses, images, scans, AI summaries, mobile app. |
| Reliable, efficient mail operations | Work queues, locks, delayed-operation alerts, quality control, statistics, undo. |
| Secure mail handling | Form 1583, ID verification, HIPAA mailboxes, shredding, 2FA, address blocklist, fraud flags. |
| Customer self-service | Full request set, automation rules, API keys, self-service billing, closure and reactivation. |
| Efficient shipment creation and fulfillment | Automated label purchase, single-action print and process, consolidation, ShipDesk counter flow. |
| Multiple carriers | Many carrier integrations, store-owned carrier accounts, AI carrier recommendation. |
| Simplified shipping | Packaging presets, documents-only shipments, landed-cost estimates, payment links. |
| Subscription and transaction revenue | Plans and add-ons plus per-operation and per-shipment fees, markup and margins. |
| Operational automation | Daily jobs for billing, storage, rules, approvals, reminders and clean-up. |
| Identity and regulatory compliance | USPS Form 1583 workflow, USPS quarterly report, Registered Agent and Service of Process handling, data obscuring on closure. |
| Transparency | Emails, push, real-time events, tracking, statements and activity logs. |
| Scalability across stores and brands | Brands/white-label, store network with per-store configuration, bulk account invites, payouts, ShipDesk store onboarding feeding the PSM network. |

---

## K. High-Level Cross-Application Relationships

### K.1 Main interactions

| Business Process | Initiating Application / Actor | Related Applications | Main Business Outcome |
|---|---|---|---|
| Customer self-registration | Mailbox / customer | Manager (registration URLs, plans), Operator (new customer email) | Active account with store subscription, first charge, welcome email, CRM record. |
| Staff-created / bulk-invited account | Operator or Manager / staff | Mailbox (activation) | Inactive account until the customer activates. |
| Account and subscription management | Mailbox / customer; Manager / admin | Operator (view) | Plan, address, user and recipient changes; prorated or scheduled fees. |
| Account transfer to another store | Manager / admin | Mailbox, Operator (both stores) | Subscription moved; welcome email from new store; billing adjusted. |
| Incoming mail | Operator / operator | Mailbox, mobile | Item available, customer notified. |
| Mail operation request | Mailbox, mobile, Account API, rules / customer | Operator | Request queued, performed, result back in mailbox, fees recorded. |
| Undo completed operation | Operator / operator | Mailbox | Item restored; customer emailed (setting-dependent). |
| PSM shipping (forwarding) | Mailbox / customer | Operator, carriers, Manager (unlock) | Label, tracking, in-time charge, forward email. |
| ShipDesk shipment creation | ShipDesk Web / store operator or online shipper | Manager (oversight), carriers, payments | Paid label and tracking; payout to store. |
| ShipDesk store onboarding | ShipDesk Web / retail store | **Manager** (approve/reject) → **Operator/Mailbox** (new PSM store) | Approved store becomes a PSM location with plans and carriers. **Key PSM–ShipDesk dependency.** |
| Online shipper onboarding | ShipDesk Web or Manager registration URL | Manager | Active retail account linked to a PSM company-managed or virtual store. |
| Verification (Form 1583 / ID) | Mailbox / customer | Operator and Manager (review), Persona, notaries | Operations unblocked when accepted/verified. |
| Billing renewal and collections | System | Mailbox (statements, reactivation), Manager (refunds, credits), Operator (store statements) | Charges, receipts, suspension or closure. |
| Store payouts | System | Manager, Operator, ShipDesk Web | Revenue statements and bank payouts. |
| Administrative changes (stores, plans, carriers, settings) | Manager / admin | All apps | New rules apply to every customer and shipment at that store. |
| Account closure | Mailbox, Operator, Manager, system | All PSM apps, CRM | Pending requests canceled, items recycled, final charge, optional data deletion. |
| Notifications | System | All apps, email, push | Customers, operators and managers informed. |

### K.2 PSM–ShipDesk dependencies to watch

1. **Store approval** changes a store's type and capabilities across both products.
2. **Shared shipping engine** changes affect PSM forwarding and ShipDesk alike.
3. **Shared payment gateways and payout process** serve both products.
4. **Manager permissions** control both product administrations.
5. **Online shippers depend on PSM stores** (company-managed or virtual) for their location.

---

## L. System Boundaries and External Dependencies

| Integration | Business purpose | Used by | Domain | Impact if unavailable |
|---|---|---|---|---|
| **Braintree** | Card and PayPal payments, account-based payments, disputes. | Mailbox, ShipDesk, billing jobs | Billing | Registration, renewals, shipments and ShipDesk card payments fail; dispute flags not received. |
| **Stripe** | Payment links (link-based payments). | ShipDesk | Billing | Guest payment links cannot be paid. |
| **USAePay** | Card gateway. | Billing | Billing | Charges for accounts or stores on this gateway fail. |
| **Recurly** | Legacy subscription gateway. | Billing (legacy accounts) | Billing | Legacy-account campaigns affected. |
| **Dwolla** | Bank payouts to stores. | Billing jobs, store payment settings | Store payouts | Store and ShipDesk payouts fail; managers notified. |
| **RocketShip (RocketShipIt)** | Carrier rates, labels, voids (main gateway). | Mailbox, Operator, ShipDesk | Shipping | Rates, automated labels and voids unavailable in both products. |
| **Shippo, USPS APIs** | Additional shipping gateways. | Shipping | Shipping | Affected carriers/methods unavailable. |
| **Carriers** (FedEx, UPS, DHL Express, USPS/Stamps.com, Canada Post and others) | Physical transport. | Both products | Shipping | Corresponding methods unavailable. |
| **AfterShip** | Shipment tracking updates. | Both products | Shipping, notifications | Tracking statuses stop updating. |
| **Zonos** (and SimplyDuty on frontends) | Landed cost (duties and taxes). | Mailbox, ShipDesk | Shipping, billing | DDP quotes unavailable. |
| **SmartyStreets** | Address validation. | Mailbox, ShipDesk | Shipping, registration | Addresses cannot be validated. |
| **OpenCage** | Geocoding. | Platform | Addresses | **Inferred** location features affected. |
| **Persona** | Identity verification. | Mailbox, mobile, Operator, Manager | Verification | ID verification cannot start or update; dependent operations stay blocked. |
| **Online notary services** (Notarize, Online Notary, Notary Live) | Form 1583 notarization. | Mailbox | Verification | Online notarization unavailable; manual upload still possible. |
| **Firebase** | Push notifications and SMS for 2FA. | Mobile, web apps | Notifications, security | Push and SMS 2FA fail. |
| **Twilio** | SMS (**Inferred**: payment-link texts and/or messaging). | ShipDesk, platform | Notifications | SMS delivery fails. |
| **Pusher** | Real-time updates. | All web apps | Notifications | Screens do not update live. |
| **QuickEmailVerification** | Email validity checks. | Platform | Notifications | Emails may go to invalid addresses or be held. |
| **Claude (Anthropic) AI** | Mail summaries, sender detection, carrier recommendation, customs estimation. | Mailbox, Operator, ShipDesk | Mail, shipping | AI features unavailable; core flows continue. |
| **Zoho CRM** | Customer and lead records, revenue sync. | Platform | Sales/CRM | CRM out of date. |
| **Help Scout** | Support tickets, FAQ, webhook. | Mailbox, ShipDesk, Manager | Support | FAQ and ticket links unavailable. |
| **Trustpilot / Shopper Approved** | Reviews. | Platform, Mailbox | Marketing | Review invitations stop. |
| **Tapfiliate** | Affiliate tracking. | Mailbox | Marketing | Referrals not tracked. |
| **Google reCAPTCHA** | Bot protection. | Sign-up and login | Security | Sign-ups or logins may be blocked. |
| **Google, Facebook, Apple sign-in** | Social login. | Mailbox | Access | Social login unavailable. |
| **Filestack and cloud storage** | File uploads and storage of images/PDFs. | All PSM apps | Mail | Uploads and image/PDF access fail. |
| **MongoDB logs** | Logging and archives. | Platform | Operations | Logging only. |

---

## M. Assumptions, Unknowns, and Areas Requiring Investigation

### M.1 Confirmed (selected key facts and their sources)

| Fact | Source |
|---|---|
| All apps use one shared API (`ml_api`). | Frontend services and API routes. |
| ShipDesk Web = `psm-shipper`; ShipDesk domain = retail store, retail account, guest shipment. | `psm-shipper` structure; `RetailStoreService`, `RetailAccountService`, `GuestShipmentService`. |
| Approving a retail store turns it into a PSM store with plans, address services and in-house carriers. | `RetailStoreService::approveRetailStore`. |
| Three ShipDesk payer types (store, guest user, account). | `PayerType`, `BillingService` guest charge methods. |
| Scheduled vs in-time charging and failure consequences. | `/mnt/project-files/payments/scheduled-vs-in-time-payments.md`. |
| Suspension and closure use per-plan grace and suspension periods. | `SubscriptionRenewalClosureAndSuspensionService`. |
| Verification gates open, discard, ship, consolidate and pickup. | `UserService::checkUserVerificationRequirementsForItems` callers. |
| Admin roles and permissions. | `AdminRole`, `AdminRolePermission`, Manager routing guards. |
| Scheduled jobs and times. | `Console/Kernel.php`. |
| Email catalogue. | `/mnt/project-files/emails/`. |

### M.2 Inferred

- The PSM Mailbox mobile app offers the same core mailbox capabilities as the web app.
- Operators of approved ex-ShipDesk stores continue to use ShipDesk Web for counter shipping and use the Operator app for mailboxes.
- PSM retains the software license fee share of ShipDesk store revenue (default 40%); stores receive the rest as payouts.
- Twilio is used for SMS (payment links or other texts).
- An identity verification fee is charged (transaction types exist for identity verification).
- A payment dispute affects more than review invitations (flag exists; full impact not traced).

### M.3 Assumptions

- `/home/ola/psm` (Symfony) is a legacy application that is no longer the main PSM product.
- `release/team-b-8` reflects current production behavior. It is a release branch; production may differ.
- Free and Free Trial plans are used for demos and trials (code calls them "demo account plans").

### M.4 Open questions

| # | Question | Why it matters |
|---|---|---|
| 1 | Does a **ShipDesk mobile app** exist? If so, which features does it cover and how does it differ from Web? | Required for section C.5/F.2; nothing found in code. |
| 2 | Where is the **PSM Mailbox mobile app** code, and does it have full parity with web (requests, verification, billing, settings)? | Affected-area analysis for any API change. |
| 3 | Does ShipDesk have any **subscription or account fee** for online shippers or retail stores, beyond per-shipment charges and the license fee? | Billing documentation. |
| 4 | What are the exact **revenue-share and payout rules** for PSM stores and ShipDesk stores? | Billing and store domain docs. |
| 5 | Is **check deposit** still offered? Constants exist, no current request flow was found. | Mail operations scope. |
| 6 | What is the business difference between **mailroom plan types** (public/private virtual mailroom) and standard plans? | Subscription docs. |
| 7 | What is the full release rule for items received **before** identity verification was completed? | Verification module doc. |
| 8 | Who uses **Application authentication** (system-to-system) and the developer dashboard? | Integration boundaries. |
| 9 | Release status of **Access Users** (feature branch only). | Roles documentation. |
| 10 | Known code issues found in earlier analyses: the scheduled **Form 1583 reminder** command name does not match the registered command (reminder likely not sent automatically); the **finish-registration reminder** can crash; **forward complete** emails miss envelope details; the renewal run skips **Force Card Change** accounts so their warned closure may not happen; queued **account deactivation** can stop partway. Confirm against production logs. | These change real behavior vs intended behavior. Sources: `/mnt/project-files/emails/mailbox-user-email-dev-notes.md`, `/mnt/project-files/deactivation-investigation/why-deactivation-stops-partway.md`. |
| 11 | "Account in Grace Period" email is disabled in code; is the grace-period communication intentionally removed? | Notifications and billing communication. |
| 12 | Production configuration (store settings such as verification enforcement, auto-accept, live rates) is data, not code. Which stores use which settings? | Rules depend on store data. |

---

## Appendix 1. Glossary

| Term | Meaning |
|---|---|
| **Account** | A customer's billing and ownership unit (PSM mailbox customer or ShipDesk online shipper). |
| **Main user** | Account owner; the only user who can close the account. |
| **Sub-user** | Additional login on the account; may be an account admin. |
| **System-defined recipient** | A recipient created automatically by the system: one in each user's own name, plus the business name on Business accounts. |
| **Store subscription** | An account's mailbox at one store; holds the mailbox number, plan and addresses. |
| **Sub mailbox (sub-user)** | An extra login on the account with its own mail, sharing the account's mailbox number. |
| **Recipient (user alias)** | A person or business allowed to receive mail at the address; needs Form 1583 at US stores. |
| **Store (instore)** | A physical location (or virtual store) that offers addresses and handles mail; belongs to a brand. |
| **Brand (brand store)** | White-label parent of stores; PostScan Mail itself is a brand. |
| **Service site** | The operational site of a store where mail is handled. |
| **Mailbox number** | Customer's number at a store, printed on mail for assignment. |
| **Account store subscription** | The account's subscription at one store. |
| **Plan subscription** | The plan (monthly/yearly) attached to a store subscription. |
| **Item** | A mail piece or package recorded in the system. |
| **Mail operation** | A requested action on an item (scan, ship, pickup, discard, shred, etc.). |
| **Consolidation** | Combining several packages into one for shipping. |
| **Automatic / manual store** | Shipping mode: labels bought automatically with live rates vs completed manually by operators. |
| **Scheduled / in-time charge** | Billed at the daily renewal vs charged immediately during the action. |
| **Suspended (Locked)** | Account status after unpaid renewals past the grace period. |
| **Force Card Change ("Payment Issue")** | Account status requiring a new payment card. |
| **Form 1583** | USPS application authorizing delivery through an agent. |
| **Persona** | Identity verification provider. |
| **Retail store** | ShipDesk store (pending until approved by PSM). |
| **Retail account / online shipper** | ShipDesk customer account that ships on its own. |
| **Guest shipment** | A ShipDesk shipment not tied to mail items. |
| **Guest user** | Walk-in sender in ShipDesk. |
| **Remote login** | Admin or operator acting inside a customer's mailbox session. |

---

## Appendix 2. Final Validation

| Question | Answered in |
|---|---|
| What is PostScan Mail? | A |
| What is ShipDesk, and how does it relate to PostScan Mail? | A, C.6, F.3, K.2 |
| Who uses each product? | B |
| What are the main applications? | C |
| What are the main business domains? | D |
| How does the physical mail lifecycle work? | E |
| How does PostScan Mail shipping work? | F.1 |
| How does ShipDesk shipping work? | F.2 |
| How does billing work across both products? | G |
| How do verification and approval processes work? | H |
| What business rules affect multiple applications? | I |
| Which capabilities are shared or independent? | C.9, F.3, G.3 |
| What are the major external dependencies? | L |
| What are the system-wide business goals? | J |
| Are uncertainties clearly identified? | M (plus inline tags) |
| Can a PO/SA understand the ecosystem without the code? | Yes, for system level. Module documents should go deeper per domain in Section D. |
