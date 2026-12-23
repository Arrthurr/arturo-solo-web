import { test, expect } from '@playwright/test';

test('the inquiry form defaults to free and requires contact details', async ({
  page,
}) => {
  await page.goto('/contact');
  await expect(page.locator('h1')).toHaveText(
    'What’s hard to answer right now?',
  );
  await expect(page.getByLabel('Email Address*')).toBeVisible();
  await expect(page.getByLabel('Company Name*')).toBeVisible();
  await expect(page.getByLabel(/What happened/)).toBeVisible();
  await expect(
    page.getByRole('radio', { name: 'Free conversation' }),
  ).toBeChecked();
  await page.getByRole('button', { name: 'Send my message' }).click();
  await expect(page.getByLabel('Full Name*')).toBeFocused();
  await expect(page.locator('form :invalid')).toHaveCount(3);
});

test('a review request is preselected, invoiced separately and can be changed', async ({
  page,
}) => {
  await page.goto('/');
  await expect(
    page.getByText(
      /review fee counts toward design if you book it within 30 days/,
    ),
  ).toBeVisible();
  await page.getByRole('link', { name: /Request a Workaround Review/ }).click();
  await expect(
    page.getByRole('radio', { name: 'Workaround Review · $500' }),
  ).toBeChecked();
  await expect(page.getByText(/Stripe invoice/)).toBeVisible();
  const choice = () =>
    page.evaluate(() => new FormData(document.forms[0]).get('service'));
  expect(await choice()).toBe('workaround-review');
  await page.getByRole('radio', { name: 'Free conversation' }).check();
  expect(await choice()).toBe('free-conversation');
});
