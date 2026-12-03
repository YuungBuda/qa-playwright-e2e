'use strict';

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { users, products } = require('../fixtures/users');

test.describe('Checkout', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.openLoginPage();
    await login.loginAs(users.standard);
    await new InventoryPage(page).expectLoaded();

    const inventory = new InventoryPage(page);
    await inventory.addToCart(products.backpack);
    await inventory.openCart();

    const cart = new CartPage(page);
    await cart.expectLoaded();
    await cart.checkout();

    const checkout = new CheckoutPage(page);
    await checkout.expectInformationStep();
  });

  test('completes a purchase end to end', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.fillInformation('Franklyn', 'Batista', '74000-000');
    await checkout.submitInformation();
    await checkout.expectSummaryStep();

    await checkout.finish();

    await checkout.expectOrderComplete();
  });

  test('blocks checkout when the first name is missing', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.fillInformation('', 'Batista', '74000-000');
    await checkout.submitInformation();

    await checkout.expectError('First Name is required');
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test('blocks checkout when the postal code is missing', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.fillInformation('Franklyn', 'Batista', '');
    await checkout.submitInformation();

    await checkout.expectError('Postal Code is required');
  });

  test('cancelling returns the user to the cart', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.cancelButton.click();

    const cart = new CartPage(page);
    await cart.expectLoaded();
    await cart.expectItemCount(1);
  });
});
