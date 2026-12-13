import axios from 'axios';

import { createNewsParameters } from './news.parameters.js';
import type { NewsQueryParams } from './news.validation.js';

type NewsApiResponse = {
  status: string;
  totalResults: number;
  articles: unknown[];
  message?: string;
};

export const fetchHeadlines = async (params: NewsQueryParams) => {
  const { data } = await axios.get<NewsApiResponse>(
    'https://newsapi.org/v2/top-headlines',
    { params: createNewsParameters(params) }
  );
  return data;
};
