// Playwright Test Template

import { test, expect } from '@playwright/test';

test.describe('{Feature Name}', () => {
  test.beforeEach(async ({ page }) => {
    // Setup: Navigate to starting page
    await page.goto('https://example.com/path');
    await page.waitForLoadState('networkidle');
  });

  test('{Test scenario name}', async ({ page }) => {
    // Arrange: Set up test data
    const testData = {
      username: 'test@example.com',
      password: 'password123'
    };

    // Act: Perform actions
    await page.locator('[data-testid="username"]').fill(testData.username);
    await page.locator('[data-testid="password"]').fill(testData.password);
    await page.locator('[data-testid="submit-btn"]').click();

    // Assert: Verify results
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.locator('[data-testid="welcome-msg"]')).toBeVisible();
  });

  test('{Error scenario name}', async ({ page }) => {
    // Test error handling
    await page.locator('[data-testid="submit-btn"]').click();
    
    await expect(page.locator('.error-message')).toHaveText(/required/i);
  });

  test.afterEach(async ({ page }, testInfo) => {
    // Cleanup & screenshot on failure
    if (testInfo.status !== testInfo.expectedStatus) {
      await page.screenshot({ 
        path: `reports/failure-${testInfo.title}.png`,
        fullPage: true 
      });
    }
  });
});
