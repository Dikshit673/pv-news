const newsCategories = [
  'general',
  'business',
  'entertainment',
  'health',
  'science',
  'sports',
  'technology',
] as const;

export type CategoryType = (typeof newsCategories)[number];
export default newsCategories;
