import { z } from 'zod';
import { IdSchema, NonEmptyStringSchema, UniqueIdListSchema } from '../shared/primitives.ts';
import { isChronologicalRange, YearMonthSchema } from '../temporal/partial-date.ts';

export const ExperienceTypeSchema = z.enum(['employment', 'internship']);

export type ExperienceType = z.infer<typeof ExperienceTypeSchema>;

export const ExperienceStatusSchema = z.enum(['current', 'completed']);

export type ExperienceStatus = z.infer<typeof ExperienceStatusSchema>;

export const ExperienceSchema = z.strictObject({
  id: IdSchema,
  company: NonEmptyStringSchema,
  position: NonEmptyStringSchema,
  type: ExperienceTypeSchema,
  industry: NonEmptyStringSchema,
  startDate: YearMonthSchema,
  endDate: YearMonthSchema.optional(),
  status: ExperienceStatusSchema,
  summary: NonEmptyStringSchema,
  contributions: z.array(NonEmptyStringSchema).min(1),
  clients: z.array(NonEmptyStringSchema).optional(),
  technologyIds: UniqueIdListSchema.optional(),
  capabilityIds: UniqueIdListSchema.optional(),
}).refine(
  ({ status, endDate }) => status !== 'current' || endDate === undefined,
  { path: ['endDate'], error: 'Current experience cannot have an end date.' },
).refine(
  ({ status, endDate }) => status !== 'completed' || endDate !== undefined,
  { path: ['endDate'], error: 'Completed experience requires an end date.' },
).refine(
  ({ startDate, endDate }) => endDate === undefined || isChronologicalRange(startDate, endDate),
  { path: ['endDate'], error: 'The end date cannot be earlier than the start date.' },
);

export type Experience = z.infer<typeof ExperienceSchema>;
