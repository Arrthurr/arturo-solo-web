import { test, expect } from '@playwright/test';

test.describe('Dark mode', () => {
  test('switches between Light, Dark, and System and persists choices', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.locator('html')).toHaveAttribute(
      'data-theme-preference',
      'system',
    );
    await expect(page.locator('.studio').first()).toHaveCSS(
      'background-color',
      'rgb(250, 249, 245)',
    );

    // Choose Dark explicitly
    await page.getByRole('button', { name: 'Color theme: System' }).click();
    await page.getByRole('menuitemradio', { name: 'Dark' }).click();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('html')).toHaveAttribute(
      'data-theme-preference',
      'dark',
    );
    await expect(page.locator('.studio').first()).toHaveCSS(
      'background-color',
      'rgb(18, 20, 23)',
    );

    // Persists across reload and navigation
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('html')).toHaveAttribute(
      'data-theme-preference',
      'dark',
    );
    await expect(
      page.getByRole('button', { name: 'Color theme: Dark' }),
    ).toBeVisible();

    await page.getByRole('link', { name: /Get in touch/ }).click();
    await expect(page).toHaveURL('/contact');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    // Switch back to System -> follows OS light scheme
    await page.getByRole('button', { name: 'Color theme: Dark' }).click();
    await page.getByRole('menuitemradio', { name: 'System' }).click();
    await expect(page.locator('html')).toHaveAttribute(
      'data-theme-preference',
      'system',
    );
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.locator('.studio').first()).toHaveCSS(
      'background-color',
      'rgb(250, 249, 245)',
    );
  });

  test('follows OS dark preference in System mode and reacts to OS changes', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('html')).toHaveAttribute(
      'data-theme-preference',
      'system',
    );
    await expect(page.locator('.studio').first()).toHaveCSS(
      'background-color',
      'rgb(18, 20, 23)',
    );
    await expect(
      page.getByRole('button', { name: 'Color theme: System' }),
    ).toBeVisible();

    await page.emulateMedia({ colorScheme: 'light' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  });
});
