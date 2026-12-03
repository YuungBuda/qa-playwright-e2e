'use strict';

const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class LoginPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.errorMessage = page.getByTestId('error');
  }

  async openLoginPage() {
    await this.open('/');
    await expect(this.loginButton).toBeVisible();
  }

  /**
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** @param {{ username: string, password: string }} user */
  async loginAs(user) {
    await this.login(user.username, user.password);
  }

  /** @param {string} fragment */
  async expectError(fragment) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(fragment);
  }
}

module.exports = { LoginPage };
