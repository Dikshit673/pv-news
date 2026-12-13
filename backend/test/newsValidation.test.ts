import assert from 'node:assert/strict';
import test from 'node:test';

import { newsQuerySchema } from '../src/features/news/news.validation.js';

test('normalizes query parameters and supplies defaults', () => {
  const result = newsQuerySchema.safeParse({
    q: '  local news ',
    page: '2',
    pageSize: '20',
    country: 'US',
  });

  assert.deepEqual(result, {
    success: true,
    data: {
      query: 'local news',
      page: 2,
      pageSize: 20,
      category: 'general',
      country: 'us',
    },
  });
});

test('rejects invalid categories and out-of-range pagination', () => {
  assert.equal(
    newsQuerySchema.safeParse({ category: 'world' }).success,
    false
  );
  assert.equal(
    newsQuerySchema.safeParse({ page: '0' }).success,
    false
  );
  assert.equal(
    newsQuerySchema.safeParse({ pageSize: '101' }).success,
    false
  );
});
