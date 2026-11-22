---
name: no-team-accounts
description: Never execute tests on operator/customer accounts that belong to named team members (e.g. Rafik.mclad@); use QA-created or generic accounts the user names
metadata:
  node_type: memory
  type: feedback
  originSessionId: 50c8f73a-e610-41a0-baa4-0c3d408ac95b
  modified: 2026-11-18T20:56:23.376Z
---

Don't run tests on Rafik.mclad@ or any account carrying the name of someone on the Jira team: those are colleagues' accounts (user, 2026-11-12, PSM-12534).

**Why:** they belong to teammates, so changing or locking them disrupts other people's work.

Also (secondary PC, 2026-11-18): never use accounts named after **mona** or **nada**, or with **"team"** in the business/user name; use only `@softxpertdev.com` test accounts. If no suitable account exists for a status (e.g. Invited), **create one in Manager** (Customers → Add Customer) with **no credit card / billing info**, set its password from the Manager profile (Password → Edit), check the email isn't taken, and record it in environments/<env>.json.

**How to apply:** pick QA-created accounts (qa.psm<story>.*@softxpertdev.com), generic ones (e.g. operator_1942@), or ones the user names. Ask with choices when unsure. The permission classifier also blocks logins to accounts the user hasn't named, so get the user's pick first. Related: [[postscanmail-beta-env-facts]], [[stop-and-ask]].
