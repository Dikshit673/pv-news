import type { RequestHandler } from 'express';

import { ApiError } from '@/shared/http/apiError.js';
import { sendResponse } from '@/shared/http/apiResponse.js';
import { asyncHandler } from '@/shared/middleware/asyncHandler.js';

import { defaultNewsParams } from './news.constants.js';
import { fetchHeadlines } from './news.service.js';
import { newsQuerySchema } from './news.validation.js';

export const getHeadlines: RequestHandler = asyncHandler(async (req, res) => {
  const result = newsQuerySchema.safeParse({
    ...defaultNewsParams,
    ...req.query,
  });

  if (!result.success) {
    throw new ApiError(
      400,
      result.error.issues[0]?.message ?? 'Invalid news query.',
      result.error.issues
    );
  }

  res.set('Cache-Control', 'public, max-age=3600');
  const data = await fetchHeadlines(result.data);

  return sendResponse(res, 200, data, 'News fetched successfully.');
});
