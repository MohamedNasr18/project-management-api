import { Response } from 'express';
import { ApiResponse } from '../types';

export const sendSuccess = <T>(
  res: Response,
  data: T,
  message = 'Success',
  statusCode = 200,
  meta?: ApiResponse<T>['meta']
): Response => {
  const response: ApiResponse<T> = { success: true, message, data };
  if (meta) response.meta = meta;
  return res.status(statusCode).json(response);
};

export const sendError = (
  res: Response,
  message: string,
  statusCode = 500,
  errors?: string[]
): Response => {
  const response: ApiResponse = { success: false, message };
  if (errors) (response as any).errors = errors;
  return res.status(statusCode).json(response);
};

export const getPaginationParams = (query: Record<string, unknown>) => {
  const page = Math.max(1, parseInt(String(query.page || 1)));
  const limit = Math.min(100, Math.max(1, parseInt(String(query.limit || 10))));
  const offset = (page - 1) * limit;
  const sortBy = String(query.sortBy || 'createdAt');
  const sortOrder = String(query.sortOrder || 'DESC').toUpperCase() === 'ASC' ? 1 : -1;

  return { page, limit, offset, sortBy, sortOrder };
};