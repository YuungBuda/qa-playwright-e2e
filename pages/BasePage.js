'use strict';

/**
 * Base class for every page object.
 * Holds the parts that are genuinely shared (navigation, title) so that
 * concrete pages stay small and only describe their own behaviour.
 */
class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  /** @param {string} [path] */
  async open(path = '/') {
    await this.page.goto(path);
  }

  /** @returns {Promise<string>} */
  async title() {
    return this.page.title();
  }
}

module.exports = { BasePage };
