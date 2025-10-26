const { test, describe, expect } = require('./fixtures/base');

describe('Client Referral Flow', () => {

  test('should successfully refer a new client', async ({ loginPage, dashboardPage, clientDetailsPage, page }) => {
    
    // 1. Login to the application
    await loginPage.goto();
    await loginPage.verifyTitle();
    await loginPage.login('danial332929@gmail.com', 'trapsoft4');
    
    // 2. Navigate to the client referral form
    await dashboardPage.clickReferClient();

    // 3. Fill in Client Information
    await clientDetailsPage.fillClientInformation({
      firstName: 'Sanity',
      lastName: 'Automation',
      phone: '3453457969'
    });

    // 4. Fill in Company Information
    // We no longer pass a name. The page object will generate it.
    await clientDetailsPage.fillCompanyInformation({
      turnover: '65000',
      borrowAmount: '25000'
    });

    await clientDetailsPage.uploadFileandSubmitReferral('D:/Playwright/Summary.pdf'); 

    // Pause to see the result
    await page.pause();
  });
});

