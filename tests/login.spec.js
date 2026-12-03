'use strict';

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { users } = require('../fixtures/users');

test.describe('Authentication', () => {
  test('valid credentials land on the product catalogue', async ({ page }) => {
    const login = new LoginPage(page);

    await login.openLoginPage();
    await login.loginAs(users.standard);

    await new InventoryPage(page).expectLoaded();
  });

  test('invalid password is rejected with a clear message', async ({ page }) => {
    const login = new LoginPage(page);

    await login.openLoginPage();
    await login.login(users.standard.username, 'wrong-password');

    await login.expectError('Username and password do not match');
    await expect(page).toHaveURL(/^https:\/\/www\.saucedemo\.com\/$/);
  });

  test('locked out account cannot sign in', async ({ page }) => {
    const login = new LoginPage(page);

    await login.openLoginPage();
    await login.loginAs(users.lockedOut);

    await login.expectError('locked out');
  });

  test('empty form is blocked by required-field validation', async ({ page }) => {
    const login = new LoginPage(page);

    await login.openLoginPage();
    await login.login('', '');

    await login.expectError('Username is required');
  });

  test('password field masks what the user types', async ({ page }) => {
    const login = new LoginPage(page);

    await login.openLoginPage();

    await expect(login.passwordInput).toHaveAttribute('type', 'password');
  });

  test('error banner can be dismissed', async ({ page }) => {
    const login = new LoginPage(page);

    await login.openLoginPage();
    await login.login(users.standard.username, 'wrong-password');
    await expect(login.errorMessage).toBeVisible();

    await page.getByTestId('error-button').click();

    await expect(login.errorMessage).toHaveCount(0);
  });
});
