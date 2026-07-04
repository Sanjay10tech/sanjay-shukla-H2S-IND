import { test, expect } from '@playwright/test';

test.describe('Favorites Flow', () => {
  test('explore page shows all feature cards', async ({ page }) => {
    await page.goto('/explore');
    await expect(page.getByText('AI Trip Planner')).toBeVisible();
    await expect(page.getByText('Cultural DNA Report')).toBeVisible();
    await expect(page.getByText('Heritage Stories')).toBeVisible();
    await expect(page.getByText('Hidden Gems')).toBeVisible();
    await expect(page.getByText('Food Trail')).toBeVisible();
    await expect(page.getByText('Cultural Etiquette')).toBeVisible();
    await expect(page.getByText('Cultural Map Explorer')).toBeVisible();
  });

  test('feature cards link to correct pages', async ({ page }) => {
    await page.goto('/explore');
    await page.getByText('AI Trip Planner').click();
    await expect(page).toHaveURL('/explore/trip-planner');
  });

  test('cultural DNA page has form with submit', async ({ page }) => {
    await page.goto('/explore/cultural-dna');
    await page.getByLabel(/culture/i).fill('Indian');
    await expect(page.getByRole('button', { name: /generate dna report/i })).toBeVisible();
  });

  test('download button appears after AI generation', async ({ page }) => {
    await page.goto('/explore/cultural-dna');

    await page.route('**/api/ai/cultural-dna', async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({
          result: '## Cultural DNA Report: Indian\n\nCore values...',
          meta: { model: 'gemini-2.5-flash', retries: 0, durationMs: 800 },
        }),
      });
    });

    await page.getByLabel(/culture/i).fill('Indian');
    await page.getByRole('button', { name: /generate dna report/i }).click();

    await expect(page.getByText('AI Response')).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: /download/i })).toBeVisible();
  });
});
