import { test, expect } from '@playwright/test';
import { waitForHydration } from './helpers';

test.describe('Navigation', () => {
  test('navbar exposes the discovery routes', async ({ page }) => {
    await page.goto('/');
    const mobile = (page.viewportSize()?.width ?? 1280) < 768;
    if (mobile) {
      await waitForHydration(page, '#destination-search');
      await page.getByRole('button', { name: 'Open navigation menu' }).click();
    }
    const navigation = mobile
      ? page.locator('header')
      : page.locator('nav[aria-label="Main navigation"]');
    await expect(navigation.getByRole('link', { name: 'Discover' })).toBeVisible();
    await expect(navigation.getByRole('link', { name: 'Cultural map' })).toBeVisible();
    await expect(navigation.getByRole('link', { name: 'Our approach' })).toBeVisible();
  });

  test('navigates to Explore', async ({ page }) => {
    await page.goto('/');
    if ((page.viewportSize()?.width ?? 1280) < 768) {
      await waitForHydration(page, '#destination-search');
      await page.getByRole('button', { name: 'Open navigation menu' }).click();
    }
    const navigation = page.locator('header');
    await navigation.getByRole('link', { name: 'Discover' }).last().click();
    await expect(page).toHaveURL('/explore');
    await expect(
      page.getByRole('heading', { name: /Find your way into the story/i })
    ).toBeVisible();
  });

  test('navigates to About and Contact', async ({ page }) => {
    await page.goto('/about');
    await expect(page.getByRole('heading', { name: /Travel gets richer/i })).toBeVisible();
    await page.goto('/contact');
    await expect(
      page.getByRole('heading', { name: /Good journeys begin with a good conversation/i })
    ).toBeVisible();
  });

  test('privacy and terms pages are reachable', async ({ page }) => {
    await page.goto('/privacy');
    await expect(page.getByRole('heading', { name: 'Privacy at CultureLens AI' })).toBeVisible();
    await page.goto('/terms');
    await expect(page.getByRole('heading', { name: 'Terms of use' })).toBeVisible();
  });

  test('shows the designed 404 state', async ({ page }) => {
    await page.goto('/nonexistent-page');
    await expect(page.getByText('404')).toBeVisible();
    await expect(page.getByText('Lost in Translation')).toBeVisible();
  });

  test('skip link receives keyboard focus', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
  });

  test('brand links home', async ({ page }) => {
    await page.goto('/explore');
    await page.getByRole('link', { name: 'CultureLens AI home' }).click();
    await expect(page).toHaveURL('/');
  });
});
