import { Router } from 'express';

import authRoutes from '@/features/auth/auth.routes.js';
import newsRoutes from '@/features/news/news.routes.js';
import savedStoriesRoutes from '@/features/saved-stories/savedStories.routes.js';
import { ApiError } from '@/shared/http/apiError.js';
import { sendResponse } from '@/shared/http/apiResponse.js';
import { validateClientOrigin } from '@/shared/middleware/validateClientOrigin.js';

const createV1Routes = (allowedClientOrigin: string) => {
  const router = Router();

  router.get('/health', (_req, res) =>
    sendResponse(res, 200, { status: 'ok' }, 'API is healthy.')
  );
  router.use(
    '/auth',
    validateClientOrigin(allowedClientOrigin),
    authRoutes
  );
  router.use('/news', newsRoutes);
  router.use('/saved-stories', savedStoriesRoutes);
  router.use((_req, _res, next) => {
    next(new ApiError(404, 'API endpoint not found.'));
  });

  return router;
};

export default createV1Routes;
