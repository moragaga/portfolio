export function tokenizeSearchText(text: string): string[] {
  const normalized = text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
  const tokens = normalized.match(/t-sql(?![\p{L}\p{N}])|\.?[\p{L}\p{N}]+(?:[./][\p{L}\p{N}]+)*(?:\+\+|#)?/gu);
  return [...new Set(tokens)];
}

export function prepareSearchQuery(text: string): string[] | undefined {
  return text.trim() ? tokenizeSearchText(text) : undefined;
}

export function matchesSearchQuery(tokens: readonly string[], query: readonly string[] | undefined): boolean {
  if (query === undefined) return true;
  return query.length > 0 && query.every((term) =>
    [...term].length < 3 ? tokens.includes(term) : tokens.some((token) => token.startsWith(term)),
  );
}
