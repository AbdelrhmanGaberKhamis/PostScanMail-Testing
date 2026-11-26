import { ApiClient } from '@core/ApiClient';

/** Mailbox (customer) API (token from POST /users/actions/auth). One method per endpoint. */
export class UserApi extends ApiClient {
  protected clientName = 'web-app' as const;

  me() { return this.get('/users/actions/me'); }

  subscriptions(accountId: number) {
    return this.get(`/accounts/${accountId}/account-store-subscriptions`, { with_address: 1, with_store: 1, per_page: 20, page: 1 });
  }

  items(page = 1) { return this.get('/items', { page, is_trashed: 0 }); }

  // Mail requests — ids = item ids
  scan(ids: number[]) { return this.post('/items/actions/open', { ids }); }
  shred(ids: number[]) { return this.post('/items/actions/shred', { ids, ddc: 0 }); }
  recycle(ids: number[]) { return this.post('/items/actions/recycle', { ids, ddc: 0 }); }
}
