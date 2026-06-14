import bcrypt from 'bcryptjs';
import { faker } from '@faker-js/faker';
import type { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import type { User } from '~/modules/users/entities/user.entity';
import { ADMIN, ADMIN_ID, MENTOR, MENTOR_ID, STUDENT, STUDENT_ID } from '../const/shared-data';
import { randomUUID } from 'node:crypto';

type MockUserRole = {
  id_user: string;
  id_role: number;
};

type MockUserResult = {
  users: QueryDeepPartialEntity<User>[];
  userRoles: MockUserRole[];
};

// Explicitly pre-generate static references so downstream domain seeders can import them directly
// Synchronous hash generation is used since these are evaluated at initialization time
const passwordGlobalHashed = bcrypt.hashSync(ADMIN.password, 10);

export const mockMentorUsers = Array.from({ length: 5 }, () => {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  return {
    id: randomUUID(),
    name: `${firstName} ${lastName}`,
    email: faker.internet.email({ firstName, lastName }).toLowerCase(),
    password: passwordGlobalHashed,
  };
});

export const mockStudentUsers = Array.from({ length: 5 }, () => {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  return {
    id: randomUUID(),
    name: `${firstName} ${lastName}`,
    email: faker.internet.email({ firstName, lastName }).toLowerCase(),
    password: passwordGlobalHashed,
  };
});

mockMentorUsers[0] = {
  id: MENTOR_ID,
  name: MENTOR.name,
  email: MENTOR.email,
  password: passwordGlobalHashed,
};

mockStudentUsers[0] = {
  id: STUDENT_ID,
  name: STUDENT.name,
  email: STUDENT.email,
  password: passwordGlobalHashed,
};

export const mockUser = (): MockUserResult => {
  const users: QueryDeepPartialEntity<User>[] = [];
  const userRoles: MockUserRole[] = [];

  const adminUser = {
    id: ADMIN_ID,
    name: ADMIN.name,
    email: ADMIN.email,
    password: passwordGlobalHashed,
    roles: [],
  };

  // 1. Push Core Fixed Infrastructure Accounts
  users.push(adminUser);

  // Assign Role to Core Admin Account
  userRoles.push({ id_user: ADMIN_ID, id_role: 1 });

  // 2. Push Dedicated Reusable Mentors & Students to the main table injection array.
  // Index 0 for each collection is pinned to shared-data.ts accounts for deterministic full-flow testing.
  for (const mentor of mockMentorUsers) {
    users.push({ ...mentor, roles: [] });
    userRoles.push({ id_user: mentor.id, id_role: 2 }); // Role ID 2: Mentor
  }

  for (const student of mockStudentUsers) {
    users.push({ ...student, roles: [] });
    userRoles.push({ id_user: student.id, id_role: 3 }); // Role ID 3: Student
  }

  // 3. Maintain your original mass random stress-test iterations loop
  for (let i = 0; i < 350; i++) {
    const userId = faker.string.uuid();
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    users.push({
      id: userId,
      name: `${firstName} ${lastName}`,
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      password: passwordGlobalHashed,
      roles: [],
    });

    userRoles.push({
      id_user: userId,
      id_role: 3, // Role ID 3: Student
    });
  }

  return { users, userRoles };
};
