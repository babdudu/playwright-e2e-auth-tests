import users from '../data/users.json';

// Every user gets a unique email, so signup can be re-run without "already registered" errors.
function build(fields = {}) {
  const email = `john.doe.${Date.now()}${Math.floor(Math.random() * 1000)}@example.com`;
  return { ...users.valid.base, email, ...fields };
}

// A fully valid user
export function validUser() {
  return build();
}

// A valid user with one bad field (a key from "invalid" in users.json)
export function invalidUser(type) {
  return build(users.invalid[type]);
}
