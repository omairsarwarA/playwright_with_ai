import { test, expect } from '@playwright/test';


test('check alert', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept()
    });
    await page.getByRole('button', { name: 'Alert', exact: true }).click();


});

test('alert', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');


    page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    })
    const clickForJsAlertButton = page.getByRole('button', { name: 'Click for JS Alert', exact: true });
    await clickForJsAlertButton.click();
});

test.only('alert-2', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');


    page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    })
    const clickForJsConfirmButton = page.getByRole('button', { name: 'Click for JS Confirm', exact: true });
    await clickForJsConfirmButton.click();
})