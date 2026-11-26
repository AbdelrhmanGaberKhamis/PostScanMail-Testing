import { Locator, Page } from '@playwright/test';

/** A reusable piece of UI (nav, table, modal…) scoped to a root locator. */
export abstract class BaseComponent {
  constructor(
    protected readonly page: Page,
    readonly root: Locator,
  ) {}
}
