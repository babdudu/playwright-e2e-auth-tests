import { test, expect } from '@playwright/test';
import { register, login, logout } from '../actions.js';
import { validUser } from '../fakeUser.js';

// Full user journey in one test: sign up -> sign in -> sign out -> sign in again
test('user can register, log in, log out and log back in', async ({ page }) => {
  const user = validUser();

  await register(page, user);
  await expect(page).toHaveURL(/auth\/login/);

  await login(page, user.email, user.password);
  await expect(page).toHaveURL(/account/);

  await logout(page);
  await expect(page).toHaveURL(/auth\/login/);
  await expect(page.locator('[data-test="nav-menu"]')).toHaveCount(0); // session is gone

  // the account still exists after logging out
  await login(page, user.email, user.password);
  await expect(page).toHaveURL(/account/);
});
