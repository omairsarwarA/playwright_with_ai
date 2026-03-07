import { chromium, expect } from '@playwright/test';

async function globalSetup(config) {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    const inputElement = page.getByRole('textbox', { name: 'Username', exact: true });
    await inputElement.fill('Admin');
    const passwordField = page.getByRole('textbox', { name: 'Password', exact: true });
    await passwordField.fill('admin123');
    const loginButton = page.getByRole('button', { name: 'Login', exact: true });
    await loginButton.click();

    await page.waitForURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    const dashboardHeading = page.getByRole('heading', { name: 'Dashboard', exact: true, level: 6 });
    const text = await dashboardHeading.textContent();
    await expect(text).toBe('Dashboard');

    await page.context().storageState({ path: 'auth/admin.json' });

    await browser.close();
}

export default globalSetup;
