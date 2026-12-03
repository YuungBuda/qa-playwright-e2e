'use strict';

/**
 * Test data is kept out of the specs so the same scenario can be re-run
 * against a different account without touching the test logic.
 */
const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
};

const products = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  onesie: 'Sauce Labs Onesie',
  fleeceJacket: 'Sauce Labs Fleece Jacket',
};

const productsWithIds = {
  backpack: 'sauce-labs-backpack',
  bikeLight: 'sauce-labs-bike-light',
};

module.exports = { users, products, productsWithIds };
