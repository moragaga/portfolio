import { z } from 'zod';

export const YearMonthSchema = z.string().regex(
  /^(?!0000)[0-9]{4}-(?:0[1-9]|1[0-2])(?![\s\S])/,
  { error: 'Expected a valid date in YYYY-MM format.', abort: true },
);

export type YearMonth = z.infer<typeof YearMonthSchema>;

export const PartialDateSchema = z.union([
  z.string().regex(/^(?!0000)[0-9]{4}(?![\s\S])/, { abort: true }),
  YearMonthSchema,
], 'Expected a valid date in YYYY or YYYY-MM format.');

export type PartialDate = z.infer<typeof PartialDateSchema>;

export function isChronologicalRange(startDate: PartialDate, endDate: PartialDate): boolean {
  const startLimit = startDate.length === 4 ? `${startDate}-01` : startDate;
  const endLimit = endDate.length === 4 ? `${endDate}-12` : endDate;

  return startLimit <= endLimit;
}
