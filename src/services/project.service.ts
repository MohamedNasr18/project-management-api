import Project, { IProject } from '../models/Project.model';
import { CreateProjectInput, UpdateProjectInput } from '../validations/project.validation';
import { getPaginationParams } from '../utils/response';

export const createProject = async (
  data: CreateProjectInput,
  userId: string
): Promise<IProject> => {
  const project = await Project.create({ ...data, owner: userId });
  return project;
};

export const getAllProjects = async (userId: string, query: Record<string, unknown>) => {
  const { page, limit, sortBy, sortOrder } = getPaginationParams(query);

  const filter = { owner: userId };

  const [projects, total] = await Promise.all([
    Project.find(filter)
      .sort({ [sortBy]: sortOrder as 1 | -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Project.countDocuments(filter),
  ]);

  return {
    projects,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getProjectById = async (
  projectId: string,
  userId: string
): Promise<IProject> => {
  const project = await Project.findOne({ _id: projectId, owner: userId });
  if (!project) {
    throw { statusCode: 404, message: 'Project not found' };
  }
  return project;
};

export const updateProject = async (
  projectId: string,
  userId: string,
  data: UpdateProjectInput
): Promise<IProject> => {
  const project = await Project.findOneAndUpdate(
    { _id: projectId, owner: userId },
    data,
    { new: true, runValidators: true }
  );
  if (!project) {
    throw { statusCode: 404, message: 'Project not found' };
  }
  return project;
};

export const deleteProject = async (
  projectId: string,
  userId: string
): Promise<void> => {
  const project = await Project.findOneAndDelete({ _id: projectId, owner: userId });
  if (!project) {
    throw { statusCode: 404, message: 'Project not found' };
  }
};