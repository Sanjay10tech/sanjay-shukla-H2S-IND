import { test, expect } from '@playwright/test';
import { waitForHydration } from './helpers';

test.describe('Responsive layout', () => {
  test('mobile navigation opens and closes', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await waitForHydration(page, '#destination-search');
    const toggle = page.getByRole('button', { name: 'Open navigation menu' });
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(page.getByRole('link', { name: 'Discover' }).last()).toBeVisible();
    await page.getByRole('link', { name: 'Discover' }).last().click();
    await expect(page).toHaveURL('/explore');
  });

  test('mobile hero and search stay usable', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await waitForHydration(page, '#destination-search');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const search = page.getByRole('textbox', { name: 'Destination or cultural interest' });
    await search.fill('Jaipur');
    await expect(search).toHaveValue('Jaipur');
  });

  test('desktop navigation uses full links', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeHidden();
    await expect(page.locator('nav').getByRole('link', { name: 'Discover' })).toBeVisible();
    await expect(page.locator('nav').getByRole('link', { name: 'Our approach' })).toBeVisible();
  });

  test('explore cards adapt at tablet width', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/explore');
    await waitForHydration(page);
    await expect(page.getByRole('heading', { name: /Explore by place/i })).toBeVisible();
    await expect(
      page
        .getByRole('group', { name: 'Filter destinations' })
        .getByRole('button', { name: 'Heritage' })
    ).toBeVisible();
  });

  test('home has no horizontal overflow at requested widths', async ({ page }) => {
    for (const width of [320, 375, 390, 425, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      const widths = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        page: document.documentElement.scrollWidth,
      }));
      expect(widths.page, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(widths.viewport);
    }
  });
});
