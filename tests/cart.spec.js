'use strict';

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { users, products, productsWithIds } = require('../fixtures/users');

test.describe('Shopping cart', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.openLoginPage();
    await login.loginAs(users.standard);
    await new InventoryPage(page).expectLoaded();
  });

  test('adding one product updates the cart badge', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addToCart(products.backpack);

    await inventory.expectCartCount(1);
  });

  test('adding several products accumulates the badge count', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addToCart(products.backpack);
    await inventory.addToCart(products.bikeLight);
    await inventory.addToCart(products.onesie);

    await inventory.expectCartCount(3);
  });

  test('removing a product from the catalogue clears the badge', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addToCart(products.backpack);
    await inventory.expectCartCount(1);

    await inventory.removeFromCart(products.backpack);

    await inventory.expectCartCount(0);
  });

  test('cart page lists exactly what was added', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addToCart(products.backpack);
    await inventory.addToCart(products.bikeLight);
    await inventory.openCart();

    const cart = new CartPage(page);
    await cart.expectLoaded();
    await cart.expectItemCount(2);
  });

  test('removing an item from the cart page empties it', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addToCart(products.backpack);
    await inventory.openCart();

    const cart = new CartPage(page);
    await cart.expectItemCount(1);
    await cart.remove(productsWithIds.backpack);
    await cart.expectItemCount(0);
  });

  test('cart contents survive navigation back to the catalogue', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addToCart(products.backpack);
    await inventory.openCart();

    const cart = new CartPage(page);
    await cart.continueShopping();

    const backOnCatalogue = new InventoryPage(page);
    await backOnCatalogue.expectLoaded();
    await backOnCatalogue.expectCartCount(1);
  });
});
