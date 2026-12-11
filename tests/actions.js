async function openNavItem(page, item) {
  await item.waitFor({ state: 'attached' }); // wait for the page to render the nav
  if (!(await item.isVisible())) {
    await page.getByRole('button', { name: 'Toggle navigation' }).click();
  }
}


export async function openLoginPage(page) {
  // Against the public demo site on CI, pause between tests so we don't send bursts of requests.
  // Not needed when BASE_URL points at our own copy of the shop.
  if (process.env.CI && !process.env.BASE_URL) await page.waitForTimeout(3000);
  await page.goto('/');
  const signIn = page.locator('[data-test="nav-sign-in"]');
  await openNavItem(page, signIn);
  await signIn.click();
}

// Home page -> "Sign in" -> "Register your account". Pass { navigate: false } if already on the form.
export async function register(page, user, { navigate = true } = {}) {
  if (navigate) {
    await openLoginPage(page);
    await page.locator('[data-test="register-link"]').click();
  }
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

// Home page -> "Sign in". Always starts from a fresh page load, even right after a signup,
// because on CI the page left behind by a signup sometimes doesn't show the login form.
export async function login(page, email, password) {
  await openLoginPage(page);
  await page.locator('[data-test="email"]').fill(email);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-submit"]').click();
}

export async function logout(page) {
  const userMenu = page.locator('[data-test="nav-menu"]');
  // Wait for the page to render the logged-in menu
  try {
    await userMenu.waitFor({ state: 'attached', timeout: 10_000 });
  } catch {
    await page.reload();
    await userMenu.waitFor({ state: 'attached' });
  }
  // On small screens the menu is collapsed behind a hamburger button
  if (!(await userMenu.isVisible())) {
    await page.getByRole('button', { name: 'Toggle navigation' }).click();
  }
  await userMenu.click();
  await page.locator('[data-test="nav-sign-out"]').click();
}
