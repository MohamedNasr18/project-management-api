import { Request, Response } from 'express';
import * as authService from '../services/auth.service';
import { sendSuccess, sendError } from '../utils/response';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { user, token } = await authService.registerUser(req.body);
    sendSuccess(res, { user, token }, 'User registered successfully', 201);
  } catch (error: any) {
    sendError(res, error.message || 'Registration failed', error.statusCode || 500);
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { user, token } = await authService.loginUser(req.body);
    sendSuccess(res, { user, token }, 'Login successful');
  } catch (error: any) {
    sendError(res, error.message || 'Login failed', error.statusCode || 500);
  }
};

export const getMe = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await import('../models/User.model').then((m) =>
      m.default.findById((req as any).user.id)
    );
    if (!user) {
      sendError(res, 'User not found', 404);
      return;
    }
    sendSuccess(res, { user }, 'User fetched successfully');
  } catch (error: any) {
    sendError(res, error.message || 'Failed to get user', 500);
  }
};