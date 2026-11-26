import { Locator, Page } from '@playwright/test';
import { BasePage } from '@core/BasePage';
import { OperatorNav } from '@components/operator/OperatorNav';

/** Operator landing page: Mail → Requests. */
export class OperatorRequestsPage extends BasePage {
  protected readonly app = 'operator' as const;
  readonly path = '/mail/requests/all';

  readonly nav: OperatorNav;
  readonly heading: Locator;
  readonly byOperationTab: Locator;
  readonly byCustomerTab: Locator;

  constructor(page: Page) {
    super(page);
    this.nav = new OperatorNav(page);
    this.heading = page.getByRole('heading', { name: 'Requests', level: 1 });
    this.byOperationTab = page.getByRole('link', { name: 'By Operation' });
    this.byCustomerTab = page.getByRole('link', { name: 'By Customer' });
  }

  async waitForLoaded() {
    await this.heading.waitFor();
  }
}
