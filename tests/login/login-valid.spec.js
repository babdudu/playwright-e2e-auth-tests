import { test, expect } from '@playwright/test';
import { register, login } from '../actions.js';
import { validUser } from '../fakeUser.js';

test('registered user can log in', async ({ page }) => {
  const user = validUser();
  await register(page, user);
  await expect(page).toHaveURL(/auth\/login/); // wait for signup to finish
  await login(page, user.email, user.password);
  await expect(page).toHaveURL(/account/);
});
