import type { Response } from 'express';

import { ApiError } from '@/shared/http/apiError.js';
import { sendResponse } from '@/shared/http/apiResponse.js';
import type { AsyncRouteHandler } from '@/shared/middleware/asyncHandler.js';

import {
  authenticateUser,
  type AuthSession,
  createSession,
  createUser,
  findPublicUser,
  revokeRefreshToken,
  rotateRefreshToken,
} from './auth.service.js';
import { REFRESH_COOKIE_NAME, refreshCookieOptions } from './auth.tokens.js';
import { parseCredentials } from './auth.validation.js';

const sendSession = (
  res: Response,
  session: AuthSession,
  statusCode: number
) => {
  res.cookie(REFRESH_COOKIE_NAME, session.refreshToken, refreshCookieOptions());
  const { refreshToken: _refreshToken, ...publicSession } = session;
  const message =
    statusCode === 201
      ? 'Account created successfully.'
      : 'Signed in successfully.';
  return sendResponse(res, statusCode, publicSession, message);
};

const clearRefreshCookie = (res: Response) => {
  const { maxAge: _maxAge, ...options } = refreshCookieOptions();
  res.clearCookie(REFRESH_COOKIE_NAME, options);
};

const readCredentials = (input: unknown) => {
  const result = parseCredentials(input);
  if ('error' in result) {
    throw new ApiError(400, result.error);
  }
  return result.credentials;
};

export const register: AsyncRouteHandler = async (req, res) => {
  const credentials = readCredentials(req.body);
  const user = await createUser(credentials);
  if (!user) {
    throw new ApiError(409, 'An account already exists for this email.');
  }

  return sendSession(res, await createSession(user), 201);
};

export const login: AsyncRouteHandler = async (req, res) => {
  const credentials = readCredentials(req.body);
  const user = await authenticateUser(credentials);
  if (!user) {
    throw new ApiError(401, 'Email or password is incorrect.');
  }

  return sendSession(res, await createSession(user), 200);
};

export const refresh: AsyncRouteHandler = async (req, res) => {
  const refreshToken = req.cookies?.[REFRESH_COOKIE_NAME];
  if (!refreshToken) {
    throw new ApiError(401, 'Refresh token is missing.');
  }

  const session = await rotateRefreshToken(refreshToken);
  if (!session) {
    clearRefreshCookie(res);
    throw new ApiError(401, 'Refresh token is invalid or expired.');
  }

  return sendSession(res, session, 200);
};

export const logout: AsyncRouteHandler = async (req, res) => {
  const refreshToken = req.cookies?.[REFRESH_COOKIE_NAME];
  if (refreshToken) await revokeRefreshToken(refreshToken);
  clearRefreshCookie(res);
  return sendResponse(res, 200, null, 'Signed out successfully.');
};

export const currentUser: AsyncRouteHandler = async (req, res) => {
  if (!req.authUserId) {
    throw new ApiError(401, 'Authentication required.');
  }
  const user = await findPublicUser(req.authUserId);
  if (!user) {
    throw new ApiError(401, 'Account no longer exists.');
  }
  return sendResponse(res, 200, { user }, 'Current user loaded.');
};
