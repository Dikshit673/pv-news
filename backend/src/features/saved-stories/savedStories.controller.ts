import type { RequestHandler } from 'express';
import { z } from 'zod';

import { ApiError } from '@/shared/http/apiError.js';
import { sendResponse } from '@/shared/http/apiResponse.js';
import { asyncHandler } from '@/shared/middleware/asyncHandler.js';

import {
  deleteSavedStory,
  listSavedStories,
  saveStory,
} from './savedStories.service.js';
import { savedStorySchema } from './savedStories.validation.js';

const savedStoryIdSchema = z.string().regex(/^[\da-f]{24}$/i);

const getUserId = (userId: string | undefined) => {
  if (!userId) throw new ApiError(401, 'Authentication required.');
  return userId;
};

export const getSavedStories: RequestHandler = asyncHandler(
  async (req, res) => {
    const savedStories = await listSavedStories(getUserId(req.authUserId));
    return sendResponse(
      res,
      200,
      savedStories,
      'Saved stories loaded successfully.'
    );
  }
);
export const createSavedStory: RequestHandler = asyncHandler(
  async (req, res) => {
    const result = savedStorySchema.safeParse(req.body);
    if (!result.success) {
      throw new ApiError(
        400,
        result.error.issues[0]?.message ?? 'Invalid saved story.',
        result.error.issues
      );
    }

    const savedStory = await saveStory(
      getUserId(req.authUserId),
      result.data
    );
    return sendResponse(res, 200, savedStory, 'Story saved successfully.');
  }
);

export const removeSavedStory: RequestHandler = asyncHandler(
  async (req, res) => {
    const parsedId = savedStoryIdSchema.safeParse(req.params.id);
    if (!parsedId.success) {
      throw new ApiError(400, 'Invalid saved story ID.');
    }

    const deleted = await deleteSavedStory(
      getUserId(req.authUserId),
      parsedId.data
    );
    if (!deleted) throw new ApiError(404, 'Saved story not found.');

    return sendResponse(
      res,
      200,
      { saveId: parsedId.data },
      'Story removed successfully.'
    );
  }
);
