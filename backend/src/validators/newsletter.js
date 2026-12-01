import { z } from 'zod';

export const newsletterSchema = z.object({
  email: z
    .string({ required_error: 'Please enter your email address.' })
    .trim()
    .toLowerCase()
    .max(254, 'That email address is too long.')
    .email('Please enter a valid email address.'),
});
