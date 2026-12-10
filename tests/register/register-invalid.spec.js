import { test, expect } from '@playwright/test';
import users from '../../data/users.json';
import { register } from '../actions.js';
import { invalidUser } from '../fakeUser.js';

// One test per invalid user in users.json
for (const name of Object.keys(users.invalid)) {
  test(`register rejects invalid user: ${name}`, async ({ page }) => {
    await register(page, invalidUser(name));
    await expect(page).toHaveURL(/auth\/register/);
  });
}
