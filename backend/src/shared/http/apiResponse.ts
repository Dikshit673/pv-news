import type { Response } from 'express';

export class ApiResponse<T> {
  readonly success = true;
  public readonly statusCode: number;
  public readonly data: T;
  public readonly message: string;

  constructor(statusCode: number, data: T, message: string) {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
  }
}

export const sendResponse = <T>(
  res: Response,
  statusCode: number,
  data: T,
  message: string
) => res.status(statusCode).json(new ApiResponse(statusCode, data, message));
