import { test, expect } from '@playwright/test';

test.describe('User Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://example.com/login');
  });

  test('Successful login with valid credentials', async ({ page }) => {
    await page.locator('[data-testid="username"]').fill('user@example.com');
    await page.locator('[data-testid="password"]').fill('SecurePass123');
    await page.locator('[data-testid="login-btn"]').click();

    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.locator('[data-testid="welcome-msg"]')).toBeVisible();
  });

  test('Login fails with invalid password', async ({ page }) => {
    await page.locator('[data-testid="username"]').fill('user@example.com');
    await page.locator('[data-testid="password"]').fill('wrongpassword');
    await page.locator('[data-testid="login-btn"]').click();

    await expect(page.locator('.error-message')).toHaveText(/Invalid credentials/i);
    await expect(page).toHaveURL(/.*login/);
  });

  test('Login button disabled with empty fields', async ({ page }) => {
    const loginBtn = page.locator('[data-testid="login-btn"]');
    await expect(loginBtn).toBeDisabled();
  });
});
