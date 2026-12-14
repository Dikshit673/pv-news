import { createHash, randomBytes } from 'node:crypto';

import type { CookieOptions } from 'express';
import jwt from 'jsonwebtoken';

import { env } from '@/config/env.js';

const ACCESS_TOKEN_LIFETIME = '15m';
export const REFRESH_TOKEN_LIFETIME_MS = 30 * 24 * 60 * 60 * 1000;
export const REFRESH_COOKIE_NAME = 'pv_news_refresh';

export const hashRefreshToken = (token: string) =>
  createHash('sha256').update(token).digest('hex');

export const getAccessTokenSecret = () => {
  const secret = env.JWT_ACCESS_SECRET;
  if (!secret || Buffer.byteLength(secret, 'utf8') < 32) {
    throw new Error('JWT_ACCESS_SECRET must be at least 32 bytes.');
  }
  return secret;
};

export const createAccessToken = (userId: string) =>
  jwt.sign({}, getAccessTokenSecret(), {
    subject: userId,
    expiresIn: ACCESS_TOKEN_LIFETIME,
    algorithm: 'HS256',
  });

export const createRefreshToken = () => randomBytes(48).toString('base64url');

export const refreshCookieOptions = (): CookieOptions => ({
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/api/v1/auth',
  maxAge: REFRESH_TOKEN_LIFETIME_MS,
});
