const { test, describe, expect } = require('./fixtures/base');
const { beforeEach } = require('@playwright/test');

describe('Edit Referral Flow', () => {

  // Before each test, login to the application
  beforeEach(async ({ loginPage, dashboardPage }) => {
    await loginPage.goto();
    await loginPage.verifyTitle();
    await loginPage.login('danial332929@gmail.com', 'trapsoft4');
    
    // Wait for the dashboard to be ready
    await expect(dashboardPage.referClientButton).toBeVisible();
  });

  test('should open the actions menu for the first referral', async ({ dashboardPage, clientDetailsPage, page }) => {
    
    // 3. Click the "three-dots" menu button on the first referral row
    await dashboardPage.clickFirstRowLastCellButton();

    // 4. Click on the menu item with class 'e-menu-item'
    await dashboardPage.clickMenuItem();

    // 5. Wait for client details page to appear (after ~5 seconds) and fill lastName with random name
    await clientDetailsPage.fillRandomLastName();

    // 6. Click on the client Continue button
    await expect(clientDetailsPage.clientContinueButton).toBeVisible();
    await clientDetailsPage.clientContinueButton.click();

    // 7. Wait for company Continue button to appear (after ~5 seconds) and click it
    await expect(clientDetailsPage.companyContinueButton).toBeVisible({ timeout: 10000 });
    await clientDetailsPage.companyContinueButton.click();

    // 8. Click on the "Update Referral" button
    await expect(clientDetailsPage.updateReferralButton).toBeVisible();
    await clientDetailsPage.updateReferralButton.click();

    // 9. Pause to see the result
    await page.pause();
  });

});