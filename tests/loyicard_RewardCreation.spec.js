import { test, expect } from '@playwright/test';
const path = require('path');


test('Reward Creation', async ({ page }) => {
    await page.goto('https://sandbox.loyicard.com/en/login');
    await page.getByRole('textbox', { name: 'Email or Username' }).fill('devnerdqa1@outlook.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('Usa@12345');
    await page.getByRole('button', { name: 'Login' }).click();
    const testLink = page.getByRole('link', { name: 'test', exact: true });
    await testLink.click();
    const programText = page.getByText('Program', { exact: true });
    await programText.click();
    const rewardCatalogText = page.getByText('Reward Catalog', { exact: true });
    await rewardCatalogText.click();
    const newRewardButton = page.getByRole('button', { name: 'New Reward 101', exact: true });
    await newRewardButton.click();
    const inputTextElement_name = page.locator(`#reward_name`);
    await inputTextElement_name.fill('Test Reward');
    const inputTextElement_code = page.locator(`#product_sku`);
    await inputTextElement_code.fill('ABC123');
    const voucherIsActiveText = page.getByText('Voucher is active', { exact: true });
    await voucherIsActiveText.click();
    const textareaElement = page.locator(`#reward_desc`);
    await textareaElement.fill('This is description for reward');
    const addToCatalogText = page.getByText('Add to catalog', { exact: true });
    await addToCatalogText.click();
    const inputNumberElement_pointvalue = page.locator(`[name="point_value"]`);
    await inputNumberElement_pointvalue.fill('100');
    const inputTextElement_catagory = page.locator(`[name="product_family"]`);
    await inputTextElement_catagory.fill('Test Family');
    // const image_path = path.join(__dirname, '../tests/fixtures/image101.jpg');
    // console.log(image_path);
    // const inputFileElement_image = page.locator(`[name="card_background"]`);
    // await inputFileElement_image.setInputFiles(image_path);
    // await page.waitForLoadState('networkidle');
    // const cropSaveButton = page.getByRole('button', { name: 'Crop & Save', exact: true });
    // await cropSaveButton.click({ force: true });
    // await page.waitForLoadState('networkidle');
    // const inputFileElement_thumbnail = page.locator(`[name="img_thumbnail"]`);
    // await inputFileElement_thumbnail.setInputFiles(image_path);
    const inputTextElement = page.locator(`[name="catalog_block_color"]`);
    await inputTextElement.click();
    const inputNumberElement_stock = page.locator(`[name="max_products"]`);
    await inputNumberElement_stock.fill('100');
    const operationTypeDropdown = page.getByRole('combobox', { name: 'Operation Type', exact: true });
    await operationTypeDropdown.selectOption({ value: "4" });
    const saveButton = page.getByRole('button', { name: 'Save', exact: true });
    await saveButton.click();

});


test('Reward Design', async ({ page }) => {

    await page.goto('https://sandbox.loyicard.com/en/login');
    await page.getByRole('textbox', { name: 'Email or Username' }).fill('devnerdqa1@outlook.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('Usa@12345');
    await page.getByRole('button', { name: 'Login' }).click();
    const testLink = page.getByRole('link', { name: 'test', exact: true });
    await testLink.click();
    const programText = page.getByText('Program', { exact: true });
    await programText.click();
    const rewardCatalogText = page.getByText('Reward Catalog', { exact: true });
    await rewardCatalogText.click();
    const designLink = page.getByRole('link', { name: 'Design', exact: true });
    await designLink.click();
    const titleField = page.getByRole('textbox', { name: 'Title', exact: true });
    await titleField.fill('Test Reward Design');
    const textareaElement = page.locator(`[name="header_subtitle"]`);
    await textareaElement.fill('This is subtitle for reward design');
    const inputTextElement_headercolor = page.locator(`[name="header_background_clr"]`);
    await inputTextElement_headercolor.click();
    const inputTextElement_headerTextcolor = page.locator(`[name="header_text_clr"]`);
    await inputTextElement_headerTextcolor.click();
    const inputTextElement_pageBackgroundcolor = page.locator(`[name="page_background_clr"]`);
    await inputTextElement_pageBackgroundcolor.click();
    const buttonTextField = page.getByRole('textbox', { name: 'Button Text', exact: true });
    await buttonTextField.fill('Test Button Text');
    const textareaElement_footerText = page.locator(`[name="footer_text"]`);
    await textareaElement_footerText.fill('This is Footer Text for reward design');
    const saveButton = page.getByRole('button', { name: 'Save', exact: true });
    await saveButton.click();
});