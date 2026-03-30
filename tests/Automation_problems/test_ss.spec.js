import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.thecaremd.com/';

test('take screenshot', async ({ page }) => {

    await page.goto(BASE_URL);
    await page.waitForLoadState('domcontentloaded');
    await page.screenshot({ path: 'homepage_screenshot.png', fullPage: true });

    if (await page.getByText('GET $5 OFFON YOUR FIRST VISIT WITH OURMOBILE APP!D').isVisible()) {
        const closeButton = page.getByRole('button', { name: 'Close', exact: true });
        await closeButton.click();
    }
    await page.screenshot({ path: 'homepage_screenshot.png', fullPage: true });

});