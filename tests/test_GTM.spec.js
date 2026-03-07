import { test, expect } from '@playwright/test';

test('registration without captcha (mocked)', async ({ page }) => {

  // 1. MOCK CAPTCHA VERIFY REQUEST
  await page.route("**/challenge-platform/**", async route => {
    await route.fulfill({
      status: 200,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        success: true
      })
    });
  });

  // 2. NAVIGATE TO PAGE
  await page.goto('https://www.germedusa.com/register');

  // 3. FILL FORM
  await page.getByRole('textbox', { name: 'First Name' }).fill('Jack');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Reacher');
  await page.getByRole('textbox', { name: 'E-mail Address' }).fill('jackreacher@yopmail.com');
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('Usa@12345');
  await page.getByRole('textbox', { name: 'Password Confirmation' }).fill('Usa@12345');

  // 4. SUBMIT
  await page.getByRole('button', { name: 'Register' }).click();

  // 5. ASSERTIONS (optional)
  await expect(page).toHaveURL(/.*register.*/);
});
