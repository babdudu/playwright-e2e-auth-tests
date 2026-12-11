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

`.github/workflows/playwright.yml` runs on every push and pull request to `main`.
It starts one job per suite (register, login, logout, flow), each on a fresh
Ubuntu runner:

1. check out the code and install Node and dependencies (`npm ci`)
2. install Chromium (`npx playwright install --with-deps chromium`)
3. run that suite on Chromium, skipping tests tagged `@full`
4. upload the HTML report (with traces) as an artifact

A failing test fails the check, so branch protection can block a merge until it passes.

**CI runs a smaller set than a local run.** The demo site shows a bot-check page
to GitHub's runners when they send many requests, which makes tests time out.
So CI runs only the core tests on Chromium. The 30 invalid-register cases
(tagged `@full`) and the other browsers and mobile devices run locally:

```bash
npx playwright test                         # everything: all browsers, mobile, @full cases
npx playwright test --grep-invert "@full"   # what CI runs (add --project=chromium)
```

To run the full suite in CI as well, run the app itself in the workflow
(for example with Docker) so the tests don't depend on a public site.
