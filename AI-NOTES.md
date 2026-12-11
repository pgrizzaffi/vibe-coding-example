# AI Notes

## Important prompts used

1. Create a Playwright and TypeScript test suite for Sauce Demo with independent tests, reusable page objects, environment-based credentials, stable locators, contextual assertions, CI artifacts, and cross-platform execution.
2. Review the tests for CI reliability and synchronization issues, replacing fixed waits with Playwright assertions and polling.
3. Resolve VS Code's `any` diagnostics for test fixture parameters and store the resulting reusable workflow as a Copilot skill available to repository clones.

## Suggestion corrected or improved

The initial implementation used an immediate cart-count read that could race the browser's UI update. It was replaced with a Playwright assertion that waits for the expected cart badge value. Similar polling and count checks were added for inventory, cart contents, and sorting so tests observe application state rather than elapsed time.

## Validation

- TypeScript validation passed with `npm run typecheck`.
- The full suite passed.
- Every test passed three consecutive runs with `npm test -- --repeat-each=3`.
- Passing runs produced traces, screenshots, and videos in `test-results/`.
- Source scans confirmed no fixed sleeps or `any` types.
- Git whitespace validation passed.

## Scaling across teams

- Standardize a repository skill that defines project structure, locators, assertions, error context, and validation expectations.
- Provide reusable page objects and fixtures so teams can extend automation without duplicating browser interactions.
- Keep credentials and environment-specific values in `.env` and commit only safe `.env.example` templates.
- Enforce shared quality gates such as strict TypeScript checks, repeated test runs, and artifact retention in CI.
- Use consistent naming, test-data constants, contextual failure messages, and review practices across repositories.
- Add execution of test scripts to the development pipeline, gating on their results.
- Once in the pipeline, use a pipeline-appropriate secure storage mechanism for credentials an other sensitve data.
- Evolve to ephemeral environments to reduce intermittent failures due to resource conflicts.
- Use existing or create new dashboard information to not only report raw results but also to assess and report risks

## AI artifacts created

- **Copilot skill:** `.github/skills/playwright-test-automation/SKILL.md` — reusable guidance for creating reliable Playwright/TypeScript test suites.
- **Playwright configuration:** `playwright.config.ts` — browser, retry, timeout, and pass/fail artifact settings.
- **Page objects:** `pages/` — reusable, encapsulated interactions for login, inventory, and cart workflows.
- **Fixtures:** `fixtures/base-fixture.ts` — shared page objects and password-change dialog handling.
- **Test data:** `test-data/` — reusable product names and environment-backed credentials.
- **VS Code configuration:** `.vscode/tasks.json` and `.vscode/extensions.json` — test, type-check, UI, and extension workflows.
- **Cross-platform scripts:** `scripts/run-tests.ps1` and `scripts/run-tests.sh` — consistent test entry points for PowerShell and Bash.
