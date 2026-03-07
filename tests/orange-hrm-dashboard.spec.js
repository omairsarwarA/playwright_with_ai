import { test } from '@playwright/test';

test.use({ storageState: 'auth/admin.json' });

test('Open Dashboard with Session', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    const mandaUserText = page.getByText('manda user', { exact: true });
    const text = await mandaUserText.click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();
});

