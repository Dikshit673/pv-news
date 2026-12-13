import { z } from 'zod';

const credentialsSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, 'Enter a valid email address.')
    .email('Enter a valid email address.'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters and no more than 72 bytes.')
    .refine(
      (password) => Buffer.byteLength(password, 'utf8') <= 72,
      'Password must be at least 8 characters and no more than 72 bytes.'
    ),
});

export type Credentials = z.infer<typeof credentialsSchema>;

export const parseCredentials = (
  input: unknown
): { credentials: Credentials } | { error: string } => {
  if (!input || typeof input !== 'object') {
    return { error: 'Email and password are required.' };
  }

  const result = credentialsSchema.safeParse(input);
  if (!result.success) {
    return {
      error:
        result.error.issues[0]?.message ??
        'Email and password are required.',
    };
  }

  return { credentials: result.data };
};
