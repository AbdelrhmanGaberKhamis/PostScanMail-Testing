import { Page } from '@playwright/test';
import { BasePage } from '@core/BasePage';
import { ManagerSidebar } from '@components/manager/ManagerSidebar';

/** Manager landing page: Stores → Store List. */
export class StoresListPage extends BasePage {
  protected readonly app = 'manager' as const;
  readonly path = '/dashboard/stores-list';

  readonly sidebar: ManagerSidebar;

  constructor(page: Page) {
    super(page);
    this.sidebar = new ManagerSidebar(page);
  }

  async waitForLoaded() {
    await this.page.waitForURL(/\/dashboard\/stores-list/);
    await this.sidebar.item('Store List').waitFor();
  }
}
