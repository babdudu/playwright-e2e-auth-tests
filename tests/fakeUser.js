import users from '../data/users.json';

function build(fields, overrides) {
  const id = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  const user = { ...users.valid.base, email: `john.doe.${id}@example.com`, ...fields, ...overrides };
  for (const key in user) user[key] = user[key].replaceAll('{id}', id);
  return user;
}

// Valid user
export function validUser(type = 'base', overrides = {}) {
  return build(users.valid[type], overrides);
}

// Valid user with one bad field
export function invalidUser(type, overrides = {}) {
  return build(users.invalid[type], overrides);
}
