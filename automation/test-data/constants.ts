/**
 * PSM domain constants (verified on beta — see memory/KB). Use these instead of magic numbers.
 */

/** Stores: instore id (store) ↔ main service site id (what Operator API paths use). */
export const STORES = {
  ANAHEIM: { name: 'Anaheim', instoreId: 6, siteId: 101, operatorHandle: 'operator_admin' },
  ALBUQUERQUE: { name: 'Albuquerque', instoreId: 920, siteId: 1022 },
  ATLANTA: { name: 'Atlanta', instoreId: 1146, siteId: 1248 },
  DEMO: { name: 'DEMO (request-mode close)', instoreId: 8, siteId: 111 },
} as const;

export const ACCOUNT_STATUS = { INVITED: -1, CLOSED: 0, ACTIVE: 1, SUSPENDED: 2, PAYMENT_ISSUE: 3 } as const;

export const SUBSCRIPTION_STATUS = {
  CLOSED: 0, ACTIVE: 1, SUSPENDED: 2, TRANSFERRED: 4, DEACTIVATED: 5, UNSUBSCRIBED: 6,
} as const;

/** Mail operations (operation_id). */
export const OPERATION = { SHIP: 5, SCAN: 8, SHRED: 9, RECYCLE_DISCARD: 10, UPLOAD: 14, ASSIGN: 27 } as const;

/** Operation / item last_status_id values seen in tests. */
export const OPERATION_STATUS = { DISCARD_PENDING: 9, SHRED_PENDING: 13, PENDING_ASSIGN: 57 } as const;

/** Upload New Mail → item_type. */
export const ITEM_TYPE = {
  ENVELOPE: 1, LARGE_ENVELOPE: 2, GOVERNMENT_MAIL: 3, SERVICE_OF_PROCESS: 4, PACKAGE: 5, POSTCARD: 6, MAGAZINE: 7,
} as const;

/** Closed Accounts report sort_by ids (GET /service-sites/{site}/account-store-subscriptions). */
export const CLOSED_ACCOUNTS_SORT = { CLOSING_DATE: 125, NEW_ITEMS_AFTER_CLOSING: 183 } as const;

export const MESSAGES = {
  DISCARD_SUCCESS: 'Items related to account are Discarded Successfully',
  DISCARD_DIALOG_TITLE: 'Discard Account Mail Items',
  RECYCLE_NOT_ALLOWED: 'Recycle not allowed',
} as const;
