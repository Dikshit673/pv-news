import type { ErrorRequestHandler } from 'express';

import { ApiError } from '@/shared/http/apiError.js';

export const errorHandler: ErrorRequestHandler = (
  error,
  _req,
  res,
  next
) => {
  if (res.headersSent) return next(error);

  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({
      success: false,
      statusCode: error.statusCode,
      message: error.message,
      errors: error.errors,
    });
  }

  const errorName = error instanceof Error ? error.name : 'UnknownError';
  console.error('API request failed:', errorName);
  return res.status(500).json({
    success: false,
    statusCode: 500,
    message: 'An unexpected server error occurred.',
    errors: null,
  });
};
