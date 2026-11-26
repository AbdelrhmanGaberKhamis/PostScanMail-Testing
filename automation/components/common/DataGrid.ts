import { Locator, Page } from '@playwright/test';
import { BaseComponent } from '@core/BaseComponent';

export type SortDirection = 'asc' | 'desc' | 'none';

/**
 * Operator "div grid" (no <table>): a `.grid-header` row of sortable <a> headers and `.row` data rows.
 * The active sort header has class `active` + a caret icon (fa-caret-up / fa-caret-down).
 * Rows are read by column index (header order), so a page object maps them to named fields.
 * Reloads animate (Angular "shrinkFade"): old and new row blocks coexist for a moment and an
 * app-loader shows — always call waitForStable() after an action that reloads the grid.
 */
export class DataGrid extends BaseComponent {
  readonly header: Locator;
  readonly rows: Locator;
  readonly selectAll: Locator;

  /** @param root container holding the desktop grid (header + rows) */
  constructor(page: Page, root: Locator) {
    super(page, root);
    this.header = root.locator('.grid-header');
    this.rows = root.locator('.position-relative > .d-desktop-block > .row');
    this.selectAll = this.header.getByRole('checkbox');
  }

  /**
   * Grid settled: loader gone, exactly one row block (no fade-out leftovers), no animation running.
   * Empty result sets are fine (zero blocks with rows).
   */
  async waitForStable(timeout = 30_000): Promise<void> {
    await this.root.evaluate(async (root, timeout) => {
      const settled = () => {
        const loader = root.querySelector('app-loader') as HTMLElement | null;
        // idle loader keeps only an Angular comment (<!---->); while loading it renders elements
        const loading = !!loader && loader.children.length > 0;
        const blocks = root.querySelectorAll('.position-relative > .d-desktop-block');
        const animating = root.querySelector('.ng-animating');
        return !loading && blocks.length <= 1 && !animating;
      };
      const start = Date.now();
      let stableSince = 0;
      while (Date.now() - start < timeout) {
        if (settled()) {
          stableSince ||= Date.now();
          if (Date.now() - stableSince >= 300) return;
        } else stableSince = 0;
        await new Promise((r) => setTimeout(r, 50));
      }
      throw new Error(`grid did not settle within ${timeout / 1000} s`);
    }, timeout);
  }

  /** Header cell by visible text. */
  headerCell(name: string): Locator {
    return this.header.locator(':scope > div').filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) });
  }

  /** Clickable sort link of a header. */
  sortLink(name: string): Locator {
    return this.headerCell(name).locator('a');
  }

  async headerNames(): Promise<string[]> {
    const texts = await this.header.locator(':scope > div').allInnerTexts();
    return texts.map((t) => t.trim()).filter(Boolean);
  }

  async sortBy(name: string): Promise<void> {
    await this.sortLink(name).click();
  }

  async sortDirection(name: string): Promise<SortDirection> {
    const link = this.sortLink(name);
    if (!(await link.evaluate((a) => a.classList.contains('active')))) return 'none';
    if (await link.locator('.fa-caret-up').count()) return 'asc';
    if (await link.locator('.fa-caret-down').count()) return 'desc';
    return 'none';
  }

  row(index: number): Locator {
    return this.rows.nth(index);
  }

  /** Row that contains a text (e.g. mailbox number). */
  rowWith(text: string | RegExp): Locator {
    return this.rows.filter({ hasText: text });
  }

  /** Cell texts of a row, in header order (checkbox column included as ''). */
  async cellTexts(row: Locator): Promise<string[]> {
    return (await row.locator(':scope > div').allInnerTexts()).map((t) => t.trim());
  }

  /** Values of one column for every visible row. */
  async columnValues(columnIndex: number): Promise<string[]> {
    const all = await this.rows.evaluateAll((rs, i) => rs.map((r) => ((r.children[i] as HTMLElement)?.innerText ?? '').trim()), columnIndex);
    return all;
  }
}
