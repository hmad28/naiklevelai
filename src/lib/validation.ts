import { z } from "zod";

export const emailSchema = z.string().trim().email().max(180).toLowerCase();

export const passwordSchema = z
  .string()
  .min(8, "Password minimal 8 karakter.")
  .max(128, "Password terlalu panjang.");

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: emailSchema,
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(128),
});

export const enrollmentCreateSchema = z.object({
  courseSlug: z.string().trim().min(1).max(160),
});

export const rejectEnrollmentSchema = z.object({
  reason: z.string().trim().min(3).max(300),
});
