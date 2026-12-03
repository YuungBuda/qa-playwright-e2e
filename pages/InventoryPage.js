'use strict';

const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class InventoryPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.pageTitle = page.getByTestId('title');
    this.items = page.locator('.inventory_item');
    this.itemNames = page.locator('.inventory_item_name');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.sortSelect = page.getByTestId('product-sort-container');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.pageTitle).toHaveText('Products');
  }

  /** @param {string} name */
  itemByName(name) {
    return this.items.filter({ hasText: name });
  }

  /** @param {string} name */
  async addToCart(name) {
    await this.itemByName(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  /** @param {string} name */
  async removeFromCart(name) {
    await this.itemByName(name).getByRole('button', { name: 'Remove' }).click();
  }

  /** @param {string} value 'az' | 'za' | 'lohi' | 'hilo' */
  async sortBy(value) {
    await this.sortSelect.selectOption(value);
  }

  /** @returns {Promise<number[]>} */
  async prices() {
    const raw = await this.page.locator('.inventory_item_price').allTextContents();
    return raw.map((text) => Number(text.replace(/[^0-9.]/g, '')));
  }

  /** @returns {Promise<string[]>} */
  async names() {
    return this.itemNames.allTextContents();
  }

  async openCart() {
    await this.cartLink.click();
  }

  /** @param {number} count */
  async expectCartCount(count) {
    if (count === 0) {
      await expect(this.cartBadge).toHaveCount(0);
      return;
    }
    await expect(this.cartBadge).toHaveText(String(count));
  }
}

module.exports = { InventoryPage };
