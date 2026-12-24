import type { ProfessionalData } from '../contracts/professional-data.ts';

export type IntegrityIssue = {
  path: (string | number)[];
  message: string;
};

const editorialSectionLists = {
  experience: 'experienceIds',
  projects: 'projectIds',
  capabilities: 'capabilityIds',
  technologies: 'technologyIds',
  education: 'educationIds',
} satisfies Record<string, keyof ProfessionalData['editorialSelections'][number]>;

function indexById<RecordType extends { id: string }>(
  records: readonly RecordType[],
  collection: string,
  issues: IntegrityIssue[],
): Map<string, RecordType | null> {
  const index = new Map<string, RecordType | null>();

  records.forEach((record, position) => {
    if (index.has(record.id)) {
      index.set(record.id, null);
      issues.push({
        path: [collection, position, 'id'],
        message: `Duplicate identifier '${record.id}' in ${collection}.`,
      });
    } else {
      index.set(record.id, record);
    }
  });

  return index;
}

export function validateProfessionalDataIntegrity(data: ProfessionalData): IntegrityIssue[] {
  const issues: IntegrityIssue[] = [];
  const experiences = indexById(data.experiences, 'experiences', issues);
  const projects = indexById(data.projects, 'projects', issues);
  const capabilities = indexById(data.capabilities, 'capabilities', issues);
  const technologies = indexById(data.technologies, 'technologies', issues);
  const education = indexById(data.education, 'education', issues);
  indexById(data.editorialSelections, 'editorialSelections', issues);

  const referenceTargets = { experiences, projects, capabilities, technologies, education };

  function checkReference(
    id: string | undefined,
    target: keyof typeof referenceTargets,
    path: IntegrityIssue['path'],
  ): void {
    if (id !== undefined && !referenceTargets[target].has(id)) {
      issues.push({ path, message: `Identifier '${id}' was not found in ${target}.` });
    }
  }

  function checkReferenceList(
    ids: readonly string[] | undefined,
    target: keyof typeof referenceTargets,
    path: IntegrityIssue['path'],
  ): void {
    ids?.forEach((id, index) => checkReference(id, target, [...path, index]));
  }

  for (const collection of ['capabilities', 'technologies'] as const) {
    for (const id of Object.keys(data.searchKeywords[collection])) {
      checkReference(id, collection, ['searchKeywords', collection, id]);
    }
  }

  data.experiences.forEach((experience, index) => {
    checkReferenceList(experience.technologyIds, 'technologies', ['experiences', index, 'technologyIds']);
  });

  const visitedProjectIds = new Set<string>();
  const projectCycleMessages = new Map<string, string>();

  for (const projectId of projects.keys()) {
    if (visitedProjectIds.has(projectId)) continue;

    const chain = new Set<string>();
    let currentId: string | undefined = projectId;
    let previousId: string | undefined;

    while (currentId !== undefined && !visitedProjectIds.has(currentId)) {
      const project = projects.get(currentId);
      if (!project) break;

      chain.add(currentId);
      visitedProjectIds.add(currentId);
      previousId = currentId;
      currentId = project.parentProjectId;
    }

    if (currentId !== undefined && previousId !== undefined && chain.has(currentId)) {
      const chainIds = [...chain];
      const cycleIds = chainIds.slice(chainIds.indexOf(currentId));
      cycleIds.push(currentId);
      projectCycleMessages.set(previousId, `Project parent cycle detected: ${cycleIds.join(' -> ')}.`);
    }
  }

  data.projects.forEach((project, index) => {
    const path = ['projects', index];
    checkReferenceList(project.technologyIds, 'technologies', [...path, 'technologyIds']);
    checkReferenceList(project.relatedProjectIds, 'projects', [...path, 'relatedProjectIds']);

    const parentPath = [...path, 'parentProjectId'];
    const { id, parentProjectId } = project;
    if (parentProjectId !== undefined && !projects.has(parentProjectId)) {
      issues.push({
        path: parentPath,
        message: `Parent project '${parentProjectId}' was not found for project '${id}'.`,
      });
    }

    const cycleMessage = projectCycleMessages.get(id);
    if (cycleMessage !== undefined) {
      issues.push({ path: parentPath, message: cycleMessage });
    }

    project.contributions.forEach(({ experienceId }, contributionIndex) => {
      checkReference(experienceId, 'experiences', [...path, 'contributions', contributionIndex, 'experienceId']);
    });
  });

  data.education.forEach((record, index) => {
    checkReferenceList(record.technologyIds, 'technologies', ['education', index, 'technologyIds']);
  });

  data.capabilities.forEach((capability, index) => {
    capability.applications?.forEach(({ technologyIds, experienceId, projectId, educationId }, applicationIndex) => {
      const path = ['capabilities', index, 'applications', applicationIndex];
      checkReferenceList(technologyIds, 'technologies', [...path, 'technologyIds']);
      checkReference(experienceId, 'experiences', [...path, 'experienceId']);
      checkReference(projectId, 'projects', [...path, 'projectId']);
      checkReference(educationId, 'education', [...path, 'educationId']);

      if (experienceId === undefined || projectId === undefined) return;

      const experience = experiences.get(experienceId);
      const project = projects.get(projectId);
      if (!experience || !project) return;

      if (!project.contributions.some((contribution) => contribution.experienceId === experienceId)) {
        issues.push({
          path: [...path, 'experienceId'],
          message: `Project '${projectId}' has no contribution associated with experience '${experienceId}'.`,
        });
      }
    });
  });

  data.editorialSelections.forEach((selection, index) => {
    const path = ['editorialSelections', index];
    checkReferenceList(selection.experienceIds, 'experiences', [...path, 'experienceIds']);
    checkReferenceList(selection.projectIds, 'projects', [...path, 'projectIds']);
    checkReferenceList(selection.capabilityIds, 'capabilities', [...path, 'capabilityIds']);
    checkReferenceList(selection.technologyIds, 'technologies', [...path, 'technologyIds']);
    checkReferenceList(selection.educationIds, 'education', [...path, 'educationIds']);

    const { trajectoryProjectIds } = selection;
    if (!trajectoryProjectIds?.length) return;

    const projectIds = new Set(selection.projectIds);
    trajectoryProjectIds.forEach((projectId, projectIndex) => {
      const projectPath = [...path, 'trajectoryProjectIds', projectIndex];
      checkReference(projectId, 'projects', projectPath);

      if (!projectIds.has(projectId)) {
        issues.push({
          path: projectPath,
          message: `Project '${projectId}' in trajectoryProjectIds must also appear in projectIds of editorial selection '${selection.id}'.`,
        });
      }
    });

    const requiredSections = ['experience', 'projects'] as const;
    for (const section of requiredSections) {
      if (!selection.sections.includes(section)) {
        issues.push({
          path: [...path, 'sections'],
          message: `Editorial selection '${selection.id}' requires the '${section}' section when trajectoryProjectIds contains identifiers.`,
        });
      }
    }
  });

  data.editorialSelections.forEach((selection, index) => {
    const path = ['editorialSelections', index];

    selection.sections.forEach((section, sectionIndex) => {
      switch (section) {
        case 'profile':
          return;
        case 'principles':
          if (!data.profile.principles?.length) {
            issues.push({
              path: [...path, 'sections', sectionIndex],
              message: `The 'principles' section in editorial selection '${selection.id}' requires at least one profile principle.`,
            });
          }
          return;
        case 'contact':
          if (data.profile.contact === undefined && !data.profile.links?.length) {
            issues.push({
              path: [...path, 'sections', sectionIndex],
              message: `The 'contact' section in editorial selection '${selection.id}' requires profile contact information or at least one link.`,
            });
          }
          return;
        default: {
          const field = editorialSectionLists[section];
          if (!selection[field]?.length) {
            issues.push({
              path: [...path, field],
              message: `The '${section}' section in editorial selection '${selection.id}' requires at least one identifier in ${field}.`,
            });
          }
        }
      }
    });
  });

  return issues;
}
