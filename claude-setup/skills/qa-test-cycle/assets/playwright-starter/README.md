# Playwright starter

Templates used by Phase 6 when the automation repo has no Playwright setup yet.

- **Copy:** `playwright.config.ts`, `pages/`, `fixtures/`, `tests/auth.setup.ts` into the repo.
- **Rename:** `env.example.template` → `.env.example` and `gitignore.template` → `.gitignore`.
- **Install:** `npm init -y`, `npm i -D @playwright/test dotenv typescript @types/node`, then `npx playwright install chromium`.
- **Sign in once:** The tester fills `.env` and runs `npx playwright test --project=setup`.
- **Run tests:** `npx playwright test --project=chromium --no-deps`.

Specs go in `tests/<module>/<story-key>.spec.ts` and import `{ test, expect }` from `../../fixtures`.
