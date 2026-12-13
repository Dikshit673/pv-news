import type { RequestHandler } from 'express';

import { ApiError } from '@/shared/http/apiError.js';

export const validateClientOrigin =
  (allowedOrigin: string): RequestHandler =>
  (req, _res, next) => {
    const requestOrigin = req.get('origin');
    if (requestOrigin && requestOrigin !== allowedOrigin) {
      return next(new ApiError(403, 'Origin is not allowed.'));
    }
    return next();
  };
