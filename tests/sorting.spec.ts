import { test, expect, type TestParameters } from "../fixtures/base-fixture";
import { getValidCredentials } from "../test-data/credentials";
import { inventoryProductNames } from "../test-data/products";

test("sorts products by price from low to high", async ({
  loginPage,
  inventoryPage,
}: Pick<TestParameters, "loginPage" | "inventoryPage">) => {
  const credentials = getValidCredentials();

  await loginPage.open();
  await loginPage.login(credentials.username, credentials.password);
  await inventoryPage.expectInventoryPage();

  await inventoryPage.sortByPriceLowToHigh();
  await expect
    .poll<boolean>(
      async (): Promise<boolean> => {
        const prices = await inventoryPage.getProductPrices(inventoryProductNames.length);

        return prices.every(
          (price, index) => index === 0 || prices[index - 1]! <= price,
        );
      },
      {
        message:
          "Expected: product prices to be in ascending numeric order. Actual: the displayed prices were not sorted.",
      },
    )
    .toBe(true);
});
