import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long.').trim(),

  email: z.string().toLowerCase().pipe(z.email('Invalid email format.')),

  password: z.string().min(5, 'Password must be at least 5 characters long.'),
  // .regex(
  //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
  //   'Password must include uppercase, lowercase, number, and special character.'
  // ),
});

export const loginSchema = z.object({
  email: z.string().toLowerCase().pipe(z.email('Invalid email format.')),

  password: z.string().min(5, 'Password must be at least 5 characters long.'),
  // .regex(
  //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
  //   'Password must include uppercase, lowercase, number, and special character.'
  // ),
});
