import { test, expect } from '@playwright/test';

test.describe('Retired workshop', () => {
  test('sends old workshop links to the homepage', async ({ page }) => {
    await page.goto('/workshop');
    await expect(page).toHaveURL('/');
  });

  test('keeps the confirmation page for past buyers without selling anything', async ({ page }) => {
    await page.goto('/workshop/confirmed?session_id=cs_past_buyer');

    await expect(page.getByRole('heading', { level: 1 })).toContainText('Thank you for joining the workshop');
    await expect(page.getByText(/start@arturosolo\.com with your receipt/)).toBeVisible();
    await expect(page.getByRole('main').getByRole('button')).toHaveCount(0);
    await expect(page.getByText('$1,200')).toHaveCount(0);
  });
});
