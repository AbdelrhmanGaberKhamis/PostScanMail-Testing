import { Locator, Page } from '@playwright/test';
import { AppName, env } from '@config/env';

/**
 * Base for every page object.
 * Rules: locators are readonly fields; methods are user actions; NO assertions here
 * (specs assert, so a failure points to the test-case step).
 */
export abstract class BasePage {
  /** portal this page belongs to */
  protected abstract readonly app: AppName;
  /** path relative to the portal origin */
  abstract readonly path: string;

  constructor(readonly page: Page) {}

  get url(): string {
    return env.urls[this.app] + this.path;
  }

  async goto(): Promise<this> {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
    await this.waitForLoaded();
    return this;
  }

  /** Each page waits for its own "ready" element. */
  abstract waitForLoaded(): Promise<void>;

  /** Visible element lookup helper used by subclasses. */
  protected visible(locator: Locator): Locator {
    return locator.filter({ visible: true });
  }
}
