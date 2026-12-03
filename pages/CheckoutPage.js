'use strict';

const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class CheckoutPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.cancelButton = page.getByTestId('cancel');
    this.errorMessage = page.getByTestId('error');
    this.completeHeader = page.getByTestId('complete-header');
    this.summaryTotal = page.locator('.summary_total_label');
  }

  async expectInformationStep() {
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);
    await expect(this.continueButton).toBeVisible();
  }

  /**
   * @param {string} firstName
   * @param {string} lastName
   * @param {string} postalCode
   */
  async fillInformation(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async submitInformation() {
    await this.continueButton.click();
  }

  async expectSummaryStep() {
    await expect(this.page).toHaveURL(/checkout-step-two\.html/);
    await expect(this.summaryTotal).toBeVisible();
  }

  async finish() {
    await this.finishButton.click();
  }

  async expectOrderComplete() {
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }

  /** @param {string} fragment */
  async expectError(fragment) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(fragment);
  }
}

module.exports = { CheckoutPage };
