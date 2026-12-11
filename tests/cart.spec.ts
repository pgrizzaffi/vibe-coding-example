import { test, expect, type TestParameters } from "../fixtures/base-fixture";
import { getValidCredentials } from "../test-data/credentials";
import { products } from "../test-data/products";

test("adds two products, removes one, and verifies the remaining cart item", async ({
  loginPage,
  inventoryPage,
  cartPage,
}: Pick<TestParameters, "loginPage" | "inventoryPage" | "cartPage">) => {
  const credentials = getValidCredentials();

  await loginPage.open();
  await loginPage.login(credentials.username, credentials.password);
  await inventoryPage.expectInventoryPage();

  await inventoryPage.addProduct(products.backpack);
  await inventoryPage.addProduct(products.bikeLight);

  await inventoryPage.expectCartCount(2);

  await inventoryPage.openCart();
  await cartPage.removeProduct(products.bikeLight);
  await cartPage.expectCartCount(1);

  const actualCartProducts = await cartPage.getProductNames(1);
  expect(
    actualCartProducts,
    `Expected: cart products ["${products.backpack}"]. Actual: ${JSON.stringify(actualCartProducts)}.`,
  ).toEqual([products.backpack]);
});
