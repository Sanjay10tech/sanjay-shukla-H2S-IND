import { test, expect } from '@playwright/test';

test.describe('Search Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('search input accepts text', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Search cultures' });
    await input.fill('Japanese tea ceremony');
    await expect(input).toHaveValue('Japanese tea ceremony');
  });

  test('shows suggestions on focus', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Search cultures' });
    await input.focus();
    await expect(page.getByText('Trending')).toBeVisible();
  });

  test('shows filtered suggestions when typing', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Search cultures' });
    await input.fill('Japanese');
    await expect(page.getByText('Japanese tea ceremony')).toBeVisible();
  });

  test('clicking a suggestion fills the input', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Search cultures' });
    await input.focus();
    await page.getByText('Diwali traditions in India').click();
    await expect(page).toHaveURL(/\/explore\/cultural-dna/);
  });

  test('submit navigates to explore page', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Search cultures' });
    await input.fill('Nordic mythology');
    await page.locator('form button[type="submit"]').click();
    await expect(page).toHaveURL(/\/explore\/cultural-dna/);
  });
});
