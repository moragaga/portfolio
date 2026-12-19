import { z } from 'zod';

export const IdSchema = z.string().regex(
  /^[a-z0-9]+(?:-[a-z0-9]+)*(?![\s\S])/,
  'Expected a lowercase ASCII identifier with single hyphen separators.',
);

export type Id = z.infer<typeof IdSchema>;

export const NonEmptyStringSchema = z.string().min(1).refine(
  (value) => value === value.trim(),
  'Expected text without leading or trailing whitespace.',
);

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>;

export const HttpUrlSchema = z.string().refine(
  (value) => value === value.trim() && /^https?:\/\/[^/\\?#\s]/i.test(value) && URL.canParse(value),
  'Expected an absolute HTTP or HTTPS URL without leading or trailing whitespace.',
);

export type HttpUrl = z.infer<typeof HttpUrlSchema>;

export const UniqueIdListSchema = z.array(IdSchema).refine(
  (ids) => new Set(ids).size === ids.length,
  'Expected an array without duplicate identifiers.',
);

export type UniqueIdList = z.infer<typeof UniqueIdListSchema>;
