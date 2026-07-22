import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
});

// Skip test
test.skip('skipped test', async ({ page }) => {
    // This test is skipped
});

// Only run this test
test.only('focused test', async ({ page }) => {
    // Only this test runs
});

// Mark as failing
test.fail('expected to fail', async ({ page }) => {
    // Test is expected to fail
});

// Slow test (3x timeout)
test('conditionally slow test', async ({ page }) => {
    // Apply slow mode only in CI environment
    if (true) {
        test.slow();
    }

    await page.goto('https://example.com');
    await page.waitForTimeout(5000); // Simulate slow operation
    await expect(page).toHaveTitle(/Example/);
});

// Conditional skip
test('conditional', async ({ page, browserName }) => {
    test.skip(browserName === 'firefox', 'Not supported in Firefox');
});