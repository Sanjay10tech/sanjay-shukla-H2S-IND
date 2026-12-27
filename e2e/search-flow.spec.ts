import { test, expect } from '@playwright/test';
import { waitForHydration } from './helpers';

test.describe('Search Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page, '#destination-search');
  });

  test('search input accepts text', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Destination or cultural interest' });
    await input.pressSequentially('Japanese tea ceremony');
    await expect(input).toHaveValue('Japanese tea ceremony');
  });

  test('shows suggestions on focus', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Destination or cultural interest' });
    await input.focus();
    await expect(page.getByRole('listbox', { name: 'Search suggestions' })).toBeVisible();
  });

  test('shows filtered suggestions when typing', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Destination or cultural interest' });
    await input.pressSequentially('Japanese');
    await expect(page.getByText(/Japanese tea ceremony/i)).toBeVisible();
  });

  test('clicking a suggestion fills the input', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Destination or cultural interest' });
    await input.focus();
    await page.getByText('Diwali traditions in India').click();
    await expect(page).toHaveURL(/\/explore\/cultural-dna/);
  });

  test('submit navigates to explore page', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Destination or cultural interest' });
    await input.pressSequentially('Nordic mythology');
    await page.locator('form button[type="submit"]').click();
    await expect(page).toHaveURL(/\/explore\/cultural-dna/);
  });
});
