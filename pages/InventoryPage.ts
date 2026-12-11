import { expect, type Locator, type Page } from "@playwright/test";
import { createPageObjectError } from "../utils/page-object-error";

export class InventoryPage {
  private readonly inventoryContainer;
  private readonly inventoryItems;
  private readonly productSortSelect;
  private readonly cartLink;
  private readonly cartBadge;

  constructor(private readonly page: Page) {
    this.inventoryContainer = page.getByTestId("inventory-container");
    this.inventoryItems = page.getByTestId("inventory-item");
    this.productSortSelect = page.getByTestId("product-sort-container");
    this.cartLink = page.getByTestId("shopping-cart-link");
    this.cartBadge = page.getByTestId("shopping-cart-badge");
  }

  async expectInventoryPage(): Promise<void> {
    await expect(
      this.inventoryContainer,
      "Expected: inventory page container to be visible. Actual: inventory page did not load.",
    ).toBeVisible();
    await expect(
      this.page,
      "Expected: URL to contain '/inventory.html'. Actual: the inventory URL was not displayed.",
    ).toHaveURL(/\/inventory\.html$/);
  }

  async getProductNames(expectedCount: number): Promise<string[]> {
    try {
      await expect(this.inventoryItems).toHaveCount(expectedCount);

      let names: string[] = [];
      await expect
        .poll(
          async () => {
            names = await this.inventoryItems
              .getByTestId("inventory-item-name")
              .allTextContents();

            return (
              names.length === expectedCount &&
              names.every((name) => name.trim().length > 0)
            );
          },
          {
            message: `Expected: ${expectedCount} non-empty inventory product names. Actual: inventory names were incomplete.`,
          },
        )
        .toBe(true);

      return names;
    } catch (error) {
      throw createPageObjectError(
        "InventoryPage.getProductNames",
        `${expectedCount} non-empty inventory product names to be visible`,
        "the inventory product list could not be read",
        error,
      );
    }
  }

  async addProduct(productName: string): Promise<void> {
    try {
      await this.getProductItem(productName).getByRole("button", { name: "Add to cart" }).click();
    } catch (error) {
      throw createPageObjectError(
        "InventoryPage.addProduct",
        `product "${productName}" to have an enabled Add to cart button`,
        `product "${productName}" could not be added`,
        error,
      );
    }
  }

  async expectCartCount(count: number): Promise<void> {
    await expect(
      this.cartBadge,
      `Expected: cart badge count to be ${count}. Actual: the cart badge count differed.`,
    ).toHaveText(String(count));
  }

  async openCart(): Promise<void> {
    try {
      await this.cartLink.click();
      await this.page.waitForURL(/\/cart\.html$/);
    } catch (error) {
      throw createPageObjectError(
        "InventoryPage.openCart",
        "cart navigation to reach /cart.html",
        "the cart page could not be opened",
        error,
      );
    }
  }

  async sortByPriceLowToHigh(): Promise<void> {
    try {
      await this.productSortSelect.selectOption("lohi");
      await expect(this.productSortSelect).toHaveValue("lohi");
    } catch (error) {
      throw createPageObjectError(
        "InventoryPage.sortByPriceLowToHigh",
        "the sort control to select Price (low to high)",
        "the sort selection could not be applied",
        error,
      );
    }
  }

  async getProductPrices(expectedCount: number): Promise<number[]> {
    try {
      await expect(this.inventoryItems).toHaveCount(expectedCount);

      let prices: number[] = [];
      await expect
        .poll(
          async () => {
            const priceTexts = await this.inventoryItems
              .getByTestId("inventory-item-price")
              .allTextContents();
            prices = priceTexts.map((price) => Number(price.replace("$", "")));

            return prices.length === expectedCount && prices.every(Number.isFinite);
          },
          {
            message: `Expected: ${expectedCount} finite numeric product prices. Actual: product prices were incomplete or invalid.`,
          },
        )
        .toBe(true);

      return prices;
    } catch (error) {
      throw createPageObjectError(
        "InventoryPage.getProductPrices",
        `${expectedCount} finite numeric product prices to be visible`,
        "the product prices could not be read",
        error,
      );
    }
  }

  private getProductItem(productName: string): Locator {
    return this.inventoryItems.filter({ hasText: productName });
  }
}
