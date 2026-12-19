import { z } from 'zod';
import { HttpUrlSchema, IdSchema, NonEmptyStringSchema, UniqueIdListSchema } from '../shared/primitives.ts';
import { isChronologicalRange, PartialDateSchema } from '../temporal/partial-date.ts';

export const EducationTypeSchema = z.enum(['degree', 'diploma', 'course', 'certification', 'bootcamp']);

export type EducationType = z.infer<typeof EducationTypeSchema>;

export const EducationStatusSchema = z.enum(['in-progress', 'completed', 'incomplete']);

export type EducationStatus = z.infer<typeof EducationStatusSchema>;

export const EducationSchema = z.strictObject({
  id: IdSchema,
  institution: NonEmptyStringSchema,
  program: NonEmptyStringSchema,
  type: EducationTypeSchema,
  status: EducationStatusSchema,
  startDate: PartialDateSchema.optional(),
  endDate: PartialDateSchema.optional(),
  description: NonEmptyStringSchema.optional(),
  technologyIds: UniqueIdListSchema.optional(),
  credentialUrl: HttpUrlSchema.optional(),
}).refine(
  ({ status, endDate }) => status !== 'in-progress' || endDate === undefined,
  { path: ['endDate'], error: 'In-progress education cannot have an end date.' },
).refine(
  ({ status, endDate }) => status !== 'completed' || endDate !== undefined,
  { path: ['endDate'], error: 'Completed education requires an end date.' },
).refine(
  ({ startDate, endDate }) =>
    startDate === undefined || endDate === undefined || isChronologicalRange(startDate, endDate),
  { path: ['endDate'], error: 'The end date cannot be earlier than the start date.' },
);

export type Education = z.infer<typeof EducationSchema>;
