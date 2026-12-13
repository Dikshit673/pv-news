import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

import RefreshToken from '@/models/refreshToken.model.js';
import User, { type UserRecord } from '@/models/user.model.js';

import {
  createAccessToken,
  createRefreshToken,
  hashRefreshToken,
  REFRESH_TOKEN_LIFETIME_MS,
} from './auth.tokens.js';
import type { Credentials } from './auth.validation.js';

export type PublicUser = {
  id: string;
  email: string;
};

export type AuthSession = {
  accessToken: string;
  refreshToken: string;
  user: PublicUser;
};

const toPublicUser = (user: UserRecord): PublicUser => ({
  id: user._id.toString(),
  email: user.email,
});

export const createUser = async ({ email, password }: Credentials) => {
  const passwordHash = await bcrypt.hash(password, 12);
  try {
    return await User.create({ email, passwordHash });
  } catch (error) {
    if (
      error instanceof mongoose.mongo.MongoServerError &&
      error.code === 11000
    ) {
      return null;
    }
    throw error;
  }
};

export const authenticateUser = async ({ email, password }: Credentials) => {
  const user = await User.findOne({ email }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return null;
  }
  return user;
};

export const createSession = async (user: UserRecord): Promise<AuthSession> => {
  const accessToken = createAccessToken(user._id.toString());
  const refreshToken = createRefreshToken();

  await RefreshToken.create({
    userId: user._id,
    tokenHash: hashRefreshToken(refreshToken),
    expiresAt: new Date(Date.now() + REFRESH_TOKEN_LIFETIME_MS),
  });

  return {
    accessToken,
    refreshToken,
    user: toPublicUser(user),
  };
};

export const rotateRefreshToken = async (token: string) => {
  const storedToken = await RefreshToken.findOneAndDelete({
    tokenHash: hashRefreshToken(token),
    expiresAt: { $gt: new Date() },
  });
  if (!storedToken) return null;

  const user = await User.findById(storedToken.userId);
  if (!user) return null;
  return createSession(user);
};

export const revokeRefreshToken = (token: string) =>
  RefreshToken.findOneAndDelete({ tokenHash: hashRefreshToken(token) });

export const findPublicUser = async (userId: string) => {
  const user = await User.findById(userId);
  return user ? toPublicUser(user) : null;
};
