import { Locator, Page } from '@playwright/test';
import { BaseComponent } from '@core/BaseComponent';

/**
 * Bootstrap (ngx-bootstrap modal-container) confirmation dialog:
 * h5 title, h6 message, a light "Cancel" button and a primary confirm button.
 */
export class ConfirmDialog extends BaseComponent {
  readonly title: Locator;
  readonly message: Locator;
  readonly cancelButton: Locator;
  readonly confirmButton: Locator;

  constructor(page: Page, title?: string | RegExp) {
    const dialog = page.getByRole('dialog');
    super(page, title ? dialog.filter({ has: page.getByRole('heading', { name: title }) }) : dialog);
    this.title = this.root.getByRole('heading', { level: 5 });
    this.message = this.root.getByRole('heading', { level: 6 });
    this.cancelButton = this.root.getByRole('button', { name: 'Cancel' });
    this.confirmButton = this.root.locator('button.btn-primary');
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
    await this.root.waitFor({ state: 'hidden' });
  }

  async confirm(): Promise<void> {
    await this.confirmButton.click();
  }
}
