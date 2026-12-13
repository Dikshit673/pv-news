import { create } from 'zustand';

import type { CategoryType } from '@/shared/constants/newsCategories';
import type { News } from '@/shared/types/news';

import fetchNews from '../api/fetchNews';

type NewsQuery = {
  page: number;
  pageSize: number;
  query: string;
  category: string;
  country: string;
};

type NewsState = {
  error: string | null;
  isLoading: boolean;
  articles: News[];
  totalResults: number;
  currentPage: number;
  pageSize: number;
  siblings: number;
  totalPages: number;
  query: string;
  category: CategoryType;
  country: string;
  setCurrentPage: (page: number) => void;
  setTotalPages: (pageCount: number) => void;
  setQuery: (query: string) => void;
  setCategory: (category: CategoryType) => void;
  loadNews: (params: NewsQuery) => Promise<void>;
};

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return 'something went wrong';
};

export const useNewsStore = create<NewsState>((set) => ({
  error: null,
  isLoading: false,
  articles: [],
  totalResults: 0,
  currentPage: 1,
  pageSize: 6,
  siblings: 2,
  totalPages: 1,
  query: '',
  category: 'general',
  country: 'us',
  setCurrentPage: (currentPage) => set({ currentPage }),
  setTotalPages: (totalPages) =>
    set((state) => ({
      totalPages,
      currentPage: Math.min(state.currentPage, totalPages),
    })),
  setQuery: (query) => set({ query }),
  setCategory: (category) => set({ category }),
  loadNews: async (params) => {
    set({ isLoading: true, error: null });
    try {
      const result = await fetchNews(params);
      set({
        isLoading: false,
        articles: result.articles,
        totalResults: result.totalResults,
      });
    } catch (error) {
      set({ isLoading: false, error: getErrorMessage(error) });
    }
  },
}));
