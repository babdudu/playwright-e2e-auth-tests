import { test, expect } from '@playwright/test';
import { register } from '../actions.js';
import { validUser } from '../fakeUser.js';

test('register accepts a valid user', async ({ page }) => {
  await register(page, validUser());
  await expect(page).toHaveURL(/auth\/login/);
});
