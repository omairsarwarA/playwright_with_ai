import { test, expect } from '@playwright/test';

const toRgb = (hex) => {
  const cleaned = hex.replace('#', '');
  const num = parseInt(cleaned, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgb(${r}, ${g}, ${b})`;
};

const primary = '#A3242C';
const primaryHover = '#E9343F';
const secondary = '#A8BAC7';
const iconColor = '#698294';
const footerColor = '#34414A';

async function getComputedColor(page, selector, pseudo = null) {
  return page.evaluate(
    ({ selector, pseudo }) => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const style = window.getComputedStyle(el, pseudo);
      return style && style.backgroundColor ? style.backgroundColor : null;
    },
    { selector, pseudo }
  );
}

test('verify website colors and text constraints', async ({ page }) => {
  await page.goto('https://troxis-dev.ourlocalserver.com/', { waitUntil: 'load' });

  // login
  const emailInput = page.locator('[type="email"], input[name*="email"], input[id*="email"], input[placeholder*="Email"], input[placeholder*="email"]');
  const passwordInput = page.locator('[type="password"], input[name*="password"], input[id*="password"], input[placeholder*="Password"], input[placeholder*="password"]');

  await expect(emailInput.first()).toBeVisible({ timeout: 15000 });
  await emailInput.first().fill('dev@vertexitsystems.com');
  await passwordInput.first().fill('password123');

  const submitButton = page.getByRole('button', { name: /submit/i });
  if (await submitButton.count()) {
    await submitButton.first().click();
  } else {
    await page.keyboard.press('Enter');
  }

  await page.waitForTimeout(3000);

  // ensure page loaded and not showing vertex text (case-insensitive)
  const bodyText = await page.textContent('body');
  expect(bodyText.toLowerCase()).not.toContain('vertex');

  // Verify colors
  const toast = await page.locator('body').first();
  expect(toast).toBeTruthy();

  const buttons = await page.locator('button').all();
  let primaryBtn = null;
  let secondaryBtn = null;
  for (const btn of buttons) {
    const label = (await btn.textContent() || '').trim().toLowerCase();
    if (label === 'submit' || label === 'save' || label === 'update') {
      primaryBtn = btn;
    }
    if (label === 'cancel') {
      secondaryBtn = btn;
    }
  }

  expect(primaryBtn).not.toBeNull();
  expect(secondaryBtn).not.toBeNull();

  const primaryBg = await primaryBtn.evaluate((e) => getComputedStyle(e).backgroundColor);
  expect(primaryBg).toBe(toRgb(primary));

  await primaryBtn.hover();
  const primaryHoverBg = await primaryBtn.evaluate((e) => getComputedStyle(e).backgroundColor);
  expect(primaryHoverBg).toBe(toRgb(primaryHover));

  const secondaryBg = await secondaryBtn.evaluate((e) => getComputedStyle(e).backgroundColor);
  expect(secondaryBg).toBe(toRgb(secondary));

  // Footer color
  const footer = await page.locator('footer').first();
  expect(footer).toBeVisible();
  const footerBg = await footer.evaluate((e) => getComputedStyle(e).backgroundColor);
  expect(footerBg).toBe(toRgb(footerColor));

  // Icon color check: find an icon or svg
  const icon = await page.locator('svg, i, .icon').first();
  expect(icon).toBeVisible();
  const iconColorValue = await icon.evaluate((e) => getComputedStyle(e).color);
  expect(iconColorValue).toBe(toRgb(iconColor));
});
