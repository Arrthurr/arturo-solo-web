import { test, expect } from '@playwright/test';

test('visitors can find the full price and start a conversation', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText(
    "You shouldn't have to ask around to know what's going on.",
  );
  await page.getByRole('link', { name: 'Pricing' }).click();
  await expect(page.locator('#services')).toBeInViewport();
  await expect(
    page.getByText('$15,000–$35,000 from design to launch'),
  ).toBeVisible();
  await expect(
    page.getByText(/That range includes the \$3,500 design fee/),
  ).toBeVisible();
  await page.locator('#contact').getByRole('link').click();
  await expect(page).toHaveURL('/contact');
});

test('the office sees both times on one visit', async ({ page }) => {
  await page.goto('/');
  const visit = page
    .getByRole('article')
    .filter({ hasText: 'Published for DMDL' });
  await visit.getByRole('button', { name: 'Check in' }).click();
  await expect(visit.getByText('9:04 AM', { exact: true })).toBeVisible();
  await visit.getByRole('button', { name: 'Check out' }).click();
  await expect(visit.getByRole('status')).toContainText(
    '9:04 AM and out at 11:02 AM',
  );
  await visit.getByRole('button', { name: /Reset/ }).click();
  await expect(visit.getByText('Pending')).toBeVisible();
});

test('shipping reserved books does not reduce availability again', async ({
  page,
}) => {
  await page.goto('/');
  const books = page
    .getByRole('article')
    .filter({ hasText: 'Joy for Books · Beta' });
  const counts = books.locator('.numbers strong');
  await books.getByText('Reserve 24 copies').click();
  await expect(counts).toHaveText(['120', '54', '66']);
  await books.getByText('Ship 24 copies').click();
  await expect(counts).toHaveText(['96', '30', '66']);
  await books.getByText('Try again').click();
  await expect(counts).toHaveText(['120', '30', '90']);
});
