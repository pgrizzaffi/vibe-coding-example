import { test as base, type Dialog } from "@playwright/test";
import { CartPage } from "../pages/CartPage";
import { InventoryPage } from "../pages/InventoryPage";
import { LoginPage } from "../pages/LoginPage";

type PageObjectFixtures = {
  acceptPasswordChangeDialogs: void;
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
};

export const test = base.extend<PageObjectFixtures>({
  acceptPasswordChangeDialogs: [
    async ({ page }, use) => {
      const acceptDialog = async (dialog: Dialog) => {
        await dialog.accept();
      };

      page.on("dialog", acceptDialog);
      await use();
      page.off("dialog", acceptDialog);
    },
    { auto: true },
  ],
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

export { expect } from "@playwright/test";
