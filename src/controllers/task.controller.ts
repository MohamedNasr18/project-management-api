import { Response } from 'express';
import * as taskService from '../services/task.service';
import { sendSuccess, sendError } from '../utils/response';
import { AuthenticatedRequest } from '../types';

export const createTask = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const task = await taskService.createTask(
      req.params.projectId as string,
      req.user!.id,
      req.body
    );
    sendSuccess(res, { task }, 'Task created successfully', 201);
  } catch (error: any) {
    sendError(res, error.message || 'Failed to create task', error.statusCode || 500);
  }
};

export const getAllTasks = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { tasks, meta } = await taskService.getAllTasks(
      req.params.projectId as string,
      req.user!.id,
      req.query as Record<string, unknown>
    );
    sendSuccess(res, { tasks }, 'Tasks fetched successfully', 200, meta);
  } catch (error: any) {
    sendError(res, error.message || 'Failed to fetch tasks', error.statusCode || 500);
  }
};

export const getTaskById = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const task = await taskService.getTaskById(
      req.params.projectId as string,
      req.params.taskId as string,
      req.user!.id
    );
    sendSuccess(res, { task }, 'Task fetched successfully');
  } catch (error: any) {
    sendError(res, error.message || 'Failed to fetch task', error.statusCode || 500);
  }
};

export const updateTask = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const task = await taskService.updateTask(
      req.params.projectId as string,
      req.params.taskId as string,
      req.user!.id,
      req.body
    );
    sendSuccess(res, { task }, 'Task updated successfully');
  } catch (error: any) {
    sendError(res, error.message || 'Failed to update task', error.statusCode || 500);
  }
};

export const deleteTask = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    await taskService.deleteTask(
      req.params.projectId as string,
      req.params.taskId as string,
      req.user!.id
    );
    sendSuccess(res, null, 'Task deleted successfully');
  } catch (error: any) {
    sendError(res, error.message || 'Failed to delete task', error.statusCode || 500);
  }
};