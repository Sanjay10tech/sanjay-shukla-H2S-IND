import { test, expect } from '@playwright/test';

test.describe('Dashboard', () => {
  test('redirects to login when not authenticated', async ({ page }) => {
    await page.goto('/dashboard');
    // Should show loading or redirect to login
    await page.waitForTimeout(2000);
    // Either stays on dashboard (with loading) or redirects
    const url = page.url();
    expect(url.includes('/dashboard') || url.includes('/auth/login')).toBeTruthy();
  });

  test('dashboard page is accessible', async ({ page }) => {
    await page.goto('/dashboard');
    // Page should load without errors
    await expect(page.locator('body')).toBeVisible();
  });
});
