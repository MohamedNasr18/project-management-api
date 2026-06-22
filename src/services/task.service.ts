import Task, { ITask } from '../models/Task.model';
import Project from '../models/Project.model';
import { CreateTaskInput, UpdateTaskInput } from '../validations/task.validation';
import { getPaginationParams } from '../utils/response';

const verifyProjectOwnership = async (
  projectId: string,
  userId: string
): Promise<void> => {
  const project = await Project.findOne({ _id: projectId, owner: userId });
  if (!project) {
    throw { statusCode: 404, message: 'Project not found' };
  }
};

export const createTask = async (
  projectId: string,
  userId: string,
  data: CreateTaskInput
): Promise<ITask> => {
  await verifyProjectOwnership(projectId, userId);

  const task = await Task.create({ ...data, project: projectId });
  return task;
};

export const getAllTasks = async (
  projectId: string,
  userId: string,
  query: Record<string, unknown>
) => {
  await verifyProjectOwnership(projectId, userId);

  const { page, limit, sortBy, sortOrder } = getPaginationParams(query);

  const filter: Record<string, unknown> = { project: projectId };
  if (query.status) filter.status = query.status;
  if (query.priority) filter.priority = query.priority;

  const [tasks, total] = await Promise.all([
    Task.find(filter)
     .sort({ [sortBy]: sortOrder as 1 | -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Task.countDocuments(filter),
  ]);

  return {
    tasks,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getTaskById = async (
  projectId: string,
  taskId: string,
  userId: string
): Promise<ITask> => {
  await verifyProjectOwnership(projectId, userId);

  const task = await Task.findOne({ _id: taskId, project: projectId });
  if (!task) {
    throw { statusCode: 404, message: 'Task not found' };
  }
  return task;
};

export const updateTask = async (
  projectId: string,
  taskId: string,
  userId: string,
  data: UpdateTaskInput
): Promise<ITask> => {
  await verifyProjectOwnership(projectId, userId);

  const task = await Task.findOneAndUpdate(
    { _id: taskId, project: projectId },
    data,
    { new: true, runValidators: true }
  );
  if (!task) {
    throw { statusCode: 404, message: 'Task not found' };
  }
  return task;
};

export const deleteTask = async (
  projectId: string,
  taskId: string,
  userId: string
): Promise<void> => {
  await verifyProjectOwnership(projectId, userId);

  const task = await Task.findOneAndDelete({ _id: taskId, project: projectId });
  if (!task) {
    throw { statusCode: 404, message: 'Task not found' };
  }
};