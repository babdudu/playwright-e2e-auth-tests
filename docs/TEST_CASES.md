# Test cases

Target app: [Practice Software Testing](https://practicesoftwaretesting.com), run in CI from its own Docker copy.
Every test creates its own user with a unique email, so tests don't depend on each other and can be re-run.
All tests run on Chromium, Firefox, WebKit, Pixel 7 and iPhone 15 (emulated).

## Register (`tests/register/`)

| Scenario | Data | Expected result | Type |
|----------|------|-----------------|------|
| Register with all fields valid | `valid.base` | Account created, redirected to the login page | Valid |
| Register with an email that is already registered | same user submitted twice, the second time from a fresh browser | Error "A customer with this email address already exists.", stays on the register form | Invalid |
| First name left empty | `firstNameEmpty` | Rejected: stays on the register form | Invalid |
| Last name left empty | `lastNameEmpty` | Rejected: stays on the register form | Invalid |
| Date of birth left empty | `dobEmpty` | Rejected: stays on the register form | Invalid |
| Country left empty | `countryEmpty` | Rejected: stays on the register form | Invalid |
| Postal code left empty | `postalCodeEmpty` | Rejected: stays on the register form | Invalid |
| House number left empty | `houseNumberEmpty` | Rejected: stays on the register form | Invalid |
| Street left empty | `streetEmpty` | Rejected: stays on the register form | Invalid |
| City left empty | `cityEmpty` | Rejected: stays on the register form | Invalid |
| State left empty | `stateEmpty` | Rejected: stays on the register form | Invalid |
| Phone left empty | `phoneEmpty` | Rejected: stays on the register form | Invalid |
| Email left empty | `emailEmpty` | Rejected: stays on the register form | Invalid |
| Password left empty | `passwordEmpty` | Rejected: stays on the register form | Invalid |
| First and last name: 1 character each (`A`, `B`) | `shortName` | Rejected: stays on the register form | Invalid |
| First and last name: 101 characters each | `longName` | Rejected: stays on the register form | Invalid |
| Date of birth: `10-05-1995` | `dobWrongFormat` | Rejected: stays on the register form | Invalid |
| Date of birth: `1995-13-45` | `dobImpossibleDate` | Rejected: stays on the register form | Invalid |
| Date of birth: `2999-01-01` | `dobFuture` | Rejected: stays on the register form | Invalid |
| Password: `Ab1!` | `passwordTooShort` | Rejected: stays on the register form | Invalid |
| Password: `zq7#vlm!x9kp2r` | `passwordNoUppercase` | Rejected: stays on the register form | Invalid |
| Password: `Zq#vLm!xKpRt` | `passwordNoNumber` | Rejected: stays on the register form | Invalid |
| Password: `Zq7vLmx9Kp2r` | `passwordNoSpecial` | Rejected: stays on the register form | Invalid |
| Email: `johndoe.example.com` | `emailNoAtSign` | Rejected: stays on the register form | Invalid |
| Email: `john@` | `emailNoDomain` | Rejected: stays on the register form | Invalid |
| Email: `@example.com` | `emailNoUsername` | Rejected: stays on the register form | Invalid |
| Email: `john@@example.com` | `emailDoubleAt` | Rejected: stays on the register form | Invalid |
| Email: `john@example` | `emailNoTld` | Rejected: stays on the register form | Invalid |
| Phone: `abcdefghij` | `phoneLetters` | Rejected: stays on the register form | Invalid |
| Phone: `123` | `phoneTooShort` | Rejected: stays on the register form | Invalid |
| Phone: `5551234567890123456789` | `phoneTooLong` | Rejected: stays on the register form | Invalid |
| Email: `john doe@example.com` | `emailWithSpaces` | Rejected: stays on the register form | Invalid |

Each of the invalid cases is a valid user with exactly one bad field, taken from the `invalid` group in `data/users.json`.

## Login (`tests/login/`)

| Scenario | Expected result | Type |
|----------|-----------------|------|
| Log in with the credentials of a newly registered user | Logged in, lands on the account page | Valid |
| Log in with a correct email and a wrong password | Login error shown, stays on the login page | Invalid |
| Log in with an email that was never registered | Login error shown, stays on the login page | Invalid |
| Submit the login form with empty fields | Not submitted, stays on the login page | Invalid |

## Logout (`tests/logout/`)

| Scenario | Expected result | Type |
|----------|-----------------|------|
| A logged-in user signs out | Back on the login page, the logged-in menu is gone | Valid |

## Full journey (`tests/flow/`)

| Scenario | Expected result | Type |
|----------|-----------------|------|
| Register, log in, log out, then log in again with the same account | Every step succeeds; the second login proves the account still exists after logging out | Valid |

## Summary

| Area | Tests |
|------|-------|
| Register | 32 |
| Login | 4 |
| Logout | 1 |
| Full journey | 1 |
| **Total** | **38** (each runs on 5 browser/device projects) |
