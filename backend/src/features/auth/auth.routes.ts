import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';

import { ApiError } from '@/shared/http/apiError.js';
import { asyncHandler } from '@/shared/middleware/asyncHandler.js';

import {
  currentUser,
  login,
  logout,
  refresh,
  register,
} from './auth.controller.js';
import {
  ensureAccessTokenSecret,
  ensureAccessTokenSecretForRefreshCookie,
  ensureDatabase,
  ensureDatabaseForRefreshCookie,
  requireAuth,
} from './auth.middleware.js';
import { REFRESH_COOKIE_NAME } from './auth.tokens.js';

const router = Router();
const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.path === '/refresh' && !req.cookies?.[REFRESH_COOKIE_NAME],
  handler: (_req, _res, next) =>
    next(
      new ApiError(429, 'Too many authentication attempts. Try again later.')
    ),
});

router.post(
  '/register',
  authRateLimit,
  ensureAccessTokenSecret,
  ensureDatabase,
  asyncHandler(register)
);
router.post(
  '/login',
  authRateLimit,
  ensureAccessTokenSecret,
  ensureDatabase,
  asyncHandler(login)
);
router.post(
  '/refresh',
  authRateLimit,
  ensureAccessTokenSecretForRefreshCookie(REFRESH_COOKIE_NAME),
  ensureDatabaseForRefreshCookie(REFRESH_COOKIE_NAME),
  asyncHandler(refresh)
);
router.post(
  '/logout',
  ensureDatabaseForRefreshCookie(REFRESH_COOKIE_NAME),
  asyncHandler(logout)
);
router.get('/me', requireAuth, ensureDatabase, asyncHandler(currentUser));

export default router;
