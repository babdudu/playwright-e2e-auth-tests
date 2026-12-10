export async function register(page, user) {
  await page.goto('/auth/register');
  await page.locator('[data-test="first-name"]').fill(user.firstName);
  await page.locator('[data-test="last-name"]').fill(user.lastName);
  await page.locator('[data-test="dob"]').fill(user.dob);
  if (user.country) await page.locator('[data-test="country"]').selectOption(user.country); // empty = leave the placeholder
  await page.locator('[data-test="postal_code"]').fill(user.postalCode);
  await page.locator('[data-test="house_number"]').fill(user.houseNumber);
  await page.locator('[data-test="street"]').fill(user.street);
  await page.locator('[data-test="city"]').fill(user.city);
  await page.locator('[data-test="state"]').fill(user.state);
  await page.locator('[data-test="phone"]').fill(user.phone);
  await page.locator('[data-test="email"]').fill(user.email);
  await page.locator('[data-test="password"]').fill(user.password);
  await page.locator('[data-test="register-submit"]').click();
}

export async function login(page, email, password) {
  await page.goto('/auth/login');
  await page.locator('[data-test="email"]').fill(email);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-submit"]').click();
}

export async function logout(page) {
  await page.locator('[data-test="nav-menu"]').click();
  await page.locator('[data-test="nav-sign-out"]').click();
}
