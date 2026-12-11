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

  async getProductNames(expectedCount: number): Promise<string[]> {
    try {
      await expect(this.cartItems).toHaveCount(expectedCount);

      let names: string[] = [];
      await expect
        .poll(
          async () => {
            names = await this.cartItems
              .getByTestId("inventory-item-name")
              .allTextContents();

            return (
              names.length === expectedCount &&
              names.every((name) => name.trim().length > 0)
            );
          },
          {
            message: `Expected: ${expectedCount} non-empty cart product names. Actual: cart names were incomplete.`,
          },
        )
        .toBe(true);

      return names;
    } catch (error) {
      throw createPageObjectError(
        "CartPage.getProductNames",
        `${expectedCount} non-empty cart product names to be visible`,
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
