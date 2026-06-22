import { Response } from 'express';
import * as projectService from '../services/project.service';
import { sendSuccess, sendError } from '../utils/response';
import { AuthenticatedRequest } from '../types';

export const createProject = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const project = await projectService.createProject(req.body, req.user!.id);
    sendSuccess(res, { project }, 'Project created successfully', 201);
  } catch (error: any) {
    sendError(res, error.message || 'Failed to create project', error.statusCode || 500);
  }
};

export const getAllProjects = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { projects, meta } = await projectService.getAllProjects(
      req.user!.id,
      req.query as Record<string, unknown>
    );
    sendSuccess(res, { projects }, 'Projects fetched successfully', 200, meta);
  } catch (error: any) {
    sendError(res, error.message || 'Failed to fetch projects', error.statusCode || 500);
  }
};

export const getProjectById = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const project = await projectService.getProjectById(req.params.id as string, req.user!.id);
    sendSuccess(res, { project }, 'Project fetched successfully');
  } catch (error: any) {
    sendError(res, error.message || 'Failed to fetch project', error.statusCode || 500);
  }
};

export const updateProject = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const project = await projectService.updateProject(
      req.params.id as string,
      req.user!.id,
      req.body
    );
    sendSuccess(res, { project }, 'Project updated successfully');
  } catch (error: any) {
    sendError(res, error.message || 'Failed to update project', error.statusCode || 500);
  }
};

export const deleteProject = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    await projectService.deleteProject(req.params.id as string, req.user!.id);
    sendSuccess(res, null, 'Project deleted successfully');
  } catch (error: any) {
    sendError(res, error.message || 'Failed to delete project', error.statusCode || 500);
  }
};