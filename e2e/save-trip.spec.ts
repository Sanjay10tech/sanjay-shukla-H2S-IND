import { test, expect } from '@playwright/test';
import { waitForHydration } from './helpers';

test.describe('Save Trip Flow', () => {
  test('AI result has save to favorites button after generation', async ({ page }) => {
    await page.goto('/explore/trip-planner');
    await waitForHydration(page, '#destination');

    // Mock the AI API
    await page.route('**/api/ai/trip-planner', async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({
          result: '## Trip Plan for Jaipur\n\n### Day 1\nVisit Amber Fort',
          meta: { model: 'gemini-2.5-flash', retries: 0, durationMs: 500 },
        }),
      });
    });

    await page.getByLabel('Where to?').pressSequentially('Jaipur');
    await page.getByRole('button', { name: /build my itinerary/i }).click();

    // Wait for result
    await expect(page.getByText('CultureLens insight')).toBeVisible({ timeout: 10000 });

    // Save button should be visible
    await expect(page.getByRole('button', { name: /save/i })).toBeVisible();
  });

  test('AI result has copy button', async ({ page }) => {
    await page.goto('/explore/trip-planner');
    await waitForHydration(page, '#destination');

    await page.route('**/api/ai/trip-planner', async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({
          result: '## Trip Plan\n\nContent here',
          meta: { model: 'gemini-2.5-flash', retries: 0, durationMs: 300 },
        }),
      });
    });

    await page.getByLabel('Where to?').pressSequentially('Tokyo');
    await page.getByRole('button', { name: /build my itinerary/i }).click();

    await expect(page.getByText('CultureLens insight')).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: /copy/i })).toBeVisible();
  });

  test('AI result has new query button', async ({ page }) => {
    await page.goto('/explore/trip-planner');
    await waitForHydration(page, '#destination');

    await page.route('**/api/ai/trip-planner', async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({
          result: '## Trip Plan\n\nContent',
          meta: { model: 'gemini-2.5-flash', retries: 0, durationMs: 300 },
        }),
      });
    });

    await page.getByLabel('Where to?').pressSequentially('Paris');
    await page.getByRole('button', { name: /build my itinerary/i }).click();

    await expect(page.getByText('CultureLens insight')).toBeVisible({ timeout: 10000 });

    // Click New Query
    await page.getByRole('button', { name: 'Start a new query' }).click();

    // Form should reappear
    await expect(page.getByLabel('Where to?')).toBeVisible();
  });
});
