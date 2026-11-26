import { Locator, Page } from '@playwright/test';
import { BaseComponent } from '@core/BaseComponent';

/** ngx-pagination bar: "1 - 20 of 81 · Prev · 1 2 3 … · Next" (+ first/last arrows). */
export class Pagination extends BaseComponent {
  readonly summary: Locator;
  readonly prev: Locator;
  readonly next: Locator;
  readonly first: Locator;
  readonly last: Locator;
  readonly current: Locator;

  constructor(page: Page, root: Locator = page.locator('nav.pagination-component')) {
    super(page, root);
    this.summary = root.locator(':scope > div').first();
    this.prev = root.locator('li.pagination-previous');
    this.next = root.locator('li.pagination-next');
    this.first = root.locator('a.go-first-arrows');
    this.last = root.locator('a.go-end-arrows');
    this.current = root.locator('li.current');
  }

  /** Parses "1 - 20 of 81" → { from, to, total }. */
  async range(): Promise<{ from: number; to: number; total: number }> {
    const m = (await this.root.innerText()).match(/(\d+)\s*-\s*(\d+)\s*of\s*(\d+)/);
    if (!m) throw new Error('pagination summary not found');
    return { from: +m[1], to: +m[2], total: +m[3] };
  }

  async currentPage(): Promise<number> {
    return Number((await this.current.innerText()).replace(/\D/g, ''));
  }

  async isNextEnabled(): Promise<boolean> {
    return !(await this.next.evaluate((li) => li.classList.contains('disabled')));
  }

  async goTo(pageNumber: number): Promise<void> {
    await this.root.locator('li').filter({ hasText: new RegExp(`(^|\\s)${pageNumber}$`) }).first().click();
  }

  async goNext(): Promise<void> {
    await this.next.click();
  }

  async goLast(): Promise<void> {
    await this.last.click();
  }
}
