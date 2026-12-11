import { test, expect } from '@playwright/test';
import users from '../../data/users.json';
import { register } from '../actions.js';
import { invalidUser, validUser } from '../fakeUser.js';

// One test per invalid user in users.json
for (const name of Object.keys(users.invalid)) {
  test(`register rejects invalid user: ${name} @full`, async ({ page }) => {
    await register(page, invalidUser(name));
    await expect(page).toHaveURL(/auth\/register/);
  });
}

// Needs two signups, so it can't be a single entry in users.json
test('register rejects an email that is already registered', async ({ page }) => {
  const user = validUser();

  await register(page, user);                      // first signup works
  await expect(page).toHaveURL(/auth\/login/);     // wait until it finished

  // go back to the form the way a user would: via the link on the login page
  await page.locator('[data-test="register-link"]').click();
  await register(page, user, { navigate: false });     // same email again

  await expect(page.locator('[data-test="register-error"]')).toContainText('already exists');
  await expect(page).toHaveURL(/auth\/register/);
});
