import { z } from 'zod';

export const ContactInfoSchema = z.strictObject({
  email: z.email().refine(
    (value) => value === value.trim(),
    'Expected an email address without leading or trailing whitespace.',
  ).optional(),
  phone: z.e164().optional(),
}).refine(
  ({ email, phone }) => email !== undefined || phone !== undefined,
  'Expected at least one contact field: email or phone.',
);

export type ContactInfo = z.infer<typeof ContactInfoSchema>;
