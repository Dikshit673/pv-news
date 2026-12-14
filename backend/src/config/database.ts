import mongoose from 'mongoose';

import { env } from './env.js';

let connectionPromise: Promise<typeof mongoose> | null = null;

mongoose.connection.on('disconnected', () => {
  connectionPromise = null;
});

export const connectToDatabase = async () => {
  if (mongoose.connection.readyState === 1) return;

  const uri = env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not configured.');
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(uri).catch((error: unknown) => {
      connectionPromise = null;
      throw error;
    });
  }

  await connectionPromise;
};
