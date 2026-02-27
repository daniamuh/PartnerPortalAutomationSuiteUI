const { test, describe, expect, beforeEach } = require('./fixtures/base');

describe('User Profile', () => {

  // Before each test, login to the application
  beforeEach(async ({ loginPage, dashboardPage }) => {
    await loginPage.goto();
    await loginPage.verifyTitle();
    await loginPage.login('danial332929@gmail.com', 'trapsoft4');
    
    // Wait for the dashboard to be ready
    await expect(dashboardPage.referClientButton).toBeVisible();
  });

  test('should click on user profile div', async ({ dashboardPage, page }) => {
    
    // Click on the user profile div using the DashboardPage page object
    await dashboardPage.clickUserProfile();
    
    // Optional: Add a pause to see the result
    await page.pause();
  });

});

