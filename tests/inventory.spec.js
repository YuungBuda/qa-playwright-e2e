'use strict';

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { users } = require('../fixtures/users');

test.describe('Product catalogue', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.openLoginPage();
    await login.loginAs(users.standard);
    await new InventoryPage(page).expectLoaded();
  });

  test('renders every product in the catalogue', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await expect(inventory.items).toHaveCount(6);
    await expect(inventory.itemNames.first()).toBeVisible();
  });

  test('sorts products by price, low to high', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.sortBy('lohi');
    const prices = await inventory.prices();

    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorts products by price, high to low', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.sortBy('hilo');
    const prices = await inventory.prices();

    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('sorts products by name, A to Z', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.sortBy('az');
    const names = await inventory.names();

    expect(names).toEqual([...names].sort());
  });

  test('sorts products by name, Z to A', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.sortBy('za');
    const names = await inventory.names();

    expect(names).toEqual([...names].sort().reverse());
  });
});
