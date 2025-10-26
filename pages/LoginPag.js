const { expect } = require('@playwright/test');

class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('[name="email"]');
    this.passwordInput = page.locator('[name="password"]');
    this.submitButton = page.locator('[type="submit"]');
  }

  /**
   * Navigates to the sign-in page.
   */
  async goto() {
    await this.page.goto('https://dev-next.getmejuice.com/sign-in');
  }

  /**
   * Verifies that the page title is correct.
   */
  async verifyTitle() {
    await expect(this.emailInput).toBeVisible(); // Wait for an element to ensure the page is loaded
    await expect(this.page).toHaveTitle('Juice Partner Portal');
  }

  /**
   * Logs into the application with the provided credentials.
   * @param {string} email - The user's email address.
   * @param {string} password - The user's password.
   */
  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}

module.exports = { LoginPage };
