
import { z } from 'zod';

export const candidateSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, { message: 'First name must be at least 2 characters long' })
    .max(50, { message: 'First name must be at most 50 characters long' }),

  lastName: z
    .string()
    .trim()
    .min(2, { message: 'Last name must be at least 2 characters long' })
    .max(50, { message: 'Last name must be at most 50 characters long' }),

  email: z
    .string()
    .trim()
    .email({ message: 'Invalid email address' }),

  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{7,20}$/, {
      message: 'Invalid phone number',
    })
    .optional()
    .or(z.literal('')),
});

export type CandidateFormData = z.infer<typeof candidateSchema>;
