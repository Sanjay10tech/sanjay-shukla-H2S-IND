import { test, expect } from '@playwright/test';
import { waitForHydration } from './helpers';

test.describe('Landing page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('shows the cinematic destination headline and search', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Discover the Soul of Every Destination'
    );
    await expect(page.getByText('Thoughtful journeys, powered by AI')).toBeVisible();
    await expect(
      page.getByRole('textbox', { name: 'Destination or cultural interest' })
    ).toBeVisible();
    await expect(page.getByRole('button', { name: /discover/i })).toBeVisible();
  });

  test('search opens the cultural discovery tool for the selected place', async ({ page }) => {
    await waitForHydration(page, '#destination-search');
    const search = page.getByRole('textbox', { name: 'Destination or cultural interest' });
    await search.fill('Jaipur');
    await page.getByRole('button', { name: /discover/i }).click();
    await expect(page).toHaveURL(/\/explore\/cultural-dna\?q=Jaipur/);
  });

  test('features real destination and discovery sections', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: /India, through a more human lens/i })
    ).toBeVisible();
    await expect(page.getByRole('link', { name: /Jaipur/i }).first()).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /A journey that starts with curiosity/i })
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: /From.*to.*why it matters/i })).toBeVisible();
  });

  test('has working navigation and footer links', async ({ page }) => {
    await expect(page.locator('footer')).toBeVisible();
    await expect(
      page.locator('footer').getByRole('link', { name: /CultureLens AI/ })
    ).toBeVisible();
    await expect(page.locator('footer').getByRole('link', { name: 'Privacy' })).toHaveAttribute(
      'href',
      '/privacy'
    );
  });
});
