import { test, expect } from '@playwright/test';

test.describe('Landing Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('renders hero section with headline', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Decode Any Culture');
  });

  test('displays the AI badge', async ({ page }) => {
    await expect(page.getByText('AI-Powered Cultural Intelligence')).toBeVisible();
  });

  test('has a search input', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Search cultures' });
    await expect(input).toBeVisible();
  });

  test('shows Explore button in hero', async ({ page }) => {
    await expect(page.locator('form button[type="submit"]')).toContainText('Explore');
  });

  test('displays statistics section', async ({ page }) => {
    await expect(page.getByText('195+')).toBeVisible();
    await expect(page.getByText('Countries Covered')).toBeVisible();
  });

  test('shows features section', async ({ page }) => {
    await expect(page.getByText('Everything You Need to')).toBeVisible();
  });

  test('shows Why Choose Us section', async ({ page }) => {
    await expect(page.getByText('Built for Depth,')).toBeVisible();
  });

  test('displays CTA section', async ({ page }) => {
    await expect(page.getByText("Ready to Explore the")).toBeVisible();
    await expect(page.getByRole('link', { name: /get started free/i }).or(page.getByRole('button', { name: /get started free/i }))).toBeVisible();
  });

  test('has working footer with links', async ({ page }) => {
    await expect(page.locator('footer')).toBeVisible();
    await expect(page.locator('footer').getByText('CultureLens AI').first()).toBeVisible();
  });
});
