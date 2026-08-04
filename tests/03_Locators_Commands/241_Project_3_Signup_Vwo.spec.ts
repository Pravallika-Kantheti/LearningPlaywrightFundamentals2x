import { test, expect } from '@playwright/test';


test('Verify Signup page error msg when entered incorrect email', async ({ page }) => {

    await page.goto("https://vwo.com/free-trial/");
    let emailfield = page.locator("#page-v1-step1-email");
    await emailfield.fill("pravallika");

    await page.locator("#page-free-trial-step1-cu-gdpr-consent-checkbox").click();
    await page.locator("[data-qa='page-su-submit']").first().click();

    let error_msg = await page.locator("//div[contains(text(), 'The email address you entered is incorrect.')]").textContent();
    expect(error_msg).toContain("The email address you entered is incorrect.");
});