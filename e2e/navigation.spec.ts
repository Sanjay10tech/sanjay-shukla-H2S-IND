import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('navbar has all main links', async ({ page }) => {
    await page.goto('/');
    const nav = page.locator('nav');
    await expect(nav.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Explore' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'About' })).toBeVisible();
  });

  test('navigates to Explore page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Explore' }).first().click();
    await expect(page).toHaveURL('/explore');
    await expect(page.getByText('Explore Cultures Your Way')).toBeVisible();
  });

  test('navigates to About page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'About' }).first().click();
    await expect(page).toHaveURL('/about');
    await expect(page.getByText('About CultureLens AI')).toBeVisible();
  });

  test('navigates to Contact page', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.getByText('Contact Us')).toBeVisible();
  });

  test('shows 404 for invalid routes', async ({ page }) => {
    await page.goto('/nonexistent-page');
    await expect(page.getByText('404')).toBeVisible();
    await expect(page.getByText('Lost in Translation')).toBeVisible();
  });

  test('skip to main content link works on keyboard focus', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skipLink = page.locator('.skip-link');
    await expect(skipLink).toBeFocused();
  });

  test('logo links to home', async ({ page }) => {
    await page.goto('/explore');
    await page.locator('header a').first().click();
    await expect(page).toHaveURL('/');
  });
});
