import { test, expect } from '@playwright/test';
import { waitForHydration } from './helpers';

test.describe('Login page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/login');
    await waitForHydration(page, '#email');
  });

  test('renders the sign-in form', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
    await expect(page.getByLabel('Email address')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.getByRole('button', { name: /^sign in/i })).toBeVisible();
  });

  test('shows and hides the password', async ({ page }) => {
    const password = page.locator('#password');
    await password.fill('journey123');
    await expect(password).toHaveAttribute('type', 'password');
    await page.getByRole('button', { name: 'Show password' }).click();
    await expect(password).toHaveAttribute('type', 'text');
    await page.getByRole('button', { name: 'Hide password' }).click();
    await expect(password).toHaveAttribute('type', 'password');
  });

  test('provides Google OAuth and password recovery', async ({ page }) => {
    await expect(page.getByRole('button', { name: /continue with google/i })).toBeVisible();
    await page.getByRole('link', { name: 'Forgot password?' }).click();
    await expect(page).toHaveURL('/auth/forgot-password');
    await expect(page.getByRole('heading', { name: 'Reset your password.' })).toBeVisible();
  });

  test('navigates between sign-in and sign-up', async ({ page }) => {
    await page.getByRole('link', { name: /create an account/i }).click();
    await expect(page).toHaveURL('/auth/signup');
    await expect(page.getByRole('heading', { name: 'Create your account.' })).toBeVisible();
  });

  test('email input accepts email format', async ({ page }) => {
    await page.getByLabel('Email address').fill('traveler@example.com');
    await page.locator('#password').fill('password123');
    await expect(page.getByLabel('Email address')).toHaveValue('traveler@example.com');
  });
});

test.describe('Signup page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/signup');
    await waitForHydration(page, '#fullName');
  });

  test('renders the account form and password guidance', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Create your account.' })).toBeVisible();
    await expect(page.getByLabel('Your name')).toBeVisible();
    await expect(page.getByLabel('Email address')).toBeVisible();
    await expect(page.locator('#signup-password')).toBeVisible();
    await expect(page.getByRole('button', { name: /create account/i })).toBeVisible();
    await expect(page.getByText('Password strength')).toBeVisible();
  });

  test('links back to sign-in', async ({ page }) => {
    await page.locator('#main-content').getByRole('link', { name: 'Sign in' }).click();
    await expect(page).toHaveURL('/auth/login');
  });
});
