import { test, expect } from '@playwright/test';

test('the inquiry form keeps the existing lead options and requires contact details', async ({
  page,
}) => {
  await page.goto('/contact');
  await expect(page.locator('h1')).toHaveText(
    'What’s hard to answer right now?',
  );
  await expect(page.getByLabel('Email Address*')).toBeVisible();
  await expect(page.getByLabel('Company Name*')).toBeVisible();
  await expect(page.getByLabel(/What happened/)).toBeVisible();
  await expect(page.locator('select option')).toHaveText([
    'Select an option',
    'Application design',
    'I’m not sure yet',
  ]);
  await page.getByRole('button', { name: 'Send my message' }).click();
  await expect(page.getByLabel('Full Name*')).toBeFocused();
  await expect(page.locator('form :invalid')).toHaveCount(4);
});
