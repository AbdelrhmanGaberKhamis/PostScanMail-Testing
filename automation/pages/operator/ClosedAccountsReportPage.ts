import { Locator, Page } from '@playwright/test';
import { BasePage } from '@core/BasePage';
import { OperatorNav } from '@components/operator/OperatorNav';
import { ReportsMenu } from '@components/operator/ReportsMenu';
import { DataGrid } from '@components/common/DataGrid';
import { Pagination } from '@components/common/Pagination';
import { ConfirmDialog } from '@components/common/ConfirmDialog';
import { Toast } from '@components/common/Toast';
import { MESSAGES } from '@data/constants';

/** Column order of the desktop grid (index 0 = row checkbox). */
export const CLOSED_ACCOUNTS_COLUMNS = {
  mailbox: 1, areaId: 2, customer: 3, businessName: 4, closingDate: 5, totalItems: 6, newItemsAfterClosing: 7,
} as const;

export interface ClosedAccountRowData {
  mailbox: string;
  areaId: string;
  customer: string;
  businessName: string;
  closingDate: string;
  totalItems: number;
  newItemsAfterClosing: number;
}

/** The report query is slow on beta (unfiltered sorts took > 30 s in PSM-12707 runs). */
export const REPORT_TIMEOUT = 120_000;

/** Operator → Reports → Closed Accounts (/reports/closed-accounts). */
export class ClosedAccountsReportPage extends BasePage {
  protected readonly app = 'operator' as const;
  readonly path = '/reports/closed-accounts';

  readonly nav: OperatorNav;
  readonly menu: ReportsMenu;
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly discardSelectedButton: Locator;
  readonly grid: DataGrid;
  readonly pagination: Pagination;
  readonly discardDialog: ConfirmDialog;
  readonly toast: Toast;

  constructor(page: Page) {
    super(page);
    this.nav = new OperatorNav(page);
    this.menu = new ReportsMenu(page);
    this.heading = page.getByRole('heading', { name: 'Closed Accounts', level: 1 });
    this.searchInput = page.getByRole('textbox', { name: 'Search' });
    this.discardSelectedButton = page.getByRole('button', { name: /^Discard Selected \(\d+\)$/ });
    this.grid = new DataGrid(page, page.locator('app-closed-accounts'));
    this.pagination = new Pagination(page);
    this.discardDialog = new ConfirmDialog(page, MESSAGES.DISCARD_DIALOG_TITLE);
    this.toast = new Toast(page);
  }

  async waitForLoaded() {
    await this.heading.waitFor();
    await this.grid.header.waitFor();
    await this.page.waitForResponse((r) => r.url().includes('/account-store-subscriptions'), { timeout: REPORT_TIMEOUT }).catch(() => {});
    await this.grid.waitForStable(REPORT_TIMEOUT);
  }

  /** Navigate like a user: Reports (top) → Closed Accounts (left). */
  async openFromMenu(): Promise<this> {
    await this.nav.openSection('Reports');
    await this.menu.open('Closed Accounts');
    await this.waitForLoaded();
    return this;
  }

  /** Type in "Mailbox or Name" and wait for the grid request to finish. */
  async search(text: string): Promise<void> {
    const reload = this.page.waitForResponse((r) => r.url().includes('/account-store-subscriptions') && r.url().includes('filter_full_name_or_mailbox_number'), { timeout: REPORT_TIMEOUT });
    await this.searchInput.fill(text);
    await reload;
    await this.grid.waitForStable(REPORT_TIMEOUT);
  }

  /** Click a header and wait for the re-sorted page. */
  async sortBy(column: 'Mailbox' | 'Customer' | 'Business Name' | 'Closing Date' | 'Total mail items' | 'New Items After Closing'): Promise<void> {
    const reload = this.page.waitForResponse((r) => r.url().includes('/account-store-subscriptions') && r.url().includes('sort_by'), { timeout: REPORT_TIMEOUT });
    await this.grid.sortBy(column);
    await reload;
    await this.grid.waitForStable(REPORT_TIMEOUT);
  }

  async nextPage(): Promise<void> {
    const reload = this.page.waitForResponse((r) => r.url().includes('/account-store-subscriptions') && /[?&]page=\d/.test(r.url()), { timeout: REPORT_TIMEOUT });
    await this.pagination.goNext();
    await reload;
    await this.grid.waitForStable(REPORT_TIMEOUT);
  }

  rowByMailbox(mailbox: string): Locator {
    return this.grid.rows.filter({ has: this.page.getByRole('link', { name: mailbox, exact: true }) });
  }

  async readRow(row: Locator): Promise<ClosedAccountRowData> {
    const c = await this.grid.cellTexts(row);
    const C = CLOSED_ACCOUNTS_COLUMNS;
    return {
      mailbox: c[C.mailbox], areaId: c[C.areaId], customer: c[C.customer], businessName: c[C.businessName],
      closingDate: c[C.closingDate], totalItems: Number(c[C.totalItems]), newItemsAfterClosing: Number(c[C.newItemsAfterClosing]),
    };
  }

  /** "New Items After Closing" of every row on the current page. */
  async newItemsColumn(): Promise<number[]> {
    return (await this.grid.columnValues(CLOSED_ACCOUNTS_COLUMNS.newItemsAfterClosing)).map(Number);
  }

  discardButton(row: Locator): Locator {
    return row.getByRole('button', { name: 'Discard', exact: true });
  }

  rowCheckbox(row: Locator): Locator {
    return row.getByRole('checkbox');
  }

  /** Opens the confirmation dialog of a row (does not confirm). */
  async openDiscard(row: Locator): Promise<ConfirmDialog> {
    await this.discardButton(row).click();
    await this.discardDialog.root.waitFor();
    return this.discardDialog;
  }
}
