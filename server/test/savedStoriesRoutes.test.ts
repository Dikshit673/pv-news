import assert from 'node:assert/strict';
import test from 'node:test';

import axios from 'axios';

import app from '../src/app.js';

const testClient = axios.create({ validateStatus: () => true });

test('requires a bearer token to read saved stories', async () => {
  const server = app.listen(0);
  await new Promise<void>((resolve) => server.once('listening', resolve));

  try {
    const address = server.address();
    if (!address || typeof address === 'string') {
      throw new Error('Test server did not start on a TCP port.');
    }

    const response = await testClient.get(
      `http://127.0.0.1:${address.port}/api/v1/saved-stories`
    );

    assert.equal(response.status, 401);
    assert.equal(response.data.success, false);
    assert.equal(response.data.message, 'Authentication required.');
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
