import { test, expect } from '@playwright/test';


test('Verify Signup page error msg when entered incorrect email', async ({ page }) => {

    await page.goto("https://vwo.com/free-trial/");
    await page.getByRole('textbox', { name: 'email' }).fill("Pravallika");

    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Create a Free Trial Account' }).click();

    //This error msg can be changed so using locators
    // let error_msg = await page.locator("//div[contains(text(), 'The email address you entered is incorrect.')]").textContent();

    let error_msg = await page.locator("//div[contains(@class, 'invalid-reason')]").first().textContent();
    expect(error_msg).toContain("The email address you entered is incorrect.");

});