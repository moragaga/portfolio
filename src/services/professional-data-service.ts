import type { ProfessionalData } from '../contracts/professional-data.ts';
import { ProfessionalDataSchema } from '../contracts/professional-data.ts';
import capabilities from '../data/capabilities.json' with { type: 'json' };
import editorialSelections from '../data/editorial-selections.json' with { type: 'json' };
import education from '../data/education.json' with { type: 'json' };
import experiences from '../data/experiences.json' with { type: 'json' };
import profile from '../data/profile.json' with { type: 'json' };
import projects from '../data/projects.json' with { type: 'json' };
import searchKeywords from '../data/search-keywords.json' with { type: 'json' };
import technologies from '../data/technologies.json' with { type: 'json' };
import { validateProfessionalDataIntegrity } from '../validation/professional-data-integrity.ts';

function formatIssues(issues: readonly { path: readonly PropertyKey[]; message: string }[]): string {
  return issues.map(({ path, message }) => {
    const field = path.length === 0 ? '<root>' : path.map(String).join('.');
    return `${field}: ${message}`;
  }).join('\n');
}

function loadProfessionalData(): ProfessionalData {
  const result = ProfessionalDataSchema.safeParse({
    profile,
    experiences,
    projects,
    capabilities,
    technologies,
    education,
    editorialSelections,
    searchKeywords,
  });

  if (!result.success) {
    throw new Error(`Professional data structural validation failed:\n${formatIssues(result.error.issues)}`);
  }

  const integrityIssues = validateProfessionalDataIntegrity(result.data);
  if (integrityIssues.length > 0) {
    throw new Error(`Professional data integrity validation failed:\n${formatIssues(integrityIssues)}`);
  }

  return result.data;
}

const professionalData = loadProfessionalData();

export function getProfessionalData(): ProfessionalData {
  return structuredClone(professionalData);
}
