import type { Experience } from '../contracts/experience/experience.ts';
import type { ProfessionalData } from '../contracts/professional-data.ts';
import type { YearMonth } from '../contracts/temporal/partial-date.ts';

function toMonthIndex(yearMonth: YearMonth): number {
  const year = Number(yearMonth.slice(0, 4));
  const month = Number(yearMonth.slice(5));

  return year * 12 + month - 1;
}

function getEffectiveMonthBounds(experience: Experience, referenceIndex: number) {
  const startIndex = toMonthIndex(experience.startDate);
  const endIndex = experience.endDate === undefined
    ? referenceIndex
    : Math.min(toMonthIndex(experience.endDate), referenceIndex);

  return { startIndex, endIndex };
}

export function getExperienceDurationMonths(experience: Experience, referenceMonth: YearMonth): number {
  const { startIndex, endIndex } = getEffectiveMonthBounds(experience, toMonthIndex(referenceMonth));

  return Math.max(0, endIndex - startIndex + 1);
}

export function getProfessionalExperienceMonths(data: ProfessionalData, referenceMonth: YearMonth): number {
  const referenceIndex = toMonthIndex(referenceMonth);
  const employmentMonths = new Set<number>();

  for (const experience of data.experiences) {
    if (experience.type !== 'employment') {
      continue;
    }

    const { startIndex, endIndex } = getEffectiveMonthBounds(experience, referenceIndex);
    for (let monthIndex = startIndex; monthIndex <= endIndex; monthIndex += 1) {
      employmentMonths.add(monthIndex);
    }
  }

  return employmentMonths.size;
}
