import { Locator, Page } from '@playwright/test';
import { BaseComponent } from '@core/BaseComponent';

export type OperatorReport = 'Operations' | 'Statements' | 'Quarterly Report' | 'Closed Accounts';

/** Left menu of Reports (desktop). */
export class ReportsMenu extends BaseComponent {
  constructor(page: Page) {
    super(page, page.locator('body'));
  }

  item(name: OperatorReport): Locator {
    return this.root.getByRole('link', { name, exact: true }).filter({ visible: true }).first();
  }

  async open(name: OperatorReport): Promise<void> {
    await this.item(name).click();
  }
}
