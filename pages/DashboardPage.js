const { expect } = require('@playwright/test');

class DashboardPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.referClientButton = page.getByRole('button', { name: 'Refer a Client' });
  }

  /**
   * Clicks the 'Refer a Client' button to start the referral flow.
   */
  async clickReferClient() {
    await expect(this.referClientButton).toBeVisible();
    await this.referClientButton.click();
  }
}

module.exports = { DashboardPage };
