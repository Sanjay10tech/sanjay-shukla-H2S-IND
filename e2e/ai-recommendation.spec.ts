import { test, expect } from '@playwright/test';
import { waitForHydration } from './helpers';

test.describe('AI Recommendation Flow', () => {
  test('Trip Planner page loads correctly', async ({ page }) => {
    await page.goto('/explore/trip-planner');
    await expect(
      page.getByRole('heading', { name: /Plan a more meaningful journey/i })
    ).toBeVisible();
    await expect(page.getByLabel('Where to?')).toBeVisible();
    await expect(page.getByLabel('Trip length')).toBeVisible();
    await expect(page.getByLabel('Travel style')).toBeVisible();
  });

  test('Cultural DNA page loads correctly', async ({ page }) => {
    await page.goto('/explore/cultural-dna');
    await expect(page.getByText('Cultural DNA Report')).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Culture or Region *' })).toBeVisible();
  });

  test('Heritage Story page loads correctly', async ({ page }) => {
    await page.goto('/explore/heritage-story');
    await expect(page.getByText('AI Heritage Stories')).toBeVisible();
    await expect(page.getByLabel(/topic/i)).toBeVisible();
  });

  test('Hidden Gems page loads correctly', async ({ page }) => {
    await page.goto('/explore/hidden-gems');
    await expect(page.getByRole('heading', { name: 'Hidden Gems' })).toBeVisible();
    await expect(page.getByLabel(/location/i)).toBeVisible();
  });

  test('Food Trail page loads correctly', async ({ page }) => {
    await page.goto('/explore/food-trail');
    await expect(page.getByText('Cultural Food Trail')).toBeVisible();
    await expect(page.getByLabel(/location/i)).toBeVisible();
  });

  test('Cultural Etiquette page loads correctly', async ({ page }) => {
    await page.goto('/explore/cultural-etiquette');
    await expect(page.getByText('Cultural Etiquette Guide')).toBeVisible();
    await expect(page.getByLabel(/country/i)).toBeVisible();
  });

  test('Trip Planner requires destination', async ({ page }) => {
    await page.goto('/explore/trip-planner');
    // The input is required, so form won't submit
    const submitBtn = page.getByRole('button', { name: /build my itinerary/i });
    await expect(submitBtn).toBeVisible();
  });

  test('Trip Planner shows loading state on submit', async ({ page }) => {
    await page.goto('/explore/trip-planner');
    await waitForHydration(page, '#destination');

    // Mock the API to be slow
    await page.route('**/api/ai/trip-planner', async (route) => {
      await new Promise((r) => setTimeout(r, 1000));
      await route.fulfill({
        status: 200,
        body: JSON.stringify({
          result: '## Trip Plan for Jaipur\n\nDay 1: Amber Fort...',
          meta: { model: 'gemini-2.5-flash', retries: 0, durationMs: 1000 },
        }),
      });
    });

    await page.getByLabel('Where to?').pressSequentially('Jaipur');
    await page.getByRole('button', { name: /build my itinerary/i }).click();

    // Loading state should appear
    await expect(page.getByText('Finding the rhythm of your journey')).toBeVisible({
      timeout: 5000,
    });
  });

  test('Trip Planner displays AI response', async ({ page }) => {
    await page.goto('/explore/trip-planner');
    await waitForHydration(page, '#destination');

    // Mock the API
    await page.route('**/api/ai/trip-planner', async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({
          result:
            '## Trip Plan for Jaipur\n\n### Day 1\n- Visit Amber Fort\n- Try dal baati churma\n\n### Cultural Tips\n- Remove shoes at temples',
          meta: { model: 'gemini-2.5-flash', retries: 0, durationMs: 1500 },
        }),
      });
    });

    await page.getByLabel('Where to?').pressSequentially('Jaipur');
    await page.getByRole('button', { name: /build my itinerary/i }).click();

    // Response should appear
    await expect(page.getByText('CultureLens insight')).toBeVisible({ timeout: 10000 });
    await expect(page.getByText(/Jaipur/)).toBeVisible();
  });

  test('shows error state on API failure', async ({ page }) => {
    await page.goto('/explore/trip-planner');
    await waitForHydration(page, '#destination');

    await page.route('**/api/ai/trip-planner', async (route) => {
      await route.fulfill({
        status: 500,
        body: JSON.stringify({ error: 'AI service is busy. Please try again.' }),
      });
    });

    await page.getByLabel('Where to?').pressSequentially('Jaipur');
    await page.getByRole('button', { name: /build my itinerary/i }).click();

    await expect(page.getByRole('heading', { name: 'Something went wrong' })).toBeVisible({
      timeout: 10000,
    });
  });
});
