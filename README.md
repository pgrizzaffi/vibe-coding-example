# Sauce Demo Playwright Tests

Automated Playwright and TypeScript tests for [Sauce Demo](https://www.saucedemo.com/).

## Tests

- Successful login and inventory product verification
- Add two products, verify a cart count of two, remove one, and verify the remaining item
- Sort products by price from low to high and verify numeric ascending order
- Reject login with an incorrect password

## Setup

Requires Node.js 20 or newer.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Install Chromium:

   ```bash
   npm run setup
   ```

3. Create a local environment file:

   ```bash
   cp .env.example .env
   ```

   On PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

4. Update `.env` with the credentials to test. `.env` is ignored by Git and must not be committed.

## Run tests

```bash
npm test
```

Or use one of the platform scripts:

```bash
./scripts/run-tests.sh
```

```powershell
.\scripts\run-tests.ps1
```

In VS Code, run **Tasks: Run Test Task** and choose **Playwright: Run tests**. The Playwright Test extension also provides Test Explorer integration.

Additional commands:

- `npm run test:headed` - run with a visible browser
- `npm run test:ui` - open Playwright UI mode
- `npm run test:debug` - run in debug mode
- `npm run test:report` - open the HTML report
- `npm run typecheck` - validate TypeScript without emitting files
- `npm test -- --repeat-each=3` - run every test three times for repeatability validation

## Reliability

Tests use Playwright's locator assertions and polling instead of fixed sleeps. Inventory and cart data are verified for expected counts and completeness before assertions, and UI state changes such as cart counts and sorting are awaited automatically.

Test fixture parameters are explicitly typed, and the project contains no `any` types.

## Reusable automation skill

The repository includes a [Playwright test automation skill](./.github/skills/playwright-test-automation/SKILL.md) for creating similar reliable test suites for other features.

## Configuration and artifacts

The test configuration uses the `SAUCE_DEMO_BASE_URL` value from `.env`, falling back to the public Sauce Demo URL. Traces, screenshots, and videos are retained for every test run in `test-results/`, including successful runs. HTML reports are written to `playwright-report/`.

The InitialPrompt.txt file contains the initial prompt used to create the code before any evolution.
