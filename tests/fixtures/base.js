const { test: base, expect, describe, beforeEach } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPag');
const { DashboardPage } = require('../../pages/DashboardPage');
const { ClientDetailsPage } = require('../../pages/ClientDetailsPage');
const { ReferralsPage } = require('../../pages/ReferralsPage');

// Extend the base 'test' with our custom fixtures.
const test = base.extend({
  // Fixture for LoginPage
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // Fixture for DashboardPage
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  // Fixture for ClientDetailsPage
  clientDetailsPage: async ({ page }, use) => {
    await use(new ClientDetailsPage(page));
  },

  // Fixture for ReferralsPage
  referralsPage: async ({ page }, use) => {
    await use(new ReferralsPage(page));
  },
});

module.exports = { test, describe: base.describe, expect, beforeEach };
