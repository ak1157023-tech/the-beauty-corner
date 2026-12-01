import { z } from 'zod';

export const customerRegisterSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(8).max(24),
  email: z.string().trim().email().max(254).optional().or(z.literal('')),
  password: z.string().min(8).max(128),
}).strict();

export const customerLoginSchema = z.object({
  phone: z.string().trim().min(8).max(24),
  password: z.string().min(1).max(128),
}).strict();
