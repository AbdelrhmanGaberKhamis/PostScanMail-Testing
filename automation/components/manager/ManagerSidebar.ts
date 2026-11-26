import { Locator, Page } from '@playwright/test';
import { BaseComponent } from '@core/BaseComponent';

/** Manager left menu: groups (Stores, Customers, ShipDesk, …) and their entries (Store List, …). */
export class ManagerSidebar extends BaseComponent {
  constructor(page: Page) {
    super(page, page.locator('body'));
  }

  item(name: string): Locator {
    return this.root.getByRole('link', { name, exact: true }).filter({ visible: true }).first();
  }

  async open(name: string): Promise<void> {
    await this.item(name).click();
  }
}
