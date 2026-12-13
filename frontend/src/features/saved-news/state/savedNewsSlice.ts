import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { SavedNews } from '@/shared/types/news';

import {
  deleteSavedStory,
  fetchSavedStories,
  saveStory,
} from './savedNewsThunks';

type InitialState = {
  savedNews: SavedNews[];
  currentPage: number;
  pageSize: number;
  totalPages: number;
  siblings: number;
  isLoading: boolean;
  error: string | null;
};

const initialState: InitialState = {
  savedNews: [],
  currentPage: 1,
  pageSize: 6,
  totalPages: 1,
  siblings: 2,
  isLoading: false,
  error: null,
};

const calculateTotalPages = (count: number, pageSize: number) =>
  Math.max(1, Math.ceil(count / pageSize));

const updatePagination = (state: InitialState) => {
  state.totalPages = calculateTotalPages(
    state.savedNews.length,
    state.pageSize
  );
  state.currentPage = Math.min(state.currentPage, state.totalPages);
};

const savedNewsSlice = createSlice({
  name: 'savedNews',
  initialState,
  reducers: {
    setSavedNewsCurrentPage: (state, { payload }: PayloadAction<number>) => {
      state.currentPage = payload;
    },
    setSavedNewsPageSize: (state, { payload }: PayloadAction<number>) => {
      state.pageSize = payload;
      updatePagination(state);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSavedStories.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.savedNews = [];
        state.currentPage = 1;
        state.totalPages = 1;
      })
      .addCase(fetchSavedStories.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.savedNews = payload;
        updatePagination(state);
      })
      .addCase(fetchSavedStories.rejected, (state, { payload }) => {
        state.isLoading = false;
        state.error = payload ?? 'Could not load saved stories.';
      })
      .addCase(saveStory.fulfilled, (state, { payload }) => {
        const alreadySaved = state.savedNews.some(
          (story) => story.url === payload.url
        );
        if (!alreadySaved) state.savedNews.push(payload);
        updatePagination(state);
      })
      .addCase(deleteSavedStory.fulfilled, (state, { payload }) => {
        state.savedNews = state.savedNews.filter(
          (story) => story.saveId !== payload
        );
        updatePagination(state);
      });
  },
});

const { actions, reducer: savedNewsReducer } = savedNewsSlice;

export const {
  setSavedNewsCurrentPage,
  setSavedNewsPageSize,
} = actions;

export default savedNewsReducer;
