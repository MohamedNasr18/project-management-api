import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    name: z
     .string()
     .min(2, 'Name must be at least 2 characters')
     .max(100, 'Name cannot exceed 100 characters')
     .trim(),
    email: z
      .string()
      .email('Please enter a valid email')
      .toLowerCase()
      .trim(),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters'),
    role: z.enum(['admin', 'member']).optional().default('member'),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z
      .string()
      .email('Please enter a valid email')
      .toLowerCase()
      .trim(),
    password: z.string(),
  }),
});

export type RegisterInput = z.infer<typeof registerSchema>['body'];
export type LoginInput = z.infer<typeof loginSchema>['body'];