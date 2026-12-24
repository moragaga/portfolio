import { z } from 'zod';
import { IdSchema, NonEmptyStringSchema } from '../shared/primitives.ts';

const KeywordListSchema = z.array(NonEmptyStringSchema).min(1).refine(
  (keywords) => new Set(keywords.map((keyword) =>
    keyword.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(),
  )).size === keywords.length,
  'Expected keywords without duplicates after ignoring case and diacritics.',
);

const KeywordsByIdSchema = z.unknown().refine(
  (value) => typeof value !== 'object' || value === null || !Object.hasOwn(value, '__proto__'),
  { path: ['__proto__'], message: 'Expected a valid editorial identifier.' },
).pipe(z.record(IdSchema, KeywordListSchema));

export const SearchKeywordsSchema = z.strictObject({
  capabilities: KeywordsByIdSchema,
  technologies: KeywordsByIdSchema,
});

export type SearchKeywords = z.infer<typeof SearchKeywordsSchema>;
