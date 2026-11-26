# PostScanMail automation (Playwright + TypeScript, Page Object Model)

## Run
```bash
cd automation
npm install && npx playwright install chromium   # first time on a PC
npm test                     # everything (sign-in runs first automatically)
npm run test:smoke           # @smoke only
npx playwright test --grep @PSM-12707            # one story
ENV=stage npm test           # beta (default) | stage | prestage
npm run report               # open the HTML report
```
Reports: `reports/html` (people), `reports/junit.xml` (Zephyr results / CI), `reports/results.json`.

## Layers
| Folder | What lives there | Rule |
|---|---|---|
| `config/` | `env.ts` (reads `../environments/<env>.json` + `../.env`), `roles.ts` | One place for URLs, accounts, roles |
| `core/` | `BasePage`, `BaseComponent`, `ApiClient`, popup handlers | No app knowledge |
| `api/` | `AuthApi`, `OperatorApi`, `UserApi`, `ManagerApi` | One method per endpoint; returns `{status, body, errorUuids}` |
| `components/` | Shared widgets per app (nav, sidebar, later table/modal/toast) | Scoped to a root locator |
| `pages/` | One class per screen per app | Locators = readonly fields; methods = user actions; **no assertions** |
| `fixtures/test.ts` | Injects pages, API clients (signed in), popup handlers | Specs import `test`/`expect` from here |
| `factories/` | API data builders (M2) | Unique data per test |
| `tests/<app>/` | Specs: `tests/operator`, `tests/mailbox`, `tests/manager`, `tests/api` | One test = one Zephyr TC |

## Building blocks (M2)
| Piece | Use it for |
|---|---|
| `components/common/DataGrid` | Operator div-grids: `headerNames()`, `sortBy()`, `sortDirection()`, `rows`, `rowWith()`, `cellTexts()`, `columnValues()`, **`waitForStable()`** after every reload (rows fade in/out) |
| `components/common/Pagination` | ngx-pagination: `range()` → {from,to,total}, `currentPage()`, `goNext()`, `goLast()` |
| `components/common/ConfirmDialog` | Bootstrap modal: `title`, `message`, `cancel()`, `confirm()` |
| `components/common/Toast` | Success/error notification (container not pinned yet — first real Discard in M3 pins it) |
| `pages/operator/ClosedAccountsReportPage` | `openFromMenu()`, `search()`, `sortBy()`, `nextPage()`, `rowByMailbox()`, `readRow()`, `openDiscard()`; `REPORT_TIMEOUT` = 120 s (beta report query is slow) |
| `api/OperatorApi` | `closedAccounts()`, `recycleAccountItems()`, `uploadItems()`, `searchAliases()`, `lockOperations()`, `completeAssign()`, `itemByBarcode()`, `itemHistory()`, `closeSubscriptions()` |
| `api/UserApi` / `api/ManagerApi` | `subscriptions()`, `items()`, `scan/shred/recycle()` / `accept1583()`, `closeSubscriptions()` |
| `core/ApiClient` | Sends the apps' `X-Client-*` headers + `_=` cache-buster (beta returns 404 "Route not found" on some routes without them); `describe(res)` for assertion messages (includes error uuids); `rows(res)` for paginated data |
| `factories/MailItemFactory` | `upload(site, n)` → pending items; `findRecipient(site, mailbox, name?)`; `assign(ops, recipient)`; `createAssigned(site, recipient, n)` — new mail per test |
| `test-data/constants.ts` | Stores (instore ↔ site), account/subscription statuses, operations, item types, sort ids, UI messages |

Upload API: `POST /service-sites/{site}/items/actions/upload` multipart `item_type` + `cover_images[]` → one pending (57) operation per image.

## Sign-in
`tests/setup/auth.setup.ts` signs every role in through the API, puts the token in the portal's
`localStorage` (`auth_token` + `auth_token_date`), and saves `.auth/<env>/<role>.json` + `<role>.token`
(git-ignored). Add a role in `config/roles.ts` → it is signed in automatically.
Use `test.use(ANONYMOUS)` for login / unauthorized tests.

## Spec conventions
- Title: `<Zephyr key> <exact TC name>` → `PSM-T123 [Operator][UI] check that operator should …`
- One `test.step` per CSV step; the step's expected result is its assertion.
- Tags: `@PSM-xxxxx @ui|@api|@authentication|@authorization @smoke|@regression @positive|@negative`.
- Known bug: `test.fail(true, 'PSM-12768: …')` — assert the correct behaviour, never the bug.
- Locators: `getByRole` → `getByLabel`/`getByPlaceholder` → `getByTestId` → `getByText` → CSS last. No XPath, no sleeps.

## Beta timing
The Closed Accounts report and the Mailbox login can take > 30 s under parallel load. Report actions use `REPORT_TIMEOUT`;
run heavy UI suites with `--workers=2` on beta.

## Locator follow-ups (ask devs for data-testid)
- Mailbox login: email/password inputs have no accessible name (CSS fallback in `MailboxLoginPage`).
- Operator grids: no `data-testid` on rows/cells; cells are read by column index (`CLOSED_ACCOUNTS_COLUMNS`).
