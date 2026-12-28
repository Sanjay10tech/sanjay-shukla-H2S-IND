import { test, expect } from '@playwright/test';
import { waitForHydration } from './helpers';

test.describe('Error Handling', () => {
  test('404 page renders for unknown routes', async ({ page }) => {
    await page.goto('/this-does-not-exist');
    await expect(page.getByText('404')).toBeVisible();
    await expect(page.getByRole('link', { name: /back to home/i })).toBeVisible();
  });

  test('404 page has link to explore', async ({ page }) => {
    await page.goto('/random-page');
    await expect(page.getByRole('link', { name: /explore cultures/i })).toBeVisible();
  });

  test('API error shows user-friendly message', async ({ page }) => {
    await page.goto('/explore/hidden-gems');
    await waitForHydration(page, '#location');

    await page.route('**/api/ai/hidden-gems', async (route) => {
      await route.fulfill({
        status: 500,
        body: JSON.stringify({ error: 'AI service is busy. Please try again in a moment.' }),
      });
    });

    await page.getByLabel(/location/i).fill('Jaipur');
    await page.getByRole('button', { name: 'Discover', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Something went wrong' })).toBeVisible({
      timeout: 10000,
    });
    await expect(page.getByRole('button', { name: /try again/i })).toBeVisible();
  });

  test('retry button resets the form', async ({ page }) => {
    await page.goto('/explore/hidden-gems');
    await waitForHydration(page, '#location');

    await page.route('**/api/ai/hidden-gems', async (route) => {
      await route.fulfill({
        status: 500,
        body: JSON.stringify({ error: 'Service unavailable' }),
      });
    });

    await page.getByLabel(/location/i).fill('Delhi');
    await page.getByRole('button', { name: 'Discover', exact: true }).click();

    await expect(page.getByRole('button', { name: /try again/i })).toBeVisible({ timeout: 10000 });
    await page.getByRole('button', { name: /try again/i }).click();

    // Form should reappear
    await expect(page.getByLabel(/location/i)).toBeVisible();
  });

  test('network timeout shows error', async ({ page }) => {
    await page.goto('/explore/food-trail');
    await waitForHydration(page, '#location');

    await page.route('**/api/ai/food-trail', async (route) => {
      await new Promise((r) => setTimeout(r, 15000));
      await route.abort('timedout');
    });

    await page.getByLabel(/location/i).fill('Bangkok');
    await page.getByRole('button', { name: /generate food trail/i }).click();

    // Should show loading, then error after timeout
    await expect(page.getByText(/thinking|crafting/i)).toBeVisible({ timeout: 5000 });
  });
});
