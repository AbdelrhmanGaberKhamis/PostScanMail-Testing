import { Page } from '@playwright/test';
import { BasePage } from '@core/BasePage';
import { MailboxSidebar } from '@components/mailbox/MailboxSidebar';

/** Mailbox landing page: /mail/inbox. */
export class InboxPage extends BasePage {
  protected readonly app = 'mailbox' as const;
  readonly path = '/mail/inbox';

  readonly sidebar: MailboxSidebar;

  constructor(page: Page) {
    super(page);
    this.sidebar = new MailboxSidebar(page);
  }

  async waitForLoaded() {
    await this.page.waitForURL(/\/mail\/inbox/);
    await this.sidebar.folder('Inbox').waitFor();
  }
}
