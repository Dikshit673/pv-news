import axios from 'axios';
import { create } from 'zustand';

import type { ApiErrorResponse } from '@/shared/types/api';
import type { News, SavedNews } from '@/shared/types/news';

import {
  createSavedStory,
  getSavedStories,
  removeSavedStory,
} from '../api/savedStoriesApi';

type SavedNewsState = {
  savedNews: SavedNews[];
  currentPage: number;
  pageSize: number;
  totalPages: number;
  siblings: number;
  isLoading: boolean;
  error: string | null;
  setCurrentPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  fetchSavedStories: () => Promise<void>;
  saveStory: (news: News) => Promise<void>;
  deleteSavedStory: (saveId: string) => Promise<void>;
};

const getErrorMessage = (error: unknown, fallback: string) =>
  axios.isAxiosError<ApiErrorResponse>(error)
    ? error.response?.data.message || fallback
    : fallback;

const calculateTotalPages = (count: number, pageSize: number) =>
  Math.max(1, Math.ceil(count / pageSize));

const updatePagination = (
  savedNews: SavedNews[],
  pageSize: number,
  currentPage: number
) => {
  const totalPages = calculateTotalPages(savedNews.length, pageSize);
  return {
    totalPages,
    currentPage: Math.min(currentPage, totalPages),
  };
};

export const useSavedNewsStore = create<SavedNewsState>((set) => ({
  savedNews: [],
  currentPage: 1,
  pageSize: 6,
  totalPages: 1,
  siblings: 2,
  isLoading: false,
  error: null,
  setCurrentPage: (currentPage) => set({ currentPage }),
  setPageSize: (pageSize) =>
    set((state) => ({
      pageSize,
      ...updatePagination(state.savedNews, pageSize, state.currentPage),
    })),
  fetchSavedStories: async () => {
    set({
      isLoading: true,
      error: null,
      savedNews: [],
      currentPage: 1,
      totalPages: 1,
    });
    try {
      const { data } = await getSavedStories();
      set((state) => ({
        isLoading: false,
        savedNews: data.data,
        ...updatePagination(data.data, state.pageSize, state.currentPage),
      }));
    } catch (error) {
      const message = getErrorMessage(error, 'Could not load saved stories.');
      set({ isLoading: false, error: message });
      throw message;
    }
  },
  saveStory: async (news) => {
    try {
      const { data } = await createSavedStory(news);
      set((state) => {
        const alreadySaved = state.savedNews.some(
          (story) => story.url === data.data.url
        );
        const savedNews = alreadySaved
          ? state.savedNews
          : [...state.savedNews, data.data];
        return {
          savedNews,
          ...updatePagination(savedNews, state.pageSize, state.currentPage),
        };
      });
    } catch (error) {
      throw getErrorMessage(error, 'Could not save this story.');
    }
  },
  deleteSavedStory: async (saveId) => {
    try {
      await removeSavedStory(saveId);
      set((state) => {
        const savedNews = state.savedNews.filter(
          (story) => story.saveId !== saveId
        );
        return {
          savedNews,
          ...updatePagination(savedNews, state.pageSize, state.currentPage),
        };
      });
    } catch (error) {
      throw getErrorMessage(error, 'Could not remove this story.');
    }
  },
}));
