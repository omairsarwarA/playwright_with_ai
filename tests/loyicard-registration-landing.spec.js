// spec: tests/loyicard-registration-landing_test_plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Registration Landing', () => {
  test('Registration Landing Popup - submit registration form', async ({ page }) => {
    // 1. Go to https://sandbox.loyicard.com/en/login
    await page.goto('https://sandbox.loyicard.com/en/login');

    // 2. Enter email/username and password, then click Login
    // Step comment: Fill credentials and submit
    await page.getByRole('textbox', { name: 'Email or Username' }).click();
    await page.getByRole('textbox', { name: 'Email or Username' }).fill('devnerdqa1@outlook.com');
    await page.getByRole('textbox', { name: 'Email or Username' }).press('Tab');
    await page.getByRole('textbox', { name: 'Password' }).fill('Usa@12345');
    await page.getByRole('button', { name: 'Login' }).click();

    // 3. Click My Cards link
    // Step comment: navigate to My Cards
    await expect(page.getByRole('link', { name: /My Cards/ })).toBeVisible();
    await page.getByRole('link', { name: /My Cards/ }).click();

    // 4. Open the Action menu for a card and select 'Registration Landing'
    // Step comment: open action menu and choose registration landing
    await expect(page.getByRole('button', { name: /Action/ })).toBeVisible();
    await page.getByRole('button', { name: /Action/ }).click();
    await expect(page.getByLabel('Action')).toBeVisible();
    // Attach popup listener before clicking the menu item that opens it.
    let popup = null;
    try {
      const popupWait = page.waitForEvent('popup', { timeout: 5000 });
      await page.getByLabel('Action').getByRole('link', { name: /Registration Landing/ }).click();
      // Some UIs require clicking an 'Open' link after selecting the menu — try that as well.
      const openLink = page.getByRole('link', { name: /Open/ });
      if (await openLink.count() > 0) {
        await openLink.first().click();
      }
      popup = await popupWait;
    } catch (e) {
      // Popup did not open within timeout; maybe the link navigated in the same page.
      popup = null;
    }
    // If popup isn't opened, continue using the main page as a fallback.
    const targetPage = popup || page;

    // Helper: try multiple label options for a textbox and fill the first found
    async function fillTextboxWithLabels(pageLike, labels, value) {
      for (const lbl of labels) {
        const locator = pageLike.getByRole('textbox', { name: lbl });
        if (await locator.count() > 0) {
          await locator.first().click();
          await locator.first().fill(value);
          return true;
        }
      }
      // First try: find a form that contains one of the labels and fill its first visible input
      for (const lbl of labels) {
        const formWithLabel = pageLike.locator('form', { hasText: lbl });
        if (await formWithLabel.count() > 0) {
          const inputInForm = formWithLabel.locator('input[type="text"]');
          for (let i = 0; i < await inputInForm.count(); i++) {
            const candidate = inputInForm.nth(i);
            if (await candidate.isVisible()) {
              await candidate.click();
              await candidate.fill(value);
              return true;
            }
          }
        }
      }
      // Fallback: prefer inputs inside a dialog/main before global inputs
      const candidateSelectors = [
        'div[role="dialog"] input[type="text"]',
        'main input[type="text"]',
        'input[type="text"]'
      ];
      for (const sel of candidateSelectors) {
        const loc = pageLike.locator(sel);
        const count = await loc.count();
        for (let i = 0; i < count; i++) {
          const candidate = loc.nth(i);
          if (await candidate.isVisible()) {
            await candidate.click();
            await candidate.fill(value);
            return true;
          }
        }
      }
      return false;
    }

    // 6. Fill first name
    await fillTextboxWithLabels(targetPage, ['Nombre *', 'Nombre', 'First name', 'Name'], 'Omair jee');

    // 7. Fill last name
    await fillTextboxWithLabels(targetPage, ['Apellidos *', 'Apellidos', 'Last name', 'Surname'], 'khan');

    // 8. Fill email
    await fillTextboxWithLabels(targetPage, ['Email *', 'Email', 'Correo electrónico'], 'omairjeekhan@yopmail.com');

    // 9. Open country combobox and select 'Pakistan (‫پاکستان‬‎)'
    const countryCombobox = targetPage.getByRole('combobox');
    if (await countryCombobox.count() > 0) {
      await countryCombobox.first().click();
      const pak = targetPage.getByText('Pakistan (‫پاکستان‬‎)');
      if (await pak.count() > 0) {
        await pak.first().click();
      }
    }

    // 10. Fill phone
    await fillTextboxWithLabels(targetPage, ['Teléfono *', 'Telefono *', 'Phone', 'Teléfono'], '090078601');

    // 11. Click the consent checkbox or label
    const consentCandidates = [
      targetPage.getByText('I have read and agree to the'),
      targetPage.getByText('He leído y acepto'),
      targetPage.getByLabel('I have read and agree to the')
    ];
    for (const c of consentCandidates) {
      if (c && (await c.count()) > 0) {
        await c.first().click();
        break;
      }
    }

    // 12. Click 'OK' if present
    const okBtn = targetPage.getByRole('button', { name: 'OK' });
    if (await okBtn.count() > 0) await okBtn.first().click();

    // 13. Click 'Registrarse'
    const regBtn = targetPage.getByRole('button', { name: /Registrarse|Register/ });
    await expect(regBtn).toBeVisible();
    await regBtn.click();

    // 14. Verify navigation or landing URL
    await targetPage.waitForLoadState();
    const finalUrl = targetPage.url();
    // Accept either the short landing `/en/p/<id>` or the edit landing `/en/edit-card-registration/<id>`
    expect(finalUrl).toMatch(/\/en\/(p\/[A-Za-z0-9_-]+|edit-card-registration\/[A-Za-z0-9_-]+)/);
  });
});
