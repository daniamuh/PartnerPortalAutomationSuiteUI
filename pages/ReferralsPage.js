const { expect } = require('@playwright/test');

class ReferralsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.referClientButton = page.getByRole('button', { name: 'Refer a Client' });
    
    // Selector for organization selector input
    this.organizationSelectorInput = page.locator('#organization-selector');
  }

  /**
   * Clicks the 'Refer a Client' button to start the referral flow.
   */
  async clickReferClient() {
    await expect(this.referClientButton).toBeVisible();
    await this.referClientButton.click();
  }

  /**
   * Clicks on the organization selector input.
   */
  async clickOrganizationSelector() {
    await expect(this.organizationSelectorInput).toBeVisible({ timeout: 10000 });
    await this.organizationSelectorInput.click({ force: true });
  }

  /**
   * Waits for the organization dropdown list to appear.
   * Excludes context menus (which have class 'e-contextmenu').
   * @returns {Promise<import('@playwright/test').Locator>} The dropdown list locator
   */
  async waitForOrganizationDropdown() {
    const dropdownList = this.page.locator('ul:not(.e-contextmenu)').filter({ has: this.page.locator('li') }).first();
    await expect(dropdownList).toBeVisible({ timeout: 10000 });
    return dropdownList;
  }

  /**
   * Selects a random organization from the dropdown list.
   * @returns {Promise<string>} The text of the selected organization (trimmed)
   */
  async selectRandomOrganization() {
    // Wait for the dropdown to appear
    const dropdownList = await this.waitForOrganizationDropdown();
    
    // Get all <li> elements from the specific dropdown we found
    const listItems = dropdownList.locator('li');
    const count = await listItems.count();
    
    // Ensure we have at least one item
    expect(count).toBeGreaterThan(0);
    
    // Select a random <li> from the list
    const randomIndex = Math.floor(Math.random() * count);
    const selectedListItem = listItems.nth(randomIndex);
    
    // Get the text of the selected <li>
    const selectedText = await selectedListItem.textContent();
    const trimmedSelectedText = selectedText.trim();
    console.log('Selected organization:', trimmedSelectedText);
    
    // Click on the selected <li>
    await selectedListItem.click();
    
    // Wait for the dropdown to close and the UI to update
    await this.page.waitForTimeout(500);
    
    return trimmedSelectedText;
  }

  /**
   * Finds the span with the specific class that displays the selected organization text.
   * Uses the class: font-semibold text-[var(--neutral-theme-800-0)]
   * @returns {Promise<import('@playwright/test').Locator>} The organization span locator
   */
  async findOrganizationSpan() {
    // Find span with font-semibold class and check if it has the text color class
    const allSpans = this.page.locator('span.font-semibold');
    const spanCount = await allSpans.count();
    
    let organizationSpan = null;
    for (let i = 0; i < spanCount; i++) {
      const span = allSpans.nth(i);
      const className = await span.getAttribute('class');
      if (className && className.includes('text-[var(--neutral-theme-800-0)]')) {
        organizationSpan = span;
        break;
      }
    }
    
    // Ensure we found the span
    expect(organizationSpan).not.toBeNull();
    
    return organizationSpan;
  }

  /**
   * Verifies that the selected organization text appears in the span with the specific class.
   * @param {string} selectedOrganizationText - The text of the selected organization
   * @returns {Promise<boolean>} True if the texts match, false otherwise
   */
  async verifySelectedOrganizationInSpan(selectedOrganizationText) {
    // Wait for the dropdown to close and the span to update
    await this.page.waitForTimeout(500);
    
    // Find the span with the specific class
    const organizationSpan = await this.findOrganizationSpan();
    
    // Verify that the span is visible and its text exactly matches the selected <li> text
    await expect(organizationSpan).toBeVisible({ timeout: 10000 });
    const spanText = await organizationSpan.textContent();
    const trimmedSpanText = spanText.trim();
    console.log('Span text:', trimmedSpanText);
    
    if (trimmedSpanText === selectedOrganizationText) {
      console.log('Organization selected successfully');
      return true;
    } else {
      console.log('Organization selection failed');
      return false;
    }
  }

  /**
   * Complete flow: Selects a random organization and verifies it appears in the span.
   * @returns {Promise<boolean>} True if selection and verification succeed, false otherwise
   */
  async selectRandomOrganizationAndVerify() {
    // Click on the organization selector
    await this.clickOrganizationSelector();
    
    // Select a random organization
    const selectedText = await this.selectRandomOrganization();
    
    // Verify the selected organization appears in the span
    const isVerified = await this.verifySelectedOrganizationInSpan(selectedText);
    
    return isVerified;
  }
}

module.exports = { ReferralsPage };

