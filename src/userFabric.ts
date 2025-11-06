import { faker } from '@faker-js/faker';

export function createUser(overrides = {}) {
  return {
    id: faker.number.int({ min: 1, max: 9999 }),
    username: faker.internet.username(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    password: faker.internet.password(),
    phone: faker.phone.number(),
    userStatus: 1,
    ...overrides,
  };
}
