import type { CapabilityApplication, CapabilityApplicationContext } from '../contracts/capability/capability-application.ts';
import type { Capability } from '../contracts/capability/capability.ts';
import type { Education } from '../contracts/education/education.ts';
import type { Experience } from '../contracts/experience/experience.ts';
import type { ProfessionalData } from '../contracts/professional-data.ts';
import type { Project } from '../contracts/project/project.ts';
import type { Id } from '../contracts/shared/primitives.ts';
import type { Technology } from '../contracts/technology/technology.ts';

export type CapabilityApplicationFilters = {
  capabilityId?: Id;
  technologyId?: Id;
  context?: CapabilityApplicationContext;
  projectId?: Id;
};

export type ResolvedCapabilityApplication = Pick<CapabilityApplication, 'context' | 'description'> & {
  capability: Capability;
  technologies: Technology[];
  project?: Project;
  experience?: Experience;
  education?: Education;
};

function matchesApplication(
  application: CapabilityApplication,
  { technologyId, context, projectId }: CapabilityApplicationFilters,
): boolean {
  return (technologyId === undefined || application.technologyIds?.includes(technologyId) === true) &&
    (context === undefined || application.context === context) &&
    (projectId === undefined || application.projectId === projectId);
}

export function getCapabilityApplications(
  data: ProfessionalData,
  filters: CapabilityApplicationFilters = {},
): ResolvedCapabilityApplication[] {
  return data.capabilities
    .filter(({ id }) => filters.capabilityId === undefined || id === filters.capabilityId)
    .flatMap((capability) => (capability.applications ?? [])
      .filter((application) => matchesApplication(application, filters))
      .map(({ context, description, technologyIds, projectId, experienceId, educationId }) => {
        const project = data.projects.find(({ id }) => id === projectId);
        const experience = data.experiences.find(({ id }) => id === experienceId);
        const education = data.education.find(({ id }) => id === educationId);
        const technologies = data.technologies.filter(({ id }) => technologyIds?.includes(id));

        return {
          capability,
          context,
          technologies,
          ...(description === undefined ? {} : { description }),
          ...(project === undefined ? {} : { project }),
          ...(experience === undefined ? {} : { experience }),
          ...(education === undefined ? {} : { education }),
        };
      }));
}

export function getCapabilitiesByExperience(data: ProfessionalData, experienceId: Id): Capability[] {
  return data.capabilities.filter(({ applications }) =>
    applications?.some((application) => application.experienceId === experienceId),
  );
}

export function getCapabilitiesByProject(data: ProfessionalData, projectId: Id): Capability[] {
  return data.capabilities.filter(({ applications }) =>
    applications?.some((application) => matchesApplication(application, { projectId })),
  );
}

export function getCapabilitiesByTechnology(data: ProfessionalData, technologyId: Id): Capability[] {
  return data.capabilities.filter(({ applications }) =>
    applications?.some((application) => matchesApplication(application, { technologyId })),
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

function collectRelatedEntities<Entity extends { id: Id }>(
  collection: readonly Entity[],
  direct: readonly Entity[],
  throughApplications: readonly (Entity | undefined)[],
): Entity[] {
  const ids = new Set(direct.map(({ id }) => id));
  for (const entity of throughApplications) {
    if (entity !== undefined) ids.add(entity.id);
  }

  return collection.filter(({ id }) => ids.delete(id));
}

export function getRelatedProjectsByTechnology(data: ProfessionalData, technologyId: Id): Project[] {
  return collectRelatedEntities(
    data.projects,
    getProjectsByTechnology(data, technologyId),
    getCapabilityApplications(data, { technologyId }).map(({ project }) => project),
  );
}

export function getRelatedExperiencesByTechnology(data: ProfessionalData, technologyId: Id): Experience[] {
  return collectRelatedEntities(
    data.experiences,
    getExperiencesByTechnology(data, technologyId),
    getCapabilityApplications(data, { technologyId }).map(({ experience }) => experience),
  );
}

export function getRelatedEducationByTechnology(data: ProfessionalData, technologyId: Id): Education[] {
  return collectRelatedEntities(
    data.education,
    data.education.filter(({ technologyIds }) => technologyIds?.includes(technologyId)),
    getCapabilityApplications(data, { technologyId }).map(({ education }) => education),
  );
}

export function getTechnologiesByCapability(data: ProfessionalData, capabilityId: Id): Technology[] {
  const capability = data.capabilities.find(({ id }) => id === capabilityId);
  const technologyIds = new Set(
    capability?.applications?.flatMap((application) => application.technologyIds ?? []),
  );

  return data.technologies.filter(({ id }) => technologyIds.has(id));
}
