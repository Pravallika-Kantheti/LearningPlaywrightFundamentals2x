import { test, expect } from '@playwright/test';

/**
 * Template spec demonstrating test.slow() usage.
 * test.slow() marks a test as slow and triples the test timeout.
 * It is useful for tests that involve heavy operations or slower environments.
 */

test('slow test example', async ({ page }) => {
  test.slow();
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});

/**
 * You can also mark the entire file as slow by calling test.slow() at the top level:
 *
 *   test.slow();
 *
 * Or conditionally mark a test as slow:
 *
 *   test.slow(process.env.CI === 'true', 'Slow on CI');
 */
