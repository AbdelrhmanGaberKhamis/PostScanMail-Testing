import { test, expect } from '@fixtures/test';
import { MESSAGES } from '@data/constants';
import { REPORT_TIMEOUT } from '@pages/operator/ClosedAccountsReportPage';

/**
 * Read-only checks of the shared components on the Closed Accounts report
 * (grid, sort, search, pagination, confirm dialog). Nothing is discarded here.
 */
test.describe('Closed Accounts report — components', { tag: ['@smoke', '@operator', '@components'] }, () => {
  // up to 3 slow report reloads per test
  test.describe.configure({ timeout: 3 * REPORT_TIMEOUT });
  test.beforeEach(async ({ operatorRequests, closedAccountsReport }) => {
    await operatorRequests.goto();
    await closedAccountsReport.openFromMenu();
  });

  test('SMOKE-OP-04 [Operator][UI] check that operator should open the Closed Accounts report from Reports with its columns', {
    tag: ['@ui', '@positive'],
  }, async ({ closedAccountsReport: report }) => {
    await expect(report.page).toHaveURL(/\/reports\/closed-accounts/);
    await expect(report.searchInput).toHaveAttribute('placeholder', /Mailbox or Name/);
    await expect(report.discardSelectedButton).toHaveText('Discard Selected (0)');
    await expect(report.discardSelectedButton).toBeDisabled();
    expect(await report.grid.headerNames()).toEqual([
      'Mailbox', 'Area ID', 'Customer', 'Business Name', 'Closing Date', 'Total mail items', 'New Items After Closing',
    ]);
    await expect(report.grid.rows.first()).toBeVisible();
    expect(await report.grid.sortDirection('Closing Date')).not.toBe('none');
  });

  test('SMOKE-OP-05 [Operator][Functional] check that operator should sort by New Items After Closing in both directions', {
    tag: ['@functional', '@positive'],
  }, async ({ closedAccountsReport: report }) => {
    await report.sortBy('New Items After Closing');
    const first = await report.newItemsColumn();
    const dir1 = await report.grid.sortDirection('New Items After Closing');
    await report.sortBy('New Items After Closing');
    const second = await report.newItemsColumn();
    const asc = (a: number[]) => a.every((v, i) => i === 0 || a[i - 1] <= v);
    const desc = (a: number[]) => a.every((v, i) => i === 0 || a[i - 1] >= v);
    // one click = one direction, the second click = the other one
    expect(asc(first) && desc(second) || desc(first) && asc(second), `first=${first} second=${second} (caret after 1st click: ${dir1})`).toBe(true);
  });

  test('SMOKE-OP-06 [Operator][Functional] check that operator should filter rows by mailbox number', {
    tag: ['@functional', '@positive'],
  }, async ({ closedAccountsReport: report }) => {
    const firstRow = await report.readRow(report.grid.row(0));
    await report.search(firstRow.mailbox);
    const rows = report.grid.rows;
    await expect(rows.first()).toBeVisible();
    for (const mailbox of await rows.evaluateAll((rs) => rs.map((r) => (r.children[1] as HTMLElement).innerText.trim()))) {
      expect(mailbox).toBe(firstRow.mailbox);
    }
  });

  test('SMOKE-OP-07 [Operator][Functional] check that operator should cancel the Discard confirmation without any request', {
    tag: ['@functional', '@negative'],
  }, async ({ closedAccountsReport: report }) => {
    const recycleCalls: string[] = [];
    report.page.on('request', (r) => { if (r.url().includes('recycle-account-items')) recycleCalls.push(r.url()); });
    const dialog = await report.openDiscard(report.grid.row(0));
    await expect(dialog.title).toHaveText(MESSAGES.DISCARD_DIALOG_TITLE);
    await expect(dialog.message).toContainText('This action cannot be undone.');
    await expect(dialog.confirmButton).toHaveText('Discard all');
    await dialog.cancel();
    await expect(dialog.root).toBeHidden();
    expect(recycleCalls).toEqual([]);
  });

  test('SMOKE-OP-08 [Operator][Functional] check that operator should move to the next page and see the range change', {
    tag: ['@functional', '@positive'],
  }, async ({ closedAccountsReport: report }) => {
    const before = await report.pagination.range();
    test.skip(before.total <= before.to, 'only one page of rows');
    await report.nextPage();
    await expect.poll(() => report.pagination.currentPage()).toBe(2);
    const after = await report.pagination.range();
    expect(after.from).toBe(before.to + 1);
    expect(after.total).toBe(before.total);
  });
});
