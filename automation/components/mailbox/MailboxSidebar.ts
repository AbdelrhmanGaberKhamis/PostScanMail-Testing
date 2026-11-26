import { Locator, Page } from '@playwright/test';
import { BaseComponent } from '@core/BaseComponent';

export type MailboxFolder =
  | 'Inbox' | 'Scan Archive' | 'Pending Consolidations' | 'Ready to Ship' | 'Shipped Items' | 'Picked Up'
  | 'All Mail Items' | 'Unread' | 'Favorites' | 'Scan Complete' | 'Near Storage Limit' | 'Accruing Storage'
  | 'Pickup Pending' | 'Transferred' | 'Trash';

/** Mailbox left menu (folders, some with counters like "Inbox 68") + SETTINGS entry. */
export class MailboxSidebar extends BaseComponent {
  readonly settingsButton: Locator;

  constructor(page: Page) {
    super(page, page.locator('body'));
    this.settingsButton = this.root.getByRole('button', { name: 'SETTINGS' });
  }

  folder(name: MailboxFolder): Locator {
    return this.root.getByRole('link', { name: new RegExp(`^${name}(\\s+\\d+)?$`) }).first();
  }

  async openFolder(name: MailboxFolder): Promise<void> {
    await this.folder(name).click();
  }

  async openSettings(): Promise<void> {
    await this.settingsButton.click();
  }
}
