import { test, expect } from '@playwright/test';

test.describe('Dark mode', () => {
  test('toggles dark mode and persists across reloads and navigation', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.locator('.studio').first()).toHaveCSS(
      'background-color',
      'rgb(250, 249, 245)',
    );

    await page.getByRole('button', { name: 'Switch to dark mode' }).click();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('.studio').first()).toHaveCSS(
      'background-color',
      'rgb(18, 20, 23)',
    );

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(
      page.getByRole('button', { name: 'Switch to light mode' }),
    ).toBeVisible();

    await page.getByRole('link', { name: /Get in touch/ }).click();
    await expect(page).toHaveURL('/contact');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('.studio').first()).toHaveCSS(
      'background-color',
      'rgb(18, 20, 23)',
    );
  });

  test('follows OS dark preference when no choice is stored', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('.studio').first()).toHaveCSS(
      'background-color',
      'rgb(18, 20, 23)',
    );
    await expect(
      page.getByRole('button', { name: 'Switch to light mode' }),
    ).toBeVisible();
  });
});
