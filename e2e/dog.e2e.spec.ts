
import { expect, test } from '@playwright/test';

test('retrieves dog image successfully on page load', async ({ page }) => {
  await Promise.all([
    page.waitForResponse(
      (response) =>
        response.url().includes('/api/dogs/random') && response.status() === 200
    ),
    page.goto('/')
  ]);

  const dogImage = page.getByRole('img', { name: 'Random dog' });
  await expect(dogImage).toBeVisible();

  const src = await dogImage.getAttribute('src');
  expect(src).toBeTruthy();
  expect(src).toMatch(/^https:\/\//);
});

test('retrieves dog image successfully when button is clicked', async ({ page }) => {
  await Promise.all([
    page.waitForResponse(
      (response) =>
        response.url().includes('/api/dogs/random') && response.status() === 200
    ),
    page.goto('/')
  ]);

  const refreshResponsePromise = page.waitForResponse(
    (response) =>
      response.url().includes('/api/dogs/random') && response.status() === 200
  );

  await page.getByRole('button', { name: 'Get Another Dog' }).click();
  await refreshResponsePromise;

  const dogImage = page.getByRole('img', { name: 'Random dog' });
  await expect(dogImage).toBeVisible();

  const src = await dogImage.getAttribute('src');
  expect(src).toBeTruthy();
  expect(src).toMatch(/^https:\/\//);
});

test('shows visible error text when API call fails', async ({ page }) => {
  await page.route('**/api/dogs/random', async (route) => {
    await route.abort();
  });

  await page.goto('/');

  const errorElement = page.getByText(/error/i);
  await expect(errorElement).toBeVisible();
});
