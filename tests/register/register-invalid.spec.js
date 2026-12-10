import { test, expect } from '@playwright/test';
import users from '../../data/users.json';
import { register } from '../actions.js';
import { invalidUser, validUser } from '../fakeUser.js';

// One test per invalid user in users.json
for (const name of Object.keys(users.invalid)) {
  test(`register rejects invalid user: ${name}`, async ({ page }) => {
    await register(page, invalidUser(name));
    await expect(page).toHaveURL(/auth\/register/);
  });
}

test('register rejects an email that is already registered', async ({ page }) => {
  const user = validUser();

  await register(page, user);                      // first signup works
  await expect(page).toHaveURL(/auth\/login/);     // wait until it finished

  await register(page, user);                      // same email again
  await expect(page).toHaveURL(/auth\/register/);  // rejected: still on the form
});
