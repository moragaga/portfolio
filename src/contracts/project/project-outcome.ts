import { z } from 'zod';
import { NonEmptyStringSchema } from '../shared/primitives.ts';

export const ProjectOutcomeSchema = z.strictObject({
  description: NonEmptyStringSchema,
  context: NonEmptyStringSchema.optional(),
});

export type ProjectOutcome = z.infer<typeof ProjectOutcomeSchema>;
