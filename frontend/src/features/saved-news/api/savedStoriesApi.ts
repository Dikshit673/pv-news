import { apiClient } from '@/features/auth/api/apiClient';
import type { ApiResponse } from '@/shared/types/api';
import type { News, SavedNews } from '@/shared/types/news';

const getSavePayload = (news: News) => ({
  source: { name: news.source?.name ?? '' },
  author: news.author ?? '',
  title: news.title,
  description: news.description ?? '',
  url: news.url,
  urlToImage: news.urlToImage ?? null,
  publishedAt: news.publishedAt,
});

export const getSavedStories = () =>
  apiClient.get<ApiResponse<SavedNews[]>>('/saved-stories');

export const createSavedStory = (news: News) =>
  apiClient.post<ApiResponse<SavedNews>>(
    '/saved-stories',
    getSavePayload(news)
  );

export const removeSavedStory = (saveId: string) =>
  apiClient.delete<ApiResponse<{ saveId: string }>>(
    `/saved-stories/${encodeURIComponent(saveId)}`
  );
