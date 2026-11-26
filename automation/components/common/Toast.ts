import { Locator, Page } from '@playwright/test';
import { BaseComponent } from '@core/BaseComponent';

/**
 * Success / error notification after an action. The library is not confirmed yet on the Operator app,
 * so this matches the common containers and falls back to role=alert/status.
 * Pin it to the exact container when the first story (PSM-12707 Discard) shows it.
 */
export class Toast extends BaseComponent {
  constructor(page: Page) {
    super(
      page,
      page.locator('#toast-container .toast, .toast-container .toast, simple-snack-bar, .swal2-popup, [role="alert"], [role="status"]')
        .filter({ visible: true }),
    );
  }

  /** The notification that contains a text. */
  withText(text: string | RegExp): Locator {
    return this.root.filter({ hasText: text }).or(this.page.getByText(text)).first();
  }
}
