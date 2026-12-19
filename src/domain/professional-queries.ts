import type { Capability } from '../contracts/capability/capability.ts';
import type { Experience } from '../contracts/experience/experience.ts';
import type { ProfessionalData } from '../contracts/professional-data.ts';
import type { Project } from '../contracts/project/project.ts';
import type { Id } from '../contracts/shared/primitives.ts';
import type { Technology } from '../contracts/technology/technology.ts';

export function getCapabilitiesByExperience(data: ProfessionalData, experienceId: Id): Capability[] {
  return data.capabilities.filter(({ applications }) =>
    applications?.some((application) => application.experienceId === experienceId),
  );
}

export function getCapabilitiesByProject(data: ProfessionalData, projectId: Id): Capability[] {
  return data.capabilities.filter(({ applications }) =>
    applications?.some((application) => application.projectId === projectId),
  );
}

export function getCapabilitiesByTechnology(data: ProfessionalData, technologyId: Id): Capability[] {
  return data.capabilities.filter(({ applications }) =>
    applications?.some((application) => application.technologyIds?.includes(technologyId)),
  );
}

export function getProjectsByExperience(data: ProfessionalData, experienceId: Id): Project[] {
  return data.projects.filter(({ contributions }) =>
    contributions.some((contribution) => contribution.experienceId === experienceId),
  );
}

export function getProjectsByTechnology(data: ProfessionalData, technologyId: Id): Project[] {
  return data.projects.filter(({ technologyIds }) => technologyIds?.includes(technologyId));
}

export function getExperiencesByTechnology(data: ProfessionalData, technologyId: Id): Experience[] {
  return data.experiences.filter(({ technologyIds }) => technologyIds?.includes(technologyId));
}

export function getTechnologiesByCapability(data: ProfessionalData, capabilityId: Id): Technology[] {
  const capability = data.capabilities.find(({ id }) => id === capabilityId);
  const technologyIds = new Set(
    capability?.applications?.flatMap((application) => application.technologyIds ?? []),
  );

  return data.technologies.filter(({ id }) => technologyIds.has(id));
}
