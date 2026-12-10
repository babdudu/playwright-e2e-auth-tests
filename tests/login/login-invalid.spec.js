import { test, expect } from '@playwright/test';
import { register, login } from '../actions.js';
import { validUser } from '../fakeUser.js';

const loginError = (page) => page.locator('[data-test="login-error"]');

test('login rejects a wrong password', async ({ page }) => {
  const user = validUser();
  await register(page, user);
  await expect(page).toHaveURL(/auth\/login/); // wait for signup to finish
  await login(page, user.email, 'WrongPass!1');
  await expect(loginError(page)).toBeVisible();
  await expect(page).toHaveURL(/auth\/login/);
});

test('login rejects an unregistered user', async ({ page }) => {
  const ghost = validUser(); 
  await login(page, ghost.email, ghost.password);
  await expect(loginError(page)).toBeVisible();
  await expect(page).toHaveURL(/auth\/login/);
});

test('login rejects empty fields', async ({ page }) => {
  await page.goto('/auth/login', { waitUntil: 'domcontentloaded' });
  await page.locator('[data-test="login-submit"]').click();
  await expect(page).toHaveURL(/auth\/login/);
});
