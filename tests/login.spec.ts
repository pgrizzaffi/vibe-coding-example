import { test, expect } from "../fixtures/base-fixture";
import { getValidCredentials } from "../test-data/credentials";
import { inventoryProductNames } from "../test-data/products";

test("logs in successfully and verifies the inventory products", async ({
  loginPage,
  inventoryPage,
}) => {
  const credentials = getValidCredentials();

  await loginPage.open();
  await loginPage.login(credentials.username, credentials.password);
  await inventoryPage.expectInventoryPage();

  const actualProductNames = await inventoryPage.getProductNames();
  expect(
    actualProductNames,
    `Expected: inventory product names ${JSON.stringify(inventoryProductNames)}. Actual: ${JSON.stringify(actualProductNames)}.`,
  ).toEqual([...inventoryProductNames]);
});
