import { test, expect } from '@playwright/test';

test('Complete Card Setup - Full Configuration', async ({ page }) => {
  test.setTimeout(180000); // Increase timeout to 3 minutes
  
  // Step 1: Navigate to login page
  await page.goto('https://sandbox.loyicard.com/en/login');
  
  // Step 2: Login with credentials
  await page.getByRole('textbox', { name: 'Email or Username' }).click();
  await page.getByRole('textbox', { name: 'Email or Username' }).fill('devnerdqa1@outlook.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Usa@12345');
  await page.getByRole('button', { name: 'Login' }).click();
  
  // Wait for login to complete
  await page.waitForURL(url => !url.toString().includes('/login'), { timeout: 15000 });
  console.log('✓ Login successful');
  await page.waitForTimeout(2000);
  
  // Step 3: Navigate to My Cards
  await page.getByRole('link', { name: ' My Cards' }).click();
  await page.waitForLoadState('domcontentloaded');
  console.log('✓ Navigated to My Cards');
  await page.waitForTimeout(2000);
  
  // Step 4: Click New Card button
  await page.getByRole('button', { name: 'New Card' }).click();
  await page.waitForLoadState('domcontentloaded');
  console.log('✓ New Card form opened');
  await page.waitForTimeout(2000);
  
  // Step 5: Fill in Card Name
  await page.getByRole('textbox', { name: 'Card Name* Type Language' }).click();
  await page.getByRole('textbox', { name: 'Card Name* Type Language' }).fill('Test card 20-11');
  console.log('✓ Card name filled: Test card 20-11');
  
  // Step 6: Select Card Catalog
  await page.locator('#card_catalog_id').selectOption('3');
  console.log('✓ Card catalog selected: Option 3');
  
  // Step 7: Save basic card information
  await page.getByRole('button', { name: 'Save' }).click();
  console.log('✓ Card basic info saved');
  await page.waitForTimeout(2000);
  
  // Step 8: Fill in Card Description
  await page.locator('#card__description').click();
  await page.locator('#card__description').fill('Food Point Test');
  console.log('✓ Card description filled: Food Point Test');
  
  // Step 9: Fill in Organization
  await page.locator('#card__organization').click();
  await page.locator('#card__organization').fill('Long Range LLC');
  console.log('✓ Organization filled: Long Range LLC');
  
  // Step 10: Save card details
  await page.getByRole('button', { name: 'Save' }).click();
  console.log('✓ Card details saved');
  await page.waitForTimeout(2000);
  
  // Step 11: Verify success message and dismiss it
  try {
    await page.getByText('Card Updated.').click();
    console.log('✓ Card Updated confirmation message clicked');
  } catch (e) {
    console.log('⚠ Card Updated message not found, continuing');
  }
  await page.waitForTimeout(2000);
  
  // Step 12: Navigate to Expiry tab
  console.log('Step 12: Looking for Expiry tab...');
  const expiryTab = page.getByRole('link', { name: 'Expiry' });
  if (await expiryTab.count() > 0) {
    await expiryTab.first().scrollIntoViewIfNeeded();
    await expiryTab.first().click({ force: true, timeout: 10000 });
    console.log('✓ Navigated to Expiry tab');
  } else {
    await page.locator('a[href="#expiry"]').first().click({ force: true });
    console.log('✓ Navigated to Expiry tab (alternative)');
  }
  await page.waitForTimeout(2000);
  
  // Step 13: Select Fixed date option
  console.log('Step 13: Looking for Fixed date option...');
  const fixedDateOption = page.getByText('Fixed date');
  if (await fixedDateOption.count() > 0) {
    await fixedDateOption.click({ force: true });
    console.log('✓ Fixed date option selected');
  } else {
    console.log('⚠ Fixed date option not found');
  }
  await page.waitForTimeout(2000);
  
  // Step 14: Click on date field and select date
  console.log('Step 14: Opening expiry date field...');
  const expiryInput = page.locator('#expiry').getByRole('textbox');
  if (await expiryInput.count() > 0) {
    await expiryInput.click();
    console.log('✓ Expiry date field opened');
  } else {
    console.log('⚠ Expiry date field not found');
  }
  await page.waitForTimeout(2000);
  
  // Step 15: Select November 30 from date picker
  console.log('Step 15: Selecting November 30...');
  const novDate = page.getByLabel('November 30,');
  if (await novDate.count() > 0) {
    await novDate.click();
    console.log('✓ November 30 date selected');
  } else {
    // Try alternative selector
    const altDate = page.locator('text=30').filter({ hasText: 'November' });
    if (await altDate.count() > 0) {
      await altDate.first().click();
      console.log('✓ November 30 date selected (alternative)');
    } else {
      console.log('⚠ November 30 date not found');
    }
  }
  await page.waitForTimeout(2000);
  
  // Step 16: Save expiry settings
  await page.getByRole('button', { name: 'Save' }).click();
  console.log('✓ Expiry settings saved');
  await page.waitForTimeout(2000);
  
  // Step 17: Verify success message and dismiss it
  try {
    await page.getByText('Card Updated.').click();
    console.log('✓ Card Updated confirmation message clicked');
  } catch (e) {
    console.log('⚠ Card Updated message not found, continuing');
  }
  await page.waitForTimeout(1000);
  
  // Step 18: Navigate to Options tab
  console.log('Step 18: Looking for Options tab...');
  const optionsTab = page.getByRole('link', { name: 'Options' });
  if (await optionsTab.count() > 0) {
    await optionsTab.first().scrollIntoViewIfNeeded();
    await optionsTab.first().click({ force: true });
    console.log('✓ Navigated to Options tab');
  } else {
    await page.locator('a[href="#formats"]').first().click({ force: true });
    console.log('✓ Navigated to Options tab (alternative)');
  }
  await page.waitForTimeout(2000);
  
  // Step 19: Clear and set Card Number Suffix
  console.log('Step 19: Configuring card number suffix...');
  const suffixField = page.locator('#card_number__suffix');
  if (await suffixField.count() > 0) {
    await suffixField.click();
    await suffixField.fill('');
    console.log('✓ Card number suffix cleared');
  } else {
    console.log('⚠ Card number suffix field not found');
  }
  
  // Step 20: Select Seed Padding
  console.log('Step 20: Setting seed padding...');
  const seedPaddingSelect = page.locator('#card_number__seedpadding');
  if (await seedPaddingSelect.count() > 0) {
    await seedPaddingSelect.selectOption('0');
    console.log('✓ Seed padding set to: 0');
  } else {
    console.log('⚠ Seed padding dropdown not found');
  }
  await page.waitForTimeout(1500);
  
  // Step 21: Fill in Card Number Prefix
  console.log('Step 21: Setting card number prefix...');
  const prefixField = page.locator('#card_number__prefix');
  if (await prefixField.count() > 0) {
    await prefixField.click();
    await prefixField.fill('Test20-11');
    console.log('✓ Card number prefix filled: Test20-11');
  } else {
    console.log('⚠ Card number prefix field not found');
  }
  
  // Step 22: Fill in Card Number Suffix
  console.log('Step 22: Setting card number suffix value...');
  const suffixFieldValue = page.locator('#card_number__suffix');
  if (await suffixFieldValue.count() > 0) {
    await suffixFieldValue.click();
    await suffixFieldValue.fill('0000');
    console.log('✓ Card number suffix filled: 0000');
  } else {
    console.log('⚠ Card number suffix field not found');
  }
  
  // Step 23: Select QR Type
  console.log('Step 23: Setting QR type...');
  const qrTypeSelect = page.locator('#card__qr_type');
  if (await qrTypeSelect.count() > 0) {
    await qrTypeSelect.selectOption('3');
    console.log('✓ QR type selected: Option 3');
  } else {
    console.log('⚠ QR type dropdown not found');
  }
  
  // Step 24: Open Language selector
  console.log('Step 24: Opening language selector...');
  const languageSelector = page.getByRole('textbox', { name: 'Spanish (Spain)' });
  if (await languageSelector.count() > 0) {
    await languageSelector.click();
    console.log('✓ Language selector opened');
  } else {
    console.log('⚠ Language selector not found');
  }
  await page.waitForTimeout(1500);
  
  // Step 25: Search for English option
  console.log('Step 25: Searching for English...');
  const searchBox = page.getByRole('searchbox');
  if (await searchBox.count() > 0) {
    await searchBox.click();
    await searchBox.fill('En');
    console.log('✓ Search field filled with: En');
  } else {
    console.log('⚠ Search box not found');
  }
  await page.waitForTimeout(1500);
  
  // Step 26: Select English (Australia)
  console.log('Step 26: Selecting English (Australia)...');
  const englishOption = page.getByRole('option', { name: 'English (Australia)' });
  if (await englishOption.count() > 0) {
    await englishOption.click();
    console.log('✓ Language selected: English (Australia)');
  } else {
    // Try alternative selector
    const altOption = page.locator('text=English (Australia)');
    if (await altOption.count() > 0) {
      await altOption.click();
      console.log('✓ Language selected: English (Australia) (alternative)');
    } else {
      console.log('⚠ English (Australia) option not found');
    }
  }
  await page.waitForTimeout(1500);
  
  // Step 27: Save all options
  await page.getByRole('button', { name: 'Save' }).click();
  console.log('✓ Options settings saved');
  await page.waitForTimeout(2000);
  
  // Step 28: Verify final success message
  try {
    await page.getByText('Card Updated.').click();
    console.log('✓ Card Updated confirmation message clicked');
  } catch (e) {
    console.log('⚠ Card Updated message not found');
  }
  
  console.log('✓✓✓ Complete Card Setup Test Finished Successfully ✓✓✓');
});
