const { test, expect } = require('./fixtures/base');
const { beforeEach, describe } = require('@playwright/test');

// Use describe.serial to run tests sequentially in the same browser window
// This ensures tests run one after another, not in parallel
describe.serial('Client Referral Flow', () => {

  // Before each test, login to the application
  // This ensures a fresh login session before each test
  beforeEach(async ({ loginPage, dashboardPage }) => {
    await loginPage.goto();
    await loginPage.verifyTitle();
    await loginPage.login('danial@getmejuice.com', 'SnowBell');
    
    // Wait for the dashboard to be ready
    //await expect(dashboardPage.referClientButton).toBeVisible();
  });

  test('should successfully refer a new client', async ({ dashboardPage, clientDetailsPage, page }) => {
    
    // 1. Click on the Referrals button in the navigation sidebar
    await dashboardPage.clickReferrals();
    
    // Verify that the Refer a Client button is visible after clicking Referrals
    await expect(dashboardPage.referClientButton).toBeVisible();
    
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
    //await page.pause();
  });

  test('should edit an existing referral', async ({ dashboardPage, clientDetailsPage, page }) => {
    
    // 1. Click on the Referrals button in the navigation sidebar
    await dashboardPage.clickReferrals();
    
    // Verify that the Refer a Client button is visible after clicking Referrals
    await expect(dashboardPage.referClientButton).toBeVisible();
    
    // 2. Click the "three-dots" menu button on the first referral row
    await dashboardPage.clickFirstRowLastCellButton();

    // 3. Click on the menu item with class 'e-menu-item'
    await dashboardPage.clickMenuItem();

    // 4. Wait for client details page to appear (after ~5 seconds) and fill lastName with random name
    await clientDetailsPage.fillRandomLastName();

    // 5. Click on the client Continue button
    await expect(clientDetailsPage.clientContinueButton).toBeVisible();
    await clientDetailsPage.clientContinueButton.click();

    // 6. Wait for company Continue button to appear (after ~5 seconds) and click it
    await expect(clientDetailsPage.companyContinueButton).toBeVisible({ timeout: 10000 });
    await clientDetailsPage.companyContinueButton.click();

    // 7. Click on the "Update Referral" button
    await expect(clientDetailsPage.updateReferralButton).toBeVisible();
    await clientDetailsPage.updateReferralButton.click();

    // 8. Pause to see the result
    await page.pause();
  });

  test('should click on organization selector input', async ({ dashboardPage, referralsPage, page }) => {
    
    // 1. Click on the Referrals button in the navigation sidebar
    await dashboardPage.clickReferrals();
    
    // 2. Wait for the Referrals page to load (verify Refer a Client button is visible)
    await expect(referralsPage.referClientButton).toBeVisible();
    
    // 3. Click on the organization selector input, select a random organization, and verify it
    await expect(referralsPage.organizationSelectorInput).toBeVisible();
    const isVerified = await referralsPage.selectRandomOrganizationAndVerify();
    
    // 4. Assert that verification was successful
    expect(isVerified).toBe(true);
    
    await page.pause();
  });

  test.only('should select random value from Status dropdown and check New checkbox', async ({ dashboardPage, referralsPage, page }) => {
    await dashboardPage.clickReferrals();
    
    // Wait for the Referrals page to load (verify Refer a Client button is visible)
    await expect(referralsPage.referClientButton).toBeVisible();
    // 1. Wait for the Status dropdown to be visible (using class e-searcher)
    const statusDropdown = page.locator('.e-searcher');
    await expect(statusDropdown).toBeVisible({ timeout: 10000 });
  
    await statusDropdown.click( {force:true}); 
    //await expect(dropdownOptions.first()).toBeVisible({ timeout: 10000 });
    
    // 7. Check the checkbox with role="option" and data-value="New" using combination of Role and value
    const newCheckbox = page.locator('[role="option"][data-value="New"]')
    
    await expect(newCheckbox).toBeVisible({ timeout: 10000 });
    await newCheckbox.click();
    
    // 8. Verify the checkbox is checked (check for either aria-checked or nested checkbox input)
    const checkboxInput = newCheckbox.locator('input[type="checkbox"]');
    const hasCheckboxInput = await checkboxInput.count() > 0;
    if (hasCheckboxInput) {
      await expect(checkboxInput).toBeChecked();
      console.log('Checkbox is checked');
    } else {
      // If no nested checkbox, verify via aria-checked attribute
      await expect(newCheckbox).toHaveAttribute('aria-selected', 'true');
      console.log('Checkbox is checked via aria-checked attribute');
    }
    
    // 9. Get the text from the selected checkbox
    const selectedCheckboxText = await newCheckbox.textContent();
    console.log(`Selected checkbox text: ${selectedCheckboxText}`);
    
    // 10. Verify that the first table row's third column (Status column) matches the selected checkbox text
    // Target the table with visible data rows (exclude tables with e-hide class in tbody)
    // Look for tbody that doesn't have e-hide class and contains rows with actual data
    // Also ensure the row has a data-uid attribute (which indicates it's a real data row, not empty)
    const firstTableRow = page.locator('table.e-table tbody:not(.e-hide) tr[role="row"][data-uid]').first();
    const statusColumn = firstTableRow.locator('td[aria-colindex="3"]');
    await expect(statusColumn).toBeVisible({ timeout: 10000 });
    
    // Get the text from the Status column (it's in a span inside the column)
    // The status text is in a span with classes like 'px-2 py-1 rounded-lg...'
    const statusColumnText = await statusColumn.locator('span.px-2').first().textContent();
    console.log(`Status column text: ${statusColumnText}`);
    
    // Verify the text matches (trim to handle any whitespace)
    expect(statusColumnText.trim()).toBe(selectedCheckboxText.trim());
    console.log('Status column text matches the selected checkbox text');
    
    await page.pause();
  });

  
});
