import { ApiClient } from '@core/ApiClient';

/** Manager (admin) API (token from POST /admins/actions/auth). One method per endpoint. */
export class ManagerApi extends ApiClient {
  protected clientName = 'manager' as const;

  me() { return this.get('/admins/actions/me'); }

  /** USPS Form 1583 → Accepted for one user-alias store subscription (unblocks customer requests, code 123). */
  accept1583(userAliasStoreSubscriptionId: number) {
    return this.put(`/user-alias-store-subscriptions/${userAliasStoreSubscriptionId}`, { consent_form_status: '2' });
  }

  closeSubscriptions(accountId: number, subscriptionIds: number[], reason = 'QA automation') {
    return this.post(`/accounts/${accountId}/account-store-subscriptions/actions/close`, {
      account_store_subscription_ids: subscriptionIds, close_account_store_subscription_reason: reason,
    });
  }
}
