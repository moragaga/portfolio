import type { Capability } from '../contracts/capability/capability.ts';
import type { EditorialSection, ProfileVariant } from '../contracts/editorial/editorial-selection.ts';
import type { Education } from '../contracts/education/education.ts';
import type { Experience } from '../contracts/experience/experience.ts';
import type { ProfessionalData } from '../contracts/professional-data.ts';
import type { Profile } from '../contracts/profile/profile.ts';
import type { Project } from '../contracts/project/project.ts';
import type { Id } from '../contracts/shared/primitives.ts';
import type { Technology } from '../contracts/technology/technology.ts';

export type ResolvedEditorialSelection = {
  id: Id;
  sections: EditorialSection[];
  profileVariant: ProfileVariant;
  profile: Profile;
  experiences: Experience[];
  projects: Project[];
  capabilities: Capability[];
  technologies: Technology[];
  education: Education[];
};

function resolveEntities<T extends { id: Id }>(
  ids: readonly Id[],
  entities: readonly T[],
  collectionName: string,
): T[] {
  return ids.map((id) => {
    const entity = entities.find((candidate) => candidate.id === id);
    if (entity === undefined) {
      throw new Error(`Editorial selection reference not found in ${collectionName}: ${id}`);
    }

    return entity;
  });
}

export function resolveEditorialSelection(data: ProfessionalData, selectionId: Id): ResolvedEditorialSelection {
  const selection = data.editorialSelections.find(({ id }) => id === selectionId);
  if (selection === undefined) {
    throw new Error(`Editorial selection not found: ${selectionId}`);
  }

  const { sections } = selection;

  return {
    id: selection.id,
    sections: [...sections],
    profileVariant: selection.profileVariant,
    profile: data.profile,
    experiences: sections.includes('experience')
      ? resolveEntities(selection.experienceIds ?? [], data.experiences, 'experiences')
      : [],
    projects: sections.includes('projects')
      ? resolveEntities(selection.projectIds ?? [], data.projects, 'projects')
      : [],
    capabilities: sections.includes('capabilities')
      ? resolveEntities(selection.capabilityIds ?? [], data.capabilities, 'capabilities')
      : [],
    technologies: sections.includes('technologies')
      ? resolveEntities(selection.technologyIds ?? [], data.technologies, 'technologies')
      : [],
    education: sections.includes('education')
      ? resolveEntities(selection.educationIds ?? [], data.education, 'education')
      : [],
  };
}
