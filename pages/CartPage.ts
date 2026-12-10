import { expect, type Locator, type Page } from "@playwright/test";
import { createPageObjectError } from "../utils/page-object-error";

export class CartPage {
  private readonly cartItems;
  private readonly cartBadge;

  constructor(private readonly page: Page) {
    this.cartItems = page.getByTestId("inventory-item");
    this.cartBadge = page.getByTestId("shopping-cart-badge");
  }

  async removeProduct(productName: string): Promise<void> {
    try {
      await this.getCartItem(productName)
        .getByRole("button", { name: "Remove" })
        .click();
    } catch (error) {
      throw createPageObjectError(
        "CartPage.removeProduct",
        `product "${productName}" to have an enabled Remove button`,
        `product "${productName}" could not be removed`,
        error,
      );
    }
  }

  async getProductNames(): Promise<string[]> {
    try {
      await this.cartItems.first().waitFor({ state: "visible" });
      return await this.cartItems.getByTestId("inventory-item-name").allTextContents();
    } catch (error) {
      throw createPageObjectError(
        "CartPage.getProductNames",
        "cart product names to be visible",
        "the cart product list could not be read",
        error,
      );
    }
  }

  async expectCartCount(count: number): Promise<void> {
    if (count === 0) {
      await expect(
        this.cartBadge,
        "Expected: cart badge to be absent when the cart is empty. Actual: a cart badge remained.",
      ).toHaveCount(0);
      return;
    }

    await expect(
      this.cartBadge,
      `Expected: cart badge count to be ${count}. Actual: the cart badge count differed.`,
    ).toHaveText(String(count));
  }

  private getCartItem(productName: string): Locator {
    return this.cartItems.filter({ hasText: productName });
  }
}
