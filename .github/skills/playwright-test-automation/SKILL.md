---
name: playwright-test-automation
description: Create reliable Playwright and TypeScript test suites with reusable page objects, environment-based configuration, contextual assertions, and CI-ready artifacts.
---

# Playwright Test Automation

Use this skill when creating or extending browser automation tests with Playwright and TypeScript.

## Workflow

1. Inspect the application and identify the required user workflows, stable application attributes, and environment-specific configuration.
2. Create a minimal Playwright/TypeScript project that separates:
   - Test scenarios
   - Page objects
   - Shared fixtures
   - Test data
   - Environment validation
   - Configuration
3. Implement one independent test per workflow. Do not depend on test execution order or shared browser state.
4. Run strict TypeScript validation and execute every test repeatedly before considering the work complete.

## Project Structure

Use the following structure unless the repository already has an established equivalent:

```text
.github/skills/playwright-test-automation/SKILL.md
fixtures/
pages/
scripts/
test-data/
tests/
utils/
.env.example
.vscode/
package.json
playwright.config.ts
tsconfig.json
```

## Configuration

- Use `@playwright/test` and strict TypeScript settings.
- Load local configuration from `.env` with `dotenv`.
- Keep secrets and credentials in `.env`; never commit them.
- Commit `.env.example` with variable names and safe example values.
- Validate required environment variables at runtime and report the missing variable name and remediation.
- Do not hard-code local paths or machine-specific values.
- Configure retries for CI, a bounded worker count, and a Chromium project by default.
- Retain traces, screenshots, and videos for both passing and failing tests.
- Write generated reports and artifacts to ignored directories.
- Provide npm scripts and platform scripts for PowerShell and Bash.
- Add VS Code tasks and recommended extension configuration when appropriate.

## Page Objects

- Encapsulate locators and interactions in named page-object classes.
- Define locators once in the constructor and reuse them across tests.
- Prefer stable `data-test` attributes, accessible roles, labels, and text over CSS selectors tied to layout.
- Keep page-object methods focused on one user action or observable state.
- Use meaningful method names such as `open`, `login`, `addProduct`, `removeProduct`, and `expectCartCount`.
- Add contextual errors to page-object failures. Include:
  - The method name
  - Expected data or state
  - Actual data or state
  - The underlying error message when available

## Synchronization and Assertions

- Never use fixed sleeps as the primary synchronization mechanism.
- Use Playwright auto-waiting actions, locator assertions, URL assertions, and `expect.poll`.
- Wait for observable application state rather than elapsed time.
- Assert exact counts and complete data before reading lists.
- Assert UI state after mutations, including cart counts, selected sort values, and navigation.
- Use meaningful assertion messages containing expected and actual values.
- Do not use untyped `any` values, casts to `any`, or inferred loose types in test callbacks.
- Explicitly type fixture parameters and callback return values when inference is ambiguous.

## Test Design

- Keep tests independent and self-contained.
- Use test data constants for product names and other reusable values.
- Read credentials from environment variables.
- Use reusable fixtures for page objects and browser-level behavior.
- Handle password-change dialogs by accepting them before test actions continue.
- Verify both positive and negative outcomes with behavior-specific assertions.
- Avoid order-dependent tests, shared mutable state, and retries that conceal real defects.

## Error Reporting

Every failed assertion or page-object action should make the failure understandable without reopening the test source. Include:

- The operation or method that failed
- Expected value or state
- Actual value or state
- Relevant locator or user-facing context
- Raw error details when an exception occurred

## Validation

Before completion:

1. Run `npm run typecheck`.
2. Run `npm test`.
3. Run `npm test -- --repeat-each=3` to detect intermittent failures.
4. Confirm traces, screenshots, and videos are created for passing and failing tests.
5. Confirm no fixed sleeps, hard-coded local paths, secrets, or `any` types are present.
6. Review generated artifacts and failures for missing context.

## Completion Checklist

- Tests are independent and descriptive.
- Locators are reusable and stable.
- Page objects encapsulate interactions.
- Assertions are meaningful and contextual.
- Environment values are validated.
- CI retries and artifacts are configured.
- PowerShell and Bash execution paths are available.
- TypeScript validation passes.
- Repeated test runs pass without fixed sleeps.
