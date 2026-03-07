// loyalty-points.spec.js
// Playwright test suite for https://sandbox.loyicard.com/en/rprg/points/VomNaJK4#program
// Covers login, UI checks, positive and negative test cases.

const { test, expect } = require('@playwright/test');

// Reusable login function
async function login(page) {
    await page.goto('https://sandbox.loyicard.com/en/login');
    await page.fill('input[name="email"]', 'devnerdqa1@outlook.com');
    await page.fill('input[name="password"]', 'Usa@12345');
    await Promise.all([
        page.waitForNavigation({ url: '**/dashboard**' }),
        page.click('button:has-text("Login")'),
    ]);
}

test.describe('Loyalty Points Page', () => {
    test.beforeEach(async ({ page }) => {
        await login(page);
        // Directly navigate to the points program page after login
        await page.goto('https://sandbox.loyicard.com/en/rprg/points/VomNaJK4#program');
        await expect(page).toHaveURL(/.*\/rprg\/points\/VomNaJK4/);
    });

    // Positive test: UI elements are visible and functional
    test('UI elements are displayed correctly', async ({ page }) => {
        // Header
        await expect(page.locator('h1')).toContainText('Loyalty Points');
        // Points balance
        const points = page.locator('[data-test-id="points-balance"]');
        await expect(points).toBeVisible();
        await expect(points).toHaveText(/\d+/);
        // Redeem button should be enabled when points > 0
        const redeemBtn = page.locator('button:has-text("Redeem")');
        await expect(redeemBtn).toBeEnabled();
    });

    // Positive test: Successful redemption flow
    test('User can redeem points successfully', async ({ page }) => {
        const redeemBtn = page.locator('button:has-text("Redeem")');
        await redeemBtn.click();
        // Confirmation modal appears
        const modal = page.locator('[role="dialog"]');
        await expect(modal).toBeVisible();
        await modal.locator('button:has-text("Confirm")').click();
        // Success toast/message
        const toast = page.locator('.toast-success');
        await expect(toast).toContainText('Redemption successful');
        // Points balance should decrease
        const pointsAfter = await page.locator('[data-test-id="points-balance"]').innerText();
        expect(parseInt(pointsAfter)).toBeLessThan(parseInt(await page.locator('[data-test-id="points-balance"]').innerText()));
    });

    // Negative test: Attempt redemption with insufficient points
    test('Redemption fails when points are insufficient', async ({ page }) => {
        // Simulate low points by navigating to a test query param (if supported) or skip if not possible.
        // Assuming the page shows a disabled button when points < required.
        const points = await page.locator('[data-test-id="points-balance"]').innerText();
        if (parseInt(points) < 100) { // assuming 100 points needed
            const redeemBtn = page.locator('button:has-text("Redeem")');
            await expect(redeemBtn).toBeDisabled();
        } else {
            // Force a low‑balance scenario via API (optional) – skip if not available.
            test.skip(true, 'Cannot force low balance in this environment');
        }
    });

    // Negative test: Invalid login credentials
    test('Login fails with wrong credentials', async ({ page }) => {
        await page.goto('https://sandbox.loyicard.com/en/login');
        await page.fill('input[name="email"]', 'wrong@example.com');
        await page.fill('input[name="password"]', 'WrongPass123');
        await page.click('button:has-text("Login")');
        const errorMsg = page.locator('.error-message');
        await expect(errorMsg).toContainText('Invalid email or password');
    });

    // Negative test: UI elements missing (regression guard)
    test('Critical UI components exist', async ({ page }) => {
        const requiredSelectors = [
            'h1',
            '[data-test-id="points-balance"]',
            'button:has-text("Redeem")',
            '.program-details',
        ];
        for (const sel of requiredSelectors) {
            await expect(page.locator(sel)).toBeVisible();
        }
    });
});
