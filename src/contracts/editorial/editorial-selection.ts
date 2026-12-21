import { z } from 'zod';
import { IdSchema, UniqueIdListSchema } from '../shared/primitives.ts';

export const EditorialSectionSchema = z.enum([
  'profile',
  'experience',
  'projects',
  'capabilities',
  'technologies',
  'education',
  'principles',
  'contact',
]);

export type EditorialSection = z.infer<typeof EditorialSectionSchema>;

export const ProfileVariantSchema = z.enum(['summary', 'about']);

export type ProfileVariant = z.infer<typeof ProfileVariantSchema>;

export const EditorialSelectionSchema = z.strictObject({
  id: IdSchema,
  sections: z.array(EditorialSectionSchema).min(1).refine(
    (sections) => new Set(sections).size === sections.length,
    'Expected an array without duplicate editorial sections.',
  ),
  profileVariant: ProfileVariantSchema,
  experienceIds: UniqueIdListSchema.optional(),
  projectIds: UniqueIdListSchema.optional(),
  trajectoryProjectIds: UniqueIdListSchema.optional(),
  capabilityIds: UniqueIdListSchema.optional(),
  technologyIds: UniqueIdListSchema.optional(),
  educationIds: UniqueIdListSchema.optional(),
});

export type EditorialSelection = z.infer<typeof EditorialSelectionSchema>;
