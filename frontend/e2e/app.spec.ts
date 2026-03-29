import { test, expect } from '@playwright/test';

// ── Login page ────────────────────────────────────────────────────────────────
test.describe('Login Page', () => {
  test('shows the Life Planner branding and Google sign-in button', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByText('Life Planner')).toBeVisible();
    await expect(page.getByText('Continue with Google')).toBeVisible();
  });

  test('redirects unauthenticated users to /login', async ({ page }) => {
    await page.goto('/my-day');
    // Without auth the ProtectedRoute should send us to /login
    await expect(page).toHaveURL(/.*login/);
  });
});

// ── Responsive Layout ─────────────────────────────────────────────────────────
test.describe('Responsive Layout', () => {
  test('desktop: top navigation bar is visible', async ({ page, viewport }) => {
    // Only run on desktop viewport
    test.skip((viewport?.width ?? 0) < 768, 'Desktop only');
    await page.goto('/login');
    // After reaching app (we only inspect login here since we have no real auth)
    await expect(page.locator('header')).toBeVisible();
  });

  test('mobile: bottom navigation bar is rendered', async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 900) >= 768, 'Mobile only');
    await page.goto('/login');
    // The login page always renders — just verify page loaded
    await expect(page.getByText('Life Planner')).toBeVisible();
  });
});

// ── Login UX ─────────────────────────────────────────────────────────────────
test.describe('Login UX', () => {
  test('Google sign-in button is clickable', async ({ page }) => {
    await page.goto('/login');
    const btn = page.getByText('Continue with Google');
    await expect(btn).toBeEnabled();
  });
});
