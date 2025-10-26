import { test, expect } from '@playwright/test';

test('Login', async ({ page }) => {
  await page.goto('https://dev-next.getmejuice.com/sign-in');

  // 1. Wait for a reliable element on the page to be visible first.
  const emailInput = page.locator('[name="email"]');
  await expect(emailInput).toBeVisible();

  // 2. NOW, check the title. By this point, it will have been set correctly.
  await expect(page).toHaveTitle('Juice Partner Portal');

  // Continue with the rest of your test
  await emailInput.fill('danial332929@gmail.com');

  const password = page.locator('[name="password"]');
  await password.fill('trapsoft4');

  const submitButton = page.locator('[type="submit"]');

  await submitButton.click(); 


  const referButton = page.getByRole('button', { name: 'Refer a Client' })
  //await expect(page).toHaveURL('https://dev-next.getmejuice.com/partner/dashboard/home')



  //const referButton = page.getByRole('button', { name: 'Refer a Client' }).isVisible();
  expect(referButton).toBeVisible()
  await referButton.click();

  const firstname= page.locator('[name="firstName"]')

  await firstname.fill('Sanity')

  const lastname= page.locator('[name="lastName"]')

  await lastname.fill('Automation')

  const phoneInput = page.locator('[type="tel"]');

  await expect(phoneInput).toBeVisible();

  await phoneInput.clear()
  await phoneInput.type('3453457969');

  const timestamp = Date.now();
  const randomEmail = `testuser_${timestamp}@example.com`;

  const emailInputRefer = page.locator('[name="email"]');

  
  await emailInputRefer.fill(randomEmail);

  await expect(emailInput).toHaveValue(randomEmail);

  const termsCheckbox = page.locator('[name="agreeToTerms"][type="checkbox"]');

  await termsCheckbox.check();

  const continueButton = page.getByRole('button', { name: 'Continue' })

  await continueButton.click();


  const companyInput = page.locator('#company');

  await companyInput.type('Pak');

  //const responsePromise = page.waitForResponse('**/api/partners/company-info-autocomplete');
  // 3. Wait for the API call to complete.
  //const response = await responsePromise;
  
  // 4. (Recommended) Confirm the API call was successful.
 // expect(response.status()).toBe(200);
  const firstOption = page.getByRole('option').first();
  await firstOption.click();

  // 3. Click the first option. Playwright will automatically wait for it
  //    to appear before clicking.
  await firstOption.click();
  const randomUrl = `https://www.test-site-${timestamp}.com`;
  console.log(`Generated URL: ${randomUrl}`); 
  const websiteInput = page.getByRole('textbox', { name: 'Website' });
  await websiteInput.fill(randomUrl);
  await page.pause();


});