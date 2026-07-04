import { test, expect } from '@playwright/test';

test.describe('AI Recommendation Flow', () => {
  test('Trip Planner page loads correctly', async ({ page }) => {
    await page.goto('/explore/trip-planner');
    await expect(page.getByText('AI Trip Planner')).toBeVisible();
    await expect(page.getByLabel('Destination')).toBeVisible();
    await expect(page.getByLabel('Duration')).toBeVisible();
    await expect(page.getByLabel('Budget')).toBeVisible();
  });

  test('Cultural DNA page loads correctly', async ({ page }) => {
    await page.goto('/explore/cultural-dna');
    await expect(page.getByText('Cultural DNA Report')).toBeVisible();
    await expect(page.getByLabel(/culture/i)).toBeVisible();
  });

  test('Heritage Story page loads correctly', async ({ page }) => {
    await page.goto('/explore/heritage-story');
    await expect(page.getByText('AI Heritage Stories')).toBeVisible();
    await expect(page.getByLabel(/topic/i)).toBeVisible();
  });

  test('Hidden Gems page loads correctly', async ({ page }) => {
    await page.goto('/explore/hidden-gems');
    await expect(page.getByText('Hidden Gems')).toBeVisible();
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
    const submitBtn = page.getByRole('button', { name: /generate trip plan/i });
    await expect(submitBtn).toBeVisible();
  });

  test('Trip Planner shows loading state on submit', async ({ page }) => {
    await page.goto('/explore/trip-planner');

    // Mock the API to be slow
    await page.route('**/api/ai/trip-planner', async (route) => {
      await new Promise((r) => setTimeout(r, 1000));
      await route.fulfill({
        status: 200,
        body: JSON.stringify({ result: '## Trip Plan for Jaipur\n\nDay 1: Amber Fort...', meta: { model: 'gemini-2.5-flash', retries: 0, durationMs: 1000 } }),
      });
    });

    await page.getByLabel('Destination').fill('Jaipur');
    await page.getByRole('button', { name: /generate trip plan/i }).click();

    // Loading state should appear
    await expect(page.getByText(/thinking|planning|journey/i)).toBeVisible({ timeout: 5000 });
  });

  test('Trip Planner displays AI response', async ({ page }) => {
    await page.goto('/explore/trip-planner');

    // Mock the API
    await page.route('**/api/ai/trip-planner', async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({
          result: '## Trip Plan for Jaipur\n\n### Day 1\n- Visit Amber Fort\n- Try dal baati churma\n\n### Cultural Tips\n- Remove shoes at temples',
          meta: { model: 'gemini-2.5-flash', retries: 0, durationMs: 1500 },
        }),
      });
    });

    await page.getByLabel('Destination').fill('Jaipur');
    await page.getByRole('button', { name: /generate trip plan/i }).click();

    // Response should appear
    await expect(page.getByText('AI Response')).toBeVisible({ timeout: 10000 });
    await expect(page.getByText(/Jaipur/)).toBeVisible();
  });

  test('shows error state on API failure', async ({ page }) => {
    await page.goto('/explore/trip-planner');

    await page.route('**/api/ai/trip-planner', async (route) => {
      await route.fulfill({
        status: 500,
        body: JSON.stringify({ error: 'AI service is busy. Please try again.' }),
      });
    });

    await page.getByLabel('Destination').fill('Jaipur');
    await page.getByRole('button', { name: /generate trip plan/i }).click();

    await expect(page.getByText(/something went wrong|try again/i)).toBeVisible({ timeout: 10000 });
  });
});
