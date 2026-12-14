import { env } from '@/config/env.js';

import type { NewsQueryParams } from './news.validation.js';

export const createNewsParameters = ({
  query,
  category,
  page,
  pageSize,
  country,
}: NewsQueryParams) => {
  const params: Record<string, string | number | undefined> = {
    page,
    pageSize,
    apiKey: env.NEWS_API_KEY,
  };

  if (query) {
    params['q'] = query;
  } else {
    params['country'] = country;
  }

  if (category !== 'general') {
    params['category'] = category;
  }

  return params;
};
