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

// Needs two signups, so it can't be a single entry in users.json
test('register rejects an email that is already registered', async ({ page, browser, baseURL, viewport, userAgent, isMobile, hasTouch, deviceScaleFactor }) => {
  const user = validUser();

  await register(page, user);                      // first signup works
  await expect(page).toHaveURL(/auth\/login/);     // wait until it finished

  // a second visitor (fresh browser, same device settings) tries the same email
  const secondVisitor = await browser.newContext({ baseURL, viewport, userAgent, isMobile, hasTouch, deviceScaleFactor });
  const page2 = await secondVisitor.newPage();
  await register(page2, user);

  await expect(page2.locator('[data-test="register-error"]')).toContainText('already exists');
  await expect(page2).toHaveURL(/auth\/register/);
  await secondVisitor.close();
});
