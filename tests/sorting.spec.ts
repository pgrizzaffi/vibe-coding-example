import { test, expect } from "../fixtures/base-fixture";
import { getValidCredentials } from "../test-data/credentials";

test("sorts products by price from low to high", async ({
  loginPage,
  inventoryPage,
}) => {
  const credentials = getValidCredentials();

  await loginPage.open();
  await loginPage.login(credentials.username, credentials.password);
  await inventoryPage.expectInventoryPage();

  await inventoryPage.sortByPriceLowToHigh();
  const actualPrices = await inventoryPage.getProductPrices();
  const sortedPrices = [...actualPrices].sort((left, right) => left - right);

  expect(
    actualPrices.every(Number.isFinite),
    `Expected: all product prices to be finite numbers. Actual: ${JSON.stringify(actualPrices)}.`,
  ).toBe(true);
  expect(
    actualPrices,
    `Expected: prices in ascending numeric order ${JSON.stringify(sortedPrices)}. Actual: ${JSON.stringify(actualPrices)}.`,
  ).toEqual(sortedPrices);
});
