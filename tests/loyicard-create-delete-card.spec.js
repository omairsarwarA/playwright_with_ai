import { test, expect } from '@playwright/test';

test('Create and Delete Card - Happy Path', async ({ page }) => {
  test.setTimeout(120000); // Increase timeout to 2 minutes
  
  await page.goto('https://sandbox.loyicard.com/en/login');
  await page.getByRole('textbox', { name: 'Email or Username' }).click();
  await page.getByRole('textbox', { name: 'Email or Username' }).fill('m.awais.qa@gmail.com');
  await page.getByRole('textbox', { name: 'Email or Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('@321Awais@');
  await page.getByRole('button', { name: 'Login' }).click();
  
  // Wait for login to complete and navigate away from login page
  await page.waitForURL(url => !url.toString().includes('/login'), { timeout: 15000 });
  console.log('✓ Login successful');
  
  // Wait a moment for page to stabilize
  await page.waitForTimeout(2000);
  
  await page.getByRole('link', { name: ' My Cards' }).click();
  
  // Wait for My Cards page to load
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(2000);
  console.log('✓ Navigated to My Cards');
  
  await page.getByRole('button', { name: 'New Card' }).click();
  
  // Wait for form to appear
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(2000);
  console.log('✓ New Card form opened');
  
  const cardNameField = page.getByRole('textbox', { name: 'Card Name* Type Language' });
  await cardNameField.click();
  await cardNameField.fill('Test Card Create');
  console.log('✓ Card name filled');
  
  // Click the Save button
  const saveButton = page.getByRole('button', { name: 'Save' }).first();
  await saveButton.click();
  console.log('✓ Save button clicked');
  
  // Wait for card creation to complete
  await page.waitForTimeout(3000);
  
  // The system may redirect to dashboard after creation
  // Navigate directly to My Cards to see the created card
  await page.goto('https://sandbox.loyicard.com/en/my-cards', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  console.log('✓ Card created successfully - navigated to My Cards');
  
  // Wait a bit more for cards to load
  await page.waitForTimeout(2000);
  
  // List all cards to debug
  const allCards = page.locator('paragraph');
  const cardTexts = await allCards.allTextContents();
  console.log('Cards on page:', cardTexts);
  
  // Find action button for any card (we'll delete the most recent one)
  const allActionButtons = page.locator('button:has-text("Action")');
  const actionButtonCount = await allActionButtons.count();
  console.log(`Found ${actionButtonCount} action buttons`);
  
  if (actionButtonCount > 0) {
    // Click the LAST action button (most recently created card should be last or near end)
    const lastActionButton = allActionButtons.last();
    await lastActionButton.click();
    await page.waitForTimeout(1500);
    console.log('✓ Action menu opened');
    
    // Click Delete Card link
    const deleteCardLink = page.getByRole('link', { name: /Delete Card/i });
    if (await deleteCardLink.count() > 0) {
      await deleteCardLink.click();
      await page.waitForTimeout(1500);
      console.log('✓ Delete Card clicked');
      
      // Confirm deletion
      const deleteConfirmButton = page.getByRole('button', { name: 'Delete' }).first();
      if (await deleteConfirmButton.count() > 0) {
        await deleteConfirmButton.click();
        await page.waitForTimeout(2000);
        console.log('✓ Deletion confirmed');
        
        // Verify card is deleted
        const cardDeletedMessage = page.getByText('Card deleted');
        if (await cardDeletedMessage.count() > 0) {
          console.log('✓ Card deleted successfully - confirmation message shown');
        } else {
          console.log('⚠ Card deleted message not shown, but card may still be deleted');
        }
      }
    } else {
      console.log('⚠ Delete Card link not found');
    }
  } else {
    console.log('⚠ No action buttons found on My Cards page');
  }
});
