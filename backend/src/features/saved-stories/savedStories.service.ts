import { Types } from 'mongoose';

import type { SavedStoryDocument } from '@/models/savedStory.model.js';
import SavedStoryModel from '@/models/savedStory.model.js';

import type { SavedStoryInput } from './savedStories.validation.js';

export type SavedStoryResponse = Omit<
  SavedStoryDocument,
  'userId' | 'publishedAt'
> & {
  saveId: string;
  publishedAt: string;
};

const toSavedStoryResponse = (
  story: SavedStoryDocument & { _id: Types.ObjectId }
): SavedStoryResponse => ({
  saveId: story._id.toString(),
  source: story.source,
  author: story.author,
  title: story.title,
  description: story.description,
  url: story.url,
  urlToImage: story.urlToImage,
  publishedAt: story.publishedAt.toISOString(),
});

const isDuplicateKeyError = (error: unknown) =>
  typeof error === 'object' &&
  error !== null &&
  'code' in error &&
  error.code === 11000;

export const listSavedStories = async (userId: string) => {
  const stories = await SavedStoryModel.find({
    userId: new Types.ObjectId(userId),
  }).sort({ createdAt: -1 });

  return stories.map(toSavedStoryResponse);
};

export const saveStory = async (userId: string, story: SavedStoryInput) => {
  const ownerId = new Types.ObjectId(userId);
  const filter = { userId: ownerId, url: story.url };

  try {
    const savedStory = await SavedStoryModel.findOneAndUpdate(
      filter,
      { $setOnInsert: { ...story, userId: ownerId } },
      { new: true, upsert: true, runValidators: true }
    );
    if (!savedStory)
      throw new Error('Saved story upsert returned no document.');
    return toSavedStoryResponse(savedStory);
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      const savedStory = await SavedStoryModel.findOne(filter);
      if (savedStory) return toSavedStoryResponse(savedStory);
    }
    throw error;
  }
};

export const deleteSavedStory = async (userId: string, saveId: string) => {
  const deletedStory = await SavedStoryModel.findOneAndDelete({
    _id: new Types.ObjectId(saveId),
    userId: new Types.ObjectId(userId),
  });

  return Boolean(deletedStory);
};
