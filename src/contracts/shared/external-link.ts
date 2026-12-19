import { z } from 'zod';
import { HttpUrlSchema, NonEmptyStringSchema } from './primitives.ts';

export const ExternalLinkSchema = z.strictObject({
  label: NonEmptyStringSchema,
  url: HttpUrlSchema,
});

export type ExternalLink = z.infer<typeof ExternalLinkSchema>;
