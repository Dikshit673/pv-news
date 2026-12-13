import { Router } from 'express';

import { ApiError } from '@/shared/http/apiError.js';
import { sendResponse } from '@/shared/http/apiResponse.js';

import createV1Routes from './v1.routes.js';

const createRoutes = (allowedClientOrigin: string) => {
  const router = Router();

  router.get('/', (_req, res) => {
    return sendResponse(res, 200, { status: 'ok' }, 'API is healthy.');
  });

  router.use('/api/v1', createV1Routes(allowedClientOrigin));
  router.use((_req, _res, next) => {
    next(new ApiError(404, 'Route not found.'));
  });

  return router;
};

export default createRoutes;
