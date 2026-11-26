import fs from 'fs';
import path from 'path';
import { ApiClient } from '@core/ApiClient';
import { ITEM_TYPE } from '@data/constants';

export interface ClosedAccountsQuery {
  page?: number;
  sortBy?: number;
  sortOrder?: 'asc' | 'desc';
  /** mailbox number or name */
  search?: string;
}

export interface ClosedAccountRow {
  id: number;
  account_id: number;
  instore_id: number;
  mailbox_number: string;
  subscription_status: number;
  deactivated_at: string | null;
  items_count: number;
  new_items_after_closing_count: number;
  account: { id: number; account_status: number; closed_at: string | null; business_name: string | null };
}

/** Operator portal API (token from POST /operators/actions/auth). One method per endpoint. */
export class OperatorApi extends ApiClient {
  protected clientName = 'operator' as const;

  me() { return this.get('/operators/actions/me'); }

  // ── Closed Accounts report (PSM-12437 / PSM-12707) ─────────────────────────
  closedAccounts(siteId: number, q: ClosedAccountsQuery = {}) {
    return this.get<{ data: { data: ClosedAccountRow[]; total: number; last_page: number } }>(
      `/service-sites/${siteId}/account-store-subscriptions`,
      { page: q.page ?? 1, sort_by: q.sortBy, sort_order: q.sortOrder, filter_full_name_or_mailbox_number: q.search },
    );
  }

  /** Report "Discard" / "Discard Selected". */
  recycleAccountItems(accountIds: number[]) {
    return this.post('/operations/actions/recycle-account-items', { account_ids: accountIds });
  }

  // ── Mail intake ─────────────────────────────────────────────────────────────
  /** Upload New Mail: one pending (status 57) operation per image. */
  uploadItems(siteId: number, images: string[], itemType: number = ITEM_TYPE.ENVELOPE) {
    const form = new FormData();
    form.append('item_type', String(itemType));
    for (const file of images) {
      form.append('cover_images[]', new Blob([fs.readFileSync(file)], { type: 'image/png' }), path.basename(file));
    }
    return this.send('POST', `/service-sites/${siteId}/items/actions/upload`, { multipart: form });
  }

  pendingOperations(siteId: number, perPage = 50) {
    return this.get(`/service-sites/${siteId}/operations`, { status_ids: [57], per_page: perPage, page: 1 });
  }

  /** Recipient search used by Assign Mail (per_page max 20). */
  searchAliases(siteId: number, search: string) {
    return this.get(`/service-sites/${siteId}/users-aliases`, { per_page: 20, search });
  }

  searchAccounts(siteId: number, search: string) {
    return this.get(`/service-sites/${siteId}/accounts`, { page: 1, filter_full_name_or_mailbox_number: search });
  }

  lockOperations(ids: number[]) {
    return this.post('/operations/actions/lock', { ids, paginate: false });
  }

  /** Needs a prior lock (else 403 code 91). carrier_ids: one per op (barcodes only on barcode sites). */
  completeAssign(ids: number[], userId: number, userAliasId: number, carrierIds: number[] = ids.map(() => 1)) {
    return this.post('/operations/actions/complete-assign', { ids, user_id: userId, user_alias_id: userAliasId, carrier_ids: carrierIds });
  }

  // ── Items ───────────────────────────────────────────────────────────────────
  itemByBarcode(barcode: string | number) { return this.get('/items/actions/barcode', { barcode }); }
  itemHistory(itemId: number) { return this.get(`/items/${itemId}/actions/history`, { page: 1 }); }

  // ── Accounts ────────────────────────────────────────────────────────────────
  closeSubscriptions(accountId: number, subscriptionIds: number[], reason = 'QA automation') {
    return this.post(`/accounts/${accountId}/account-store-subscriptions/actions/close`, {
      account_store_subscription_ids: subscriptionIds, close_account_store_subscription_reason: reason,
    });
  }
}
