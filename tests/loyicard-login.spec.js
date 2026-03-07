// tests/loyicard-login.spec.js
// Test: LoyiCard Login - Happy Path

import { test, expect } from '@playwright/test';

test.describe('LoyiCard Login', () => {
  test('Login with valid credentials and verify dashboard/welcome', async ({ page }) => {
    // Test credentials (provided)
    const email = 'm.awais.qa@gmail.com';
    const password = '@321Awais@';

    // 1) Navigate to the login page
    await page.goto('https://sandbox.loyicard.com/en/login');

    // 2) Fill Email
    // Try common email input selectors (input[type="email"], name attributes, or placeholder)
    const emailLocator = page.locator('input[type="email"], input[name="email"], input#email, input[placeholder*="Email"]');
    await expect(emailLocator.first()).toBeVisible({ timeout: 5000 });
    await emailLocator.first().fill(email);

    // 3) Fill Password
    const passwordLocator = page.locator('input[type="password"], input[name="password"], input#password, input[placeholder*="Password"]');
    await expect(passwordLocator.first()).toBeVisible({ timeout: 5000 });
    await passwordLocator.first().fill(password);

    // 4) Click Login button
    // Prefer role-based lookup for accessibility; fallback to submit button
    const loginButton = page.getByRole('button', { name: /login|sign in/i }).first();
    if (await loginButton.count() > 0) {
      await loginButton.click();
    } else {
      // fallback to any submit button
      await page.locator('button[type="submit"]').first().click();
    }

    // 5) Verify successful login by either:
    //    - being redirected away from the login URL, or
    //    - seeing a dashboard/welcome message on the page

    let loggedIn = false;

    // Try waiting for URL to change (no longer contains '/login')
    try {
      await page.waitForURL((url) => !url.toString().includes('/login'), { timeout: 8000 });
      loggedIn = true;
    } catch {
      // ignore timeout here; try alternative checks below
    }

    // If URL didn't change, look for common success indicators
    if (!loggedIn) {
      const welcomeLocator = page.locator('text=Welcome', { exact: false });
      const dashboardLocator = page.locator('text=Dashboard', { exact: false });

      try {
        await expect(welcomeLocator).toBeVisible({ timeout: 8000 });
        loggedIn = true;
      } catch {
        try {
          await expect(dashboardLocator).toBeVisible({ timeout: 8000 });
          loggedIn = true;
        } catch {
          // still not detected
        }
      }
    }

    // Final assertion: test should have detected a successful login
    expect(loggedIn, 'Expected to be logged in after submitting valid credentials').toBeTruthy();

    // Optional debug output - logs the current URL for inspection
    console.log('Post-login URL:', page.url());
  });
});
