import type { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';

import { connectToDatabase } from '@/config/database.js';
import { ApiError } from '@/shared/http/apiError.js';

import { getAccessTokenSecret } from './auth.tokens.js';

export const ensureDatabase: RequestHandler = (_req, _res, next) => {
  void connectToDatabase()
    .then(() => next())
    .catch(next);
};

export const ensureDatabaseForRefreshCookie =
  (cookieName: string): RequestHandler =>
  (req, _res, next) => {
    if (!req.cookies?.[cookieName]) return next();
    return ensureDatabase(req, _res, next);
  };

export const ensureAccessTokenSecret: RequestHandler = (_req, _res, next) => {
  try {
    getAccessTokenSecret();
    return next();
  } catch (error) {
    return next(error);
  }
};

export const ensureAccessTokenSecretForRefreshCookie =
  (cookieName: string): RequestHandler =>
  (req, _res, next) => {
    if (!req.cookies?.[cookieName]) return next();
    return ensureAccessTokenSecret(req, _res, next);
  };

export const requireAuth: RequestHandler = (req, _res, next) => {
  const authorization = req.get('authorization');
  const match = authorization?.match(/^Bearer\s+([^\s]+)$/i);

  if (!match) {
    return next(new ApiError(401, 'Authentication required.'));
  }

  const accessToken = match[1];
  if (!accessToken) {
    return next(new ApiError(401, 'Invalid access token.'));
  }

  try {
    const payload = jwt.verify(accessToken, getAccessTokenSecret(), {
      algorithms: ['HS256'],
    });
    if (typeof payload === 'string' || typeof payload.sub !== 'string') {
      return next(new ApiError(401, 'Invalid access token.'));
    }

    req.authUserId = payload.sub;
    return next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return next(new ApiError(401, 'Invalid or expired access token.'));
    }
    return next(error);
  }
};
