import { test, expect, type TestParameters } from "../fixtures/base-fixture";
import { getInvalidCredentials } from "../test-data/credentials";

test(
  "rejects login with an incorrect password",
  async ({ loginPage }: Pick<TestParameters, "loginPage">) => {
    const credentials = getInvalidCredentials();

    await loginPage.open();
    await loginPage.login(credentials.username, credentials.password);

    const actualErrorMessage = await loginPage.getErrorMessage();
    expect(
      actualErrorMessage,
      `Expected: login error message to contain "Username and password do not match". Actual: "${actualErrorMessage}".`,
    ).toContain("Username and password do not match");
  },
);
