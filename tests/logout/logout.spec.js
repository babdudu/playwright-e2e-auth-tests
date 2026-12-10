import { test, expect } from '@playwright/test';
import { register, login, logout } from '../actions.js';
import { validUser } from '../fakeUser.js';

test('logged-in user can log out', async ({ page }) => {
  const user = validUser();
  await register(page, user);
  await expect(page).toHaveURL(/auth\/login/); // wait for signup to finish
  await login(page, user.email, user.password);
  await expect(page).toHaveURL(/account/);
  await logout(page);
  await expect(page).toHaveURL(/auth\/login/);
  await expect(page.locator('[data-test="nav-menu"]')).toHaveCount(0); // session is gone
});
