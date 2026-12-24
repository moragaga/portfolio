import { z } from 'zod';
import { CapabilitySchema } from './capability/capability.ts';
import { EditorialSelectionSchema } from './editorial/editorial-selection.ts';
import { SearchKeywordsSchema } from './editorial/search-keywords.ts';
import { EducationSchema } from './education/education.ts';
import { ExperienceSchema } from './experience/experience.ts';
import { ProfileSchema } from './profile/profile.ts';
import { ProjectSchema } from './project/project.ts';
import { TechnologySchema } from './technology/technology.ts';

export const ProfessionalDataSchema = z.strictObject({
  profile: ProfileSchema,
  experiences: z.array(ExperienceSchema),
  projects: z.array(ProjectSchema),
  capabilities: z.array(CapabilitySchema),
  technologies: z.array(TechnologySchema),
  education: z.array(EducationSchema),
  editorialSelections: z.array(EditorialSelectionSchema),
  searchKeywords: SearchKeywordsSchema,
});

export type ProfessionalData = z.infer<typeof ProfessionalDataSchema>;
