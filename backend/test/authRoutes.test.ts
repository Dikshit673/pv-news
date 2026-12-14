import assert from 'node:assert/strict';
import test from 'node:test';

import axios, { type AxiosResponse } from 'axios';

import app from '../src/app.js';

const testClient = axios.create({ validateStatus: () => true });

test('requires a bearer token for the current-user endpoint', async () => {
  const server = app.listen(0);
  await new Promise<void>((resolve) => server.once('listening', resolve));

  try {
    const address = server.address();
    if (!address || typeof address === 'string') {
      throw new Error('Test server did not start on a TCP port.');
    }
    const response = await testClient.get(
      `http://127.0.0.1:${address.port}/api/v1/auth/me`
    );
    assert.equal(response.status, 401);
    assert.equal(response.headers['x-content-type-options'], 'nosniff');
    assert.deepEqual(response.data, {
      success: false,
      statusCode: 401,
      message: 'Authentication required.',
      errors: null,
    });
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});

test('does not rate-limit refresh probes when the HttpOnly cookie is missing', async () => {
  const server = app.listen(0);
  await new Promise<void>((resolve) => server.once('listening', resolve));

  try {
    const address = server.address();
    if (!address || typeof address === 'string') {
      throw new Error('Test server did not start on a TCP port.');
    }
    for (let attempt = 0; attempt < 11; attempt += 1) {
      const response: AxiosResponse = await testClient.post(
        `http://127.0.0.1:${address.port}/api/v1/auth/refresh`
      );
      assert.equal(response.status, 401);
      assert.deepEqual(response.data, {
        success: false,
        statusCode: 401,
        message: 'Refresh token is missing.',
        errors: null,
      });
    }
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});

test('returns a structured health response from the versioned API', async () => {
  const server = app.listen(0);
  await new Promise<void>((resolve) => server.once('listening', resolve));

  try {
    const address = server.address();
    if (!address || typeof address === 'string') {
      throw new Error('Test server did not start on a TCP port.');
    }

    const response = await testClient.get(
      `http://127.0.0.1:${address.port}/api/v1/health`
    );
    assert.equal(response.status, 200);
    assert.deepEqual(response.data, {
      success: true,
      statusCode: 200,
      message: 'API is healthy.',
      data: { status: 'ok' },
    });
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});

test('returns structured validation errors for invalid versioned API queries', async () => {
  const server = app.listen(0);
  await new Promise<void>((resolve) => server.once('listening', resolve));

  try {
    const address = server.address();
    if (!address || typeof address === 'string') {
      throw new Error('Test server did not start on a TCP port.');
    }

    const response = await testClient.get(
      `http://127.0.0.1:${address.port}/api/v1/news?pageSize=101`
    );
    const { data: body } = response;

    assert.equal(response.status, 400);
    assert.equal(body.success, false);
    assert.equal(body.statusCode, 400);
    assert.equal(typeof body.message, 'string');
    assert.equal(body.errors[0].path[0], 'pageSize');
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
