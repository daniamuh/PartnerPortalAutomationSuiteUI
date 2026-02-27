const { expect } = require('@playwright/test');

class DashboardPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.referClientButton = page.getByRole('button', { name: 'Refer a Client' });
    this.referralsButton = page.getByRole('button', { name: 'Referrals' }).filter({ hasText: 'Referrals' });

    // --- ⭐ NEW LOCATORS ADDED HERE ⭐ ---
    // Get the first row in the grid/table
    this.firstRow = page.getByRole('row').first();
    
    // Find the *last* button within that row.
    // Based on your HTML, the "View insights" button is first, and the "three-dots" menu button is last.
    //this.firstRowActionsButton = this.firstRow.getByRole('button').last();
    
    // Selector for button in the last <td> of the first <tr> in table with class 'e-table'
    // Option 1: Using CSS selector (most specific)
    this.firstRowLastCellButton = page.locator('.e-table tr:first-child td:last-child button');
    
    // Option 2: Using Playwright locator chaining (more readable)
    this.firstRowLastCellButtonAlt = page.locator('.e-table').locator('tr').first().locator('td').last().locator('button');
    
    // Selector for menu item with class 'e-menu-item'
    this.menuItem = page.locator('.e-menu-item');
    
    // Selector for the table container (use second table - nth(1) is 0-indexed)
    this.table = page.locator('.e-table').nth(1);
    
    // Selector for user profile div using stable classes
    // Using combination of classes: w-10, h-10, cursor-pointer, and rounded-[32px]
    // Avoiding the dynamic text content (MD) which changes based on logged-in user
    this.userProfileDiv = page.locator('div.w-10.h-10.rounded-\\[32px\\].cursor-pointer');
    
    // Selector for organization selector input
    this.organizationSelectorInput = page.locator('#organization-selector');
  }

  /**
   * Clicks the 'Referrals' button in the navigation sidebar.
   */
  async clickReferrals() {
    await expect(this.referralsButton).toBeVisible();
    await this.referralsButton.click();
  }

  /**
   * Clicks the 'Refer a Client' button to start the referral flow.
   */
  async clickReferClient() {
    await expect(this.referClientButton).toBeVisible();
    await this.referClientButton.click();
  }

  
  /**
   * Clicks the button in the last <td> of the first <tr> in the table.
   */
  async clickFirstRowLastCellButton() {
    await expect(this.firstRowLastCellButton).toBeVisible();
    await this.firstRowLastCellButton.click();
  }

  /**
   * Clicks on the menu item with class 'e-menu-item'.
   * Use this after clicking the button to open the menu.
   * Scrolls the table to the right if needed to make the menu item visible.
   */
  async clickMenuItem() {
    // Scroll the table to the right to make the menu item visible
    await this.table.scrollIntoViewIfNeeded();
    
    // Try to scroll the table container horizontally to the right
    const tableElement = this.table;
    await tableElement.evaluate((element) => {
      // Scroll to the right (scrollLeft to maximum)
      element.scrollLeft = element.scrollWidth;
    });
    
    // Wait a bit for the scroll to complete
    await this.page.waitForTimeout(300);
    
    // Now check for menu item visibility (use first menu item)
    await expect(this.menuItem.first()).toBeVisible({ timeout: 10000 });
    await this.menuItem.first().click();
  }

  /**
   * Clicks on the user profile div.
   * Uses class-based locators to avoid dependency on dynamic text content.
   */
  async clickUserProfile() {
    await expect(this.userProfileDiv).toBeVisible();
    await this.userProfileDiv.click();
  }

  /**
   * Clicks on the organization selector input.
   */
  async clickOrganizationSelector() {
    await expect(this.organizationSelectorInput).toBeVisible({ timeout: 10000 });
    await this.organizationSelectorInput.click({ force: true });
  }
}

module.exports = { DashboardPage };