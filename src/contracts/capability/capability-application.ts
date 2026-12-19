import { z } from 'zod';
import { IdSchema, NonEmptyStringSchema, UniqueIdListSchema } from '../shared/primitives.ts';

export const CapabilityApplicationContextSchema = z.enum([
  'professional-recent',
  'professional-historical',
  'academic',
  'experimental',
  'planned',
]);

export type CapabilityApplicationContext = z.infer<typeof CapabilityApplicationContextSchema>;

export const CapabilityApplicationSchema = z.strictObject({
  context: CapabilityApplicationContextSchema,
  technologyIds: UniqueIdListSchema.optional(),
  experienceId: IdSchema.optional(),
  projectId: IdSchema.optional(),
  educationId: IdSchema.optional(),
  description: NonEmptyStringSchema.optional(),
}).refine(
  ({ context, experienceId, projectId }) =>
    (context !== 'professional-recent' && context !== 'professional-historical') ||
    experienceId !== undefined ||
    projectId !== undefined,
  'Expected at least one of experienceId or projectId for a professional context.',
);

export type CapabilityApplication = z.infer<typeof CapabilityApplicationSchema>;
