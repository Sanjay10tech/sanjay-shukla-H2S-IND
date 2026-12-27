import { test, expect } from '@playwright/test';
import { waitForHydration } from './helpers';

test.describe('Favorites Flow', () => {
  test('explore page shows all feature cards', async ({ page }) => {
    await page.goto('/explore');
    await expect(page.getByRole('heading', { name: 'Explore by place' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Voice Tour' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Budget Planner' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Heritage Scanner' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Build an itinerary/ })).toBeVisible();
  });

  test('feature cards link to correct pages', async ({ page }) => {
    await page.goto('/explore');
    await page.getByRole('link', { name: 'Open story' }).first().click();
    await expect(page).toHaveURL(/\/explore\/heritage-story\?q=Jaipur/);
  });

  test('cultural DNA page has form with submit', async ({ page }) => {
    await page.goto('/explore/cultural-dna');
    await waitForHydration(page, '#culture');
    await page.getByRole('textbox', { name: 'Culture or Region *' }).pressSequentially('Indian');
    await expect(page.getByRole('button', { name: /generate dna report/i })).toBeVisible();
  });

  test('download button appears after AI generation', async ({ page }) => {
    await page.goto('/explore/cultural-dna');
    await waitForHydration(page, '#culture');

    await page.route('**/api/ai/cultural-dna', async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({
          result: '## Cultural DNA Report: Indian\n\nCore values...',
          meta: { model: 'gemini-2.5-flash', retries: 0, durationMs: 800 },
        }),
      });
    });

    await page.getByRole('textbox', { name: 'Culture or Region *' }).pressSequentially('Indian');
    await page.getByRole('button', { name: /generate dna report/i }).click();

    await expect(page.getByText('CultureLens insight')).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: /download/i })).toBeVisible();
  });
});
