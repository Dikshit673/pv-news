import assert from 'node:assert/strict';
import test from 'node:test';

import { savedStorySchema } from '../src/features/saved-stories/savedStories.validation.js';

const storyPayload = {
  source: { name: 'Daily Example' },
  author: 'Reporter',
  title: 'A saved headline',
  description: 'A short excerpt.',
  url: 'https://publisher.example/story',
  urlToImage: null,
  publishedAt: '2026-12-13T04:30:00.000Z',
};

test('normalizes saved stories to metadata without article body content', () => {
  const result = savedStorySchema.safeParse(storyPayload);

  assert.equal(result.success, true);
  if (!result.success) return;
  assert.equal(result.data.source.name, 'Daily Example');
  assert.equal(result.data.publishedAt.toISOString(), storyPayload.publishedAt);
  assert.equal('content' in result.data, false);
});

test('rejects unsafe article URLs and full article body fields', () => {
  assert.equal(
    savedStorySchema.safeParse({
      ...storyPayload,
      url: 'javascript:alert(1)',
    }).success,
    false
  );
  assert.equal(
    savedStorySchema.safeParse({
      ...storyPayload,
      content: 'Full article body',
    }).success,
    false
  );
});
