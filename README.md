# Playwright E2E Auth Tests

End-to-end tests for **signup, sign in and sign out** on
[practicesoftwaretesting.com](https://practicesoftwaretesting.com), built with
Playwright (JavaScript). The tests mimic real user behavior and check both successful
flows and failure cases, such as wrong credentials or unregistered users.

## Project structure

```
.github/workflows/      CI pipeline (GitHub Actions)
data/users.json         Fake user data: "valid" and "invalid" groups
tests/
  actions.js            Shared steps: register(), login(), logout()
  fakeUser.js           validUser() and invalidUser() build users from users.json
  register/
    register-valid.spec.js     valid signups
    register-invalid.spec.js   invalid signups
  login/
    login-valid.spec.js        successful login
    login-invalid.spec.js      failed logins
  logout/
    logout.spec.js             logout
playwright.config.js    Browsers, base URL, reporters
```

Files ending in `.spec.js` are the tests. `actions.js` and `fakeUser.js` are
helpers that the tests import.

## Setup

```bash
npm ci
npx playwright install --with-deps
```

## Running the tests

```bash
npx playwright test                              # everything
npx playwright test register                     # one folder
npx playwright test tests/login/login-invalid.spec.js   # one file
npx playwright test --project=chromium           # one browser
npx playwright test --headed                     # watch the browser
npx playwright show-report                       # open the HTML report
```

## Test data

`data/users.json` has two groups:

- **`valid`**: `base` (a fully valid user) plus valid variants, such as different email formats.
- **`invalid`**: a valid user with exactly one bad field per entry (name length, date of birth, password rules, email format, phone number).

`validUser(name)` and `invalidUser(name)` in `tests/fakeUser.js` build a user from these entries.
Every user gets a unique email on each run (`{id}` in a value is replaced with a unique number),
so signup can be re-run without "email already registered" errors.

The register spec files loop over the groups, so adding an entry to `users.json` adds a test.

## What is tested

### Success scenarios (the app should accept the action)

| Area     | Scenarios |
|----------|-----------|
| Register | the base valid user and each valid email variant is accepted |
| Login    | a registered user can log in |
| Logout   | a logged-in user can log out |

### Failure scenarios (the app should reject the action)

| Area     | Scenarios |
|----------|-----------|
| Register | each entry in the `invalid` group is rejected: short/long name, wrong-format/impossible/future date of birth, short password or one missing uppercase/number/special character, malformed emails, non-numeric/short/long phone |
| Login    | wrong password, unregistered user, empty fields |

## CI/CD

`.github/workflows/playwright.yml` runs on every push and pull request to `main`,
on a fresh Ubuntu runner:

1. check out this repo, and check out the open-source Practice Software Testing shop next to it
2. start the shop with Docker (`docker-compose.prod.yml`), wait for the database, and seed it
3. wait until the shop UI answers on `http://localhost:4200`
4. install Node, dependencies and the Playwright browsers (Chromium, Firefox, WebKit)
5. run the register, login, logout and flow suites as separate steps against the local shop,
   on every project in `playwright.config.js` (desktop Chromium, Firefox and WebKit, plus
   Pixel 7 and iPhone 15 mobile emulation)
6. upload the HTML reports (with traces) as an artifact

The tests point at the local shop through the `BASE_URL` environment variable
(`playwright.config.js` falls back to the public site when it isn't set).

**Why the app is started in CI.** The public demo site shows a bot-check page to
GitHub's runners, which made tests time out. Running our own copy of the shop
inside the pipeline removes that dependency, and the database is freshly seeded on every run.

A failing test fails the check, so branch protection can block a merge until it passes.
The same command, `npx playwright test`, runs the whole suite locally on all browsers and mobile devices.
