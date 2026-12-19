import { z } from 'zod';
import { IdSchema, NonEmptyStringSchema } from '../shared/primitives.ts';
import { CapabilityApplicationSchema } from './capability-application.ts';

export const CapabilityDomainSchema = z.enum([
  'languages',
  'backend',
  'frontend',
  'persistence',
  'architecture',
  'data-engineering',
  'integration',
  'devops',
  'quality',
  'diagnostics',
  'version-control',
  'networking',
  'security',
  'technical-leadership',
  'ai-assisted-engineering',
]);

export type CapabilityDomain = z.infer<typeof CapabilityDomainSchema>;

export const CapabilitySchema = z.strictObject({
  id: IdSchema,
  name: NonEmptyStringSchema,
  description: NonEmptyStringSchema,
  domain: CapabilityDomainSchema,
  applications: z.array(CapabilityApplicationSchema).optional(),
});

export type Capability = z.infer<typeof CapabilitySchema>;
