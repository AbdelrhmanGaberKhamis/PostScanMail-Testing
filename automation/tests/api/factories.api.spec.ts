import { test, expect } from '@fixtures/test';
import { describe, rows } from '@core/ApiClient';
import { CLOSED_ACCOUNTS_SORT, STORES } from '@data/constants';

test.describe('API layer + data factories', { tag: ['@smoke', '@api'] }, () => {
  test('SMOKE-API-06 [Operator][API] check that the system should sort the Closed Accounts report by New Items After Closing (sort_by=183)', async ({ operatorApi }) => {
    for (const order of ['asc', 'desc'] as const) {
      const res = await operatorApi.closedAccounts(STORES.ANAHEIM.siteId, { sortBy: CLOSED_ACCOUNTS_SORT.NEW_ITEMS_AFTER_CLOSING, sortOrder: order });
      expect(res.status, describe(res)).toBe(200);
      const counts = rows(res).map((r) => r.new_items_after_closing_count);
      expect(counts.length).toBeGreaterThan(0);
      const sorted = [...counts].sort((a, b) => (order === 'asc' ? a - b : b - a));
      expect(counts, `${order}: ${counts}`).toEqual(sorted);
    }
  });

  test('SMOKE-API-07 [Operator][API] check that the mail item factory should upload and assign a new item the customer can see', {
    tag: ['@factory'],
  }, async ({ mailItems, userApi }) => {
    // mailbox_user (abdelrhman@) holds Active mailbox 32924 at Anaheim (store 101)
    const recipient = await test.step('Find the recipient of mailbox 32924', () => mailItems.findRecipient(STORES.ANAHEIM.siteId, '32924', 'Abdelrhman'));
    const [item] = await test.step('Upload + assign one envelope', () => mailItems.createAssigned(STORES.ANAHEIM.siteId, recipient, 1));
    await test.step('The customer sees the new item in the Inbox API', async () => {
      await expect.poll(async () => rows(await userApi.items()).map((i) => String(i.barcode)), { timeout: 30_000 })
        .toContain(String(item.barcode));
    });
  });
});
