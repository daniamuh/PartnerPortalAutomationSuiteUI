const { expect } = require('@playwright/test');

class ClientDetailsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    // Client Information Locators
    this.firstNameInput = page.locator('[name="firstName"]');
    this.lastNameInput = page.locator('[name="lastName"]');
    this.phoneInput = page.locator('[type="tel"]');
    this.emailInput = page.locator('[name="email"]');
    this.termsCheckbox = page.locator('[name="agreeToTerms"][type="checkbox"]');
    this.clientContinueButton = page.getByRole('button', { name: 'Continue' });
    
    // Company Information Locators
    this.companyInput = page.locator('#company');
    this.websiteInput = page.getByRole('textbox', { name: 'Website' });
    this.turnoverInput = page.locator('[name="turnOver"][type="text"]');
    this.purposeOfLoanDropdown = page.locator('div.dropdown-container input#purpose[placeholder="Primary Purpose of Loan"]');
    this.borrowAmountInput = page.locator('#borrowAmount');
    this.companyContinueButton = page.getByRole('button', { name: 'Continue' });
    
    // Upload Locators
    this.uploadButton = page.locator('#uploader-CurrentBalanceSheet');
    this.fileInput = page.locator('input[type="file"]');
    this.submitReferralBtn = page.getByRole('button', { name: 'Submit Referral' });
    this.updateReferralButton = page.getByRole('button', { name: 'Update Referral' });
  }

  /**
   * Generates a random 3-letter string (e.g., "abc", "zyl").
   * @returns {string} A random 3-letter string.
   */
  _generateRandomSearchTerm() {
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    let randomString = '';
    for (let i = 0; i < 3; i++) {
      randomString += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return randomString;
  }

  /**
   * Generates a random person last name.
   * @returns {string} A random last name.
   */
  _generateRandomLastName() {
    const lastNames = [
      'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
      'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Wilson', 'Anderson', 'Thomas',
      'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White', 'Harris',
      'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen',
      'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green',
      'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter'
    ];
    return lastNames[Math.floor(Math.random() * lastNames.length)];
  }

  /**
   * Fills out the first part of the form with client details.
   * @param {{ firstName: string; lastName: string; phone: string; }} client
   */
  async fillClientInformation(client) {
    await this.firstNameInput.fill(client.firstName);
    await this.lastNameInput.fill(client.lastName);
    
    await this.phoneInput.clear();
    await this.phoneInput.type(client.phone);

    const randomEmail = `testuser_${Date.now()}@example.com`;
    await this.emailInput.fill(randomEmail);

    await this.termsCheckbox.check();
    await this.clientContinueButton.click();
  }

  /**
   * Fills out the second part of the form with company details.
   * This method will automatically generate and retry random search terms
   * until it finds one that returns results.
   * @param {{ turnover: string; borrowAmount: string; }} company
   */
  async fillCompanyInformation(company) {
    
    let optionsCount = 0;
    let attempt = 0;
    const maxAttempts = 10; // Failsafe to prevent infinite loops

    // --- ⭐ NEW RETRY LOGIC STARTS HERE ⭐ ---
    while (optionsCount === 0 && attempt < maxAttempts) {
      attempt++;
      const randomName = this._generateRandomSearchTerm();
      console.log(`Search attempt ${attempt}: trying "${randomName}"`);

      const responsePromise = this.page.waitForResponse('**/api/partners/company-info-autocomplete');
      
      // Clear the input field on retries
      if (attempt > 1) {
        await this.companyInput.clear();
      }

      await this.companyInput.type(randomName, { delay: 100 });
      
      const response = await responsePromise;
      expect(response.status()).toBe(200);

      const options = this.page.getByRole('option');
      optionsCount = await options.count();

      if (optionsCount > 0) {
        // Success! Pick a random one and break the loop.
        const randomIndex = Math.floor(Math.random() * optionsCount);
        await options.nth(randomIndex).click();
      } else {
        // No results. Loop will continue.
        console.log(`Search for "${randomName}" returned no results. Retrying...`);
      }
    }

    if (optionsCount === 0) {
      throw new Error(`Failed to find a company with results after ${maxAttempts} attempts.`);
    }
    // --- ⭐ NEW RETRY LOGIC ENDS HERE ⭐ ---
    
    // --- The rest of the function continues as normal ---
    const randomUrl = `https://www.test-site-${Date.now()}.com`;
    await this.websiteInput.fill(randomUrl);

    await this.turnoverInput.fill(company.turnover);
    await this.purposeOfLoanDropdown.waitFor({ state: 'visible' });
    await this.purposeOfLoanDropdown.click({force:true});
    const loanPurposes = ['Inventory', 'Marketing'];
    const randomPurpose = loanPurposes[Math.floor(Math.random() * loanPurposes.length)];
    await this.page.getByRole('option', { name: randomPurpose }).click();
    await this.borrowAmountInput.fill(company.borrowAmount);
    await this.companyContinueButton.click();
  }

  /**
   * Clears and fills the lastName field with a random person name.
   * Waits for the field to be visible before filling.
   */
  async fillRandomLastName() {
    // Wait for the lastName input to be visible (page appears after ~5 seconds)
    await expect(this.lastNameInput).toBeVisible({ timeout: 10000 });
    // Clear the existing value
    await this.lastNameInput.clear();
    // Generate and fill with a random last name
    const randomLastName = this._generateRandomLastName();
    await this.lastNameInput.fill(randomLastName);
    return randomLastName; // Return the name in case it's needed for verification
  }

  /**
   * Uploads a file using the upload button.
   * @param {string} filePath - Path to the file to upload (relative to project root)
   */
  async uploadFileandSubmitReferral(filePath) {
    // Wait for the upload button to be visible and stable
    await this.uploadButton.waitFor({ state: 'visible' });
    
    // Scroll the upload button into view to prevent scrolling issues
    await this.uploadButton.scrollIntoViewIfNeeded();
    
    // Wait a moment for any animations to settle
    await this.page.waitForTimeout(500);
    
    // Use setInputFiles directly on the upload button instead of clicking
    await this.uploadButton.setInputFiles(filePath);
    // Wait for the upload to process
    await this.page.waitForTimeout(2000);

    await this.submitReferralBtn.click();
  }
}

module.exports = { ClientDetailsPage };

