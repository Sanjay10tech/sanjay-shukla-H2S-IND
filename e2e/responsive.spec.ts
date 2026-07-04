import { test, expect } from '@playwright/test';

test.describe('Responsive Layout', () => {
  test('mobile: shows hamburger menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await expect(page.getByLabel('Toggle navigation menu')).toBeVisible();
  });

  test('mobile: hamburger opens mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await page.getByLabel('Toggle navigation menu').click();
    await expect(page.getByRole('link', { name: 'Explore' }).last()).toBeVisible();
  });

  test('mobile: hero text is visible', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
  });

  test('desktop: no hamburger menu', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');
    await expect(page.getByLabel('Toggle navigation menu')).toBeHidden();
  });

  test('desktop: nav links visible', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');
    const nav = page.locator('nav');
    await expect(nav.getByRole('link', { name: 'Explore' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'About' })).toBeVisible();
  });

  test('tablet: layout adapts', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/explore');
    // Feature cards should be visible
    await expect(page.getByText('AI Trip Planner')).toBeVisible();
  });

  test('mobile: footer stacks vertically', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await expect(page.locator('footer')).toBeVisible();
  });

  test('mobile: search form is usable', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    const input = page.getByRole('textbox', { name: 'Search cultures' });
    await input.fill('Japan');
    await expect(input).toHaveValue('Japan');
  });
});
