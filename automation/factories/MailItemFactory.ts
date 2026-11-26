import path from 'path';
import { OperatorApi } from '@api/OperatorApi';
import { describe, rows } from '@core/ApiClient';
import { ITEM_TYPE } from '@data/constants';

export const SAMPLE_ENVELOPE = path.resolve(__dirname, '..', 'test-data', 'files', 'envelope-sample.png');

export interface CreatedItem {
  operationId: number;
  itemId: number;
  barcode: string;
}

export interface Recipient {
  userId: number;
  aliasId: number;
  fullName: string;
}

/**
 * Creates mail through the Operator API exactly like the mailroom does:
 * Upload New Mail (pending, status 57) → lock → complete-assign to a recipient.
 * Each call creates NEW items, so tests never share or depend on each other's mail.
 */
export class MailItemFactory {
  constructor(private readonly api: OperatorApi) {}

  /** Upload `count` envelopes at a store → pending items. */
  async upload(siteId: number, count = 1, itemType: number = ITEM_TYPE.ENVELOPE): Promise<CreatedItem[]> {
    const res = await this.api.uploadItems(siteId, Array(count).fill(SAMPLE_ENVELOPE), itemType);
    if (res.status !== 200) throw new Error(`upload failed: ${describe(res)}`);
    return (res.body.data as any[]).map((op) => ({ operationId: op.id, itemId: op.item.id, barcode: op.item.barcode }));
  }

  /** Recipient of a mailbox (or name) at a store, via the Assign Mail search. Exactly one match required. */
  async findRecipient(siteId: number, mailboxOrName: string, fullName?: string): Promise<Recipient> {
    const res = await this.api.searchAliases(siteId, mailboxOrName);
    let list = rows(res);
    if (fullName) list = list.filter((a) => a.full_name === fullName);
    if (list.length !== 1) {
      throw new Error(`expected 1 recipient for "${mailboxOrName}" at site ${siteId}, got ${list.length}: ` +
        list.map((a) => `${a.id}/${a.user_id}/${a.full_name}`).join('; '));
    }
    return { userId: list[0].user_id, aliasId: list[0].id, fullName: list[0].full_name };
  }

  /** Lock + complete-assign pending operations to a recipient. */
  async assign(operationIds: number[], to: Recipient): Promise<void> {
    const lock = await this.api.lockOperations(operationIds);
    if (lock.status !== 200) throw new Error(`lock failed: ${describe(lock)}`);
    const res = await this.api.completeAssign(operationIds, to.userId, to.aliasId);
    if (res.status !== 200) throw new Error(`complete-assign failed: ${describe(res)}`);
  }

  /** Upload + assign in one go: new items in the recipient's mailbox at that store. */
  async createAssigned(siteId: number, to: Recipient, count = 1): Promise<CreatedItem[]> {
    const items = await this.upload(siteId, count);
    await this.assign(items.map((i) => i.operationId), to);
    return items;
  }
}
