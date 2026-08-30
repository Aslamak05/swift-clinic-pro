import test from 'node:test';
import assert from 'node:assert/strict';

import { ensureDefaultAdmin } from '../src/config/seedAdmin.js';

test('ensureDefaultAdmin creates the admin user when it is missing', async () => {
  const created = [];
  const stubUser = {
    findOne: async ({ email }) => {
      if (email === 'admin@medibook.com') return null;
      return null;
    },
    create: async (payload) => {
      created.push(payload);
      return { ...payload, _id: 'admin-1' };
    },
  };

  const result = await ensureDefaultAdmin({
    UserModel: stubUser,
    bcryptHash: async (value) => `hashed:${value}`,
    email: 'admin@medibook.com',
    password: 'Admin@12345',
  });

  assert.equal(result.created, true);
  assert.equal(created.length, 1);
  assert.equal(created[0].email, 'admin@medibook.com');
  assert.equal(created[0].role, 'admin');
});
