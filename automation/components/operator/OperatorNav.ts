import { Locator, Page } from '@playwright/test';
import { BaseComponent } from '@core/BaseComponent';

export type OperatorSection = 'Mail' | 'Customers' | 'Reports' | 'Settings';
export type OperatorMailTab = 'Requests' | 'Upload New Mail' | 'Assign Mail' | 'Returned' | 'Mail Management' | 'Quality Control';

/** Operator top banner: main sections, Mail sub-tabs (with counters) and the signed-in operator menu. */
export class OperatorNav extends BaseComponent {
  readonly userMenu: Locator;

  constructor(page: Page) {
    super(page, page.getByRole('banner'));
    // the operator menu is the first button in the banner, named after the operator
    this.userMenu = this.root.getByRole('button').first();
  }

  section(name: OperatorSection): Locator {
    return this.root.getByRole('link', { name, exact: true });
  }

  /** Mail sub-tabs sit under the banner and carry counters ("Requests 4599"), so allow an optional number. */
  mailTab(name: OperatorMailTab): Locator {
    return this.page.getByRole('link', { name: new RegExp(`^${name}(\\s+\\d+)?$`) });
  }

  async openSection(name: OperatorSection): Promise<void> {
    await this.section(name).click();
  }

  async openMailTab(name: OperatorMailTab): Promise<void> {
    await this.mailTab(name).click();
  }
}
