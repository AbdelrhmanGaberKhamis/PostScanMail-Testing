import { Page, Locator, expect } from '@playwright/test';

/** Shared behaviour for all page objects. */
export abstract class BasePage {
  constructor(protected readonly page: Page, protected readonly path: string) {}

  async goto() {
    await this.page.goto(this.path);
  }

  /** Toast / snackbar message — adapt the locator to the app's component. */
  get toast(): Locator {
    return this.page.getByRole('alert');
  }

  async expectToast(text: string | RegExp) {
    await expect(this.toast).toContainText(text);
  }
}
