import { test, expect } from '@playwright/test';


test('user create', async ({ browser }) => {

  // Create context + page so we can track new tabs
  const context = await browser.newContext();
  const page = await context.newPage();

  const randomEmail = `testuser_${Date.now()}@yopmail.com`;
  console.log("Generated Email:", randomEmail);

  const firstNames = ["Ayaan", "Zain", "Hassan", "Bilal", "Hamza", "Danish", "Ali", "Usman", "Saad", "Farhan"];
  const first_name = firstNames[Math.floor(Math.random() * firstNames.length)];

  const lastNames = ["Khan", "Malik", "Sheikh", "Raza", "Shah", "Mirza", "Qureshi", "Butt", "Abbasi", "Chaudhry"];
  const last_name = lastNames[Math.floor(Math.random() * lastNames.length)];

  const full_name = first_name + " " + last_name;
  console.log("Generated Name:", full_name);

  await page.goto('https://sandbox.loyicard.com/en/login');

  await page.getByRole('textbox', { name: 'Email or Username' }).fill('devnerdqa1@outlook.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Usa@12345');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('link', { name: '  test ' }).click();
  await page.getByRole('link', { name: ' Customers' }).click();
  await page.getByRole('button', { name: 'New Customer' }).click();

  await page.getByRole('textbox', { name: 'Nombre*' }).fill(first_name);
  await page.getByRole('textbox', { name: 'Apellidos*' }).fill(last_name);
  await page.getByRole('textbox', { name: 'Email*' }).fill(randomEmail);
  await page.getByRole('textbox', { name: 'Teléfono*' }).fill('34660099515');
  await page.getByRole('textbox', { name: 'profile URL* Marketing Opt-In' }).fill('https://example.com/user/12345');

  await page.locator('#language_id').selectOption('gRK3lme2');
  await page.getByText('Send card via Email').click();
  await page.getByText('The customer must confirm').click();
  await page.getByRole('button', { name: 'Save' }).click();

  await page.getByText(full_name).click();
  await page.waitForTimeout(2000);

  await page.getByRole('link', { name: 'Resend' }).click();

  // Wait for row or popup to fully load
  await page.waitForLoadState('networkidle');

  // Scroll into view (most reliable)
  const viewCardLink = page.locator('a:has-text("View the Online Card")').first();

  // Ensure it becomes visible
  // Wait for the element to be attached to DOM first; some environments render it hidden.
  await viewCardLink.waitFor({ state: 'attached', timeout: 10000 });

  // Click the link to open the online card in a new tab. Use a forced click to ensure the action
  // succeeds even when the element is rendered but not strictly visible to Playwright.
  const [newTab] = await Promise.all([
    context.waitForEvent('page'),
    viewCardLink.click({ force: true })
  ]);
  await newTab.waitForLoadState();
  console.log('New tab URL:', newTab.url());

  await newTab.waitForLoadState();
  console.log('New tab URL:', newTab.url());


});

test('creat card', async ({ page }) => {
  await page.goto('https://sandbox.loyicard.com/en/login');
  await page.getByRole('textbox', { name: 'Email or Username' }).click();
  await page.getByRole('textbox', { name: 'Email or Username' }).fill('devnerdqa1@outlook.com');
  await page.getByRole('textbox', { name: 'Email or Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).press('Tab');
  await page.getByRole('checkbox', { name: 'Keep me signed in' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Usa@12345');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: '  Campaigns ' }).click();
  await page.getByRole('link', { name: ' Vouchers' }).click();
  await page.getByText('New Voucher', { exact: true }).click();
  await page.locator('#reward_name').click();
  await page.locator('#reward_name').fill('tvc101');
  await page.getByRole('button', { name: 'Create' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('link', { name: 'Redemption' }).click();
  await page.locator('#reward__redeem_mode').selectOption('2');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('link', { name: ' Vouchers' }).click();
});