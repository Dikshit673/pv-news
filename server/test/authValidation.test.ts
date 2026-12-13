import assert from 'node:assert/strict';
import test from 'node:test';

import { parseCredentials } from '../src/features/auth/auth.validation.js';

test('normalizes email and accepts a valid password', () => {
  const result = parseCredentials({
    email: '  News.User@Example.com ',
    password: 'a-safe-password',
  });

  assert.deepEqual(result, {
    credentials: {
      email: 'news.user@example.com',
      password: 'a-safe-password',
    },
  });
});

test('rejects malformed email and passwords outside bcrypt limits', () => {
  const invalidEmail = parseCredentials({
    email: 'not-an-email',
    password: 'a-safe-password',
  });
  assert.ok('error' in invalidEmail);
  if ('error' in invalidEmail) {
    assert.match(invalidEmail.error, /valid email/);
  }

  const shortPassword = parseCredentials({
    email: 'user@example.com',
    password: 'short',
  });
  assert.ok('error' in shortPassword);
  if ('error' in shortPassword) {
    assert.match(shortPassword.error, /at least 8 characters/);
  }

  const longPassword = parseCredentials({
    email: 'user@example.com',
    password: 'a'.repeat(73),
  });
  assert.ok('error' in longPassword);
  if ('error' in longPassword) {
    assert.match(longPassword.error, /72 bytes/);
  }
});
