import { z } from 'zod';
import { HttpUrlSchema, IdSchema, NonEmptyStringSchema } from '../shared/primitives.ts';

export const TechnologyCategorySchema = z.enum([
  'language',
  'framework',
  'library',
  'database',
  'storage',
  'data-format',
  'data-platform',
  'cloud',
  'messaging',
  'runtime',
  'infrastructure',
  'tooling',
  'testing',
  'security',
]);

export type TechnologyCategory = z.infer<typeof TechnologyCategorySchema>;

export const TechnologySchema = z.strictObject({
  id: IdSchema,
  name: NonEmptyStringSchema,
  category: TechnologyCategorySchema,
  description: NonEmptyStringSchema.optional(),
  url: HttpUrlSchema.optional(),
});

export type Technology = z.infer<typeof TechnologySchema>;
