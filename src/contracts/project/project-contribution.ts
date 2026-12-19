import { z } from 'zod';
import { IdSchema, NonEmptyStringSchema } from '../shared/primitives.ts';

export const ProjectContributionSchema = z.strictObject({
  experienceId: IdSchema.optional(),
  description: NonEmptyStringSchema,
});

export type ProjectContribution = z.infer<typeof ProjectContributionSchema>;
