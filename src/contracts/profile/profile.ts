import { z } from 'zod';
import { ExternalLinkSchema } from '../shared/external-link.ts';
import { IdSchema, NonEmptyStringSchema } from '../shared/primitives.ts';
import { ContactInfoSchema } from './contact-info.ts';

export const ProfileSchema = z.strictObject({
  id: IdSchema,
  fullName: NonEmptyStringSchema,
  headline: NonEmptyStringSchema,
  professionalTitle: NonEmptyStringSchema,
  introduction: NonEmptyStringSchema,
  summary: NonEmptyStringSchema,
  about: NonEmptyStringSchema,
  location: NonEmptyStringSchema.optional(),
  contact: ContactInfoSchema.optional(),
  links: z.array(ExternalLinkSchema).optional(),
  principles: z.array(NonEmptyStringSchema).optional(),
  careerGoals: NonEmptyStringSchema.optional(),
});

export type Profile = z.infer<typeof ProfileSchema>;
