import { z } from 'zod';
import { ExternalLinkSchema } from '../shared/external-link.ts';
import { IdSchema, NonEmptyStringSchema, UniqueIdListSchema } from '../shared/primitives.ts';
import { ProjectContributionSchema } from './project-contribution.ts';
import { ProjectOutcomeSchema } from './project-outcome.ts';

export const ProjectTypeSchema = z.enum(['professional', 'personal', 'research']);

export type ProjectType = z.infer<typeof ProjectTypeSchema>;

export const ProjectDevelopmentStatusSchema = z.enum([
  'concept',
  'design',
  'in-development',
  'implemented',
  'paused',
  'discontinued',
]);

export type ProjectDevelopmentStatus = z.infer<typeof ProjectDevelopmentStatusSchema>;

export const ProjectOperationalStatusSchema = z.enum([
  'not-deployed',
  'deploying',
  'operational',
  'retired',
  'unknown',
]);

export type ProjectOperationalStatus = z.infer<typeof ProjectOperationalStatusSchema>;

export const ProjectSchema = z.strictObject({
  id: IdSchema,
  name: NonEmptyStringSchema,
  type: ProjectTypeSchema,
  summary: NonEmptyStringSchema,
  contributions: z.array(ProjectContributionSchema).min(1),
  developmentStatus: ProjectDevelopmentStatusSchema,
  problem: NonEmptyStringSchema.optional(),
  solution: NonEmptyStringSchema.optional(),
  decisions: z.array(NonEmptyStringSchema).optional(),
  technologyIds: UniqueIdListSchema.optional(),
  outcomes: z.array(ProjectOutcomeSchema).optional(),
  operationalStatus: ProjectOperationalStatusSchema.optional(),
  parentProjectId: IdSchema.optional(),
  relatedProjectIds: UniqueIdListSchema.optional(),
  links: z.array(ExternalLinkSchema).optional(),
}).superRefine(({ id, parentProjectId, type, contributions }, context) => {
  if (parentProjectId === id) {
    context.addIssue({
      code: 'custom',
      path: ['parentProjectId'],
      message: `Project '${id}' cannot reference itself as its parent.`,
    });
  }

  if (type !== 'professional') return;

  contributions.forEach(({ experienceId }, index) => {
    if (experienceId === undefined) {
      context.addIssue({
        code: 'custom',
        path: ['contributions', index, 'experienceId'],
        message: 'A professional project contribution requires an experienceId.',
      });
    }
  });
}).refine(
  ({ id, relatedProjectIds }) => !relatedProjectIds?.includes(id),
  { path: ['relatedProjectIds'], error: 'A project cannot reference itself as a related project.' },
);

export type Project = z.infer<typeof ProjectSchema>;
