'use strict';

const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.getByTestId('checkout');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
    this.pageTitle = page.getByTestId('title');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/cart\.html/);
    await expect(this.pageTitle).toHaveText('Your Cart');
  }

  /** @param {number} count */
  async expectItemCount(count) {
    await expect(this.cartItems).toHaveCount(count);
  }

  /** @param {string} productId */
  async remove(productId) {
    await this.page.getByTestId(`remove-${productId}`).click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}

module.exports = { CartPage };
