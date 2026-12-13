import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

import type { ApiErrorResponse } from '@/shared/types/api';
import type { News, SavedNews } from '@/shared/types/news';

import {
  createSavedStory,
  getSavedStories,
  removeSavedStory,
} from '../api/savedStoriesApi';

const getErrorMessage = (error: unknown, fallback: string) =>
  axios.isAxiosError<ApiErrorResponse>(error)
    ? error.response?.data.message || fallback
    : fallback;

export const fetchSavedStories = createAsyncThunk<
  SavedNews[],
  void,
  { rejectValue: string }
>('savedNews/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await getSavedStories();
    return data.data;
  } catch (error) {
    return rejectWithValue(
      getErrorMessage(error, 'Could not load saved stories.')
    );
  }
});

export const saveStory = createAsyncThunk<
  SavedNews,
  News,
  { rejectValue: string }
>('savedNews/save', async (news, { rejectWithValue }) => {
  try {
    const { data } = await createSavedStory(news);
    return data.data;
  } catch (error) {
    return rejectWithValue(
      getErrorMessage(error, 'Could not save this story.')
    );
  }
});

export const deleteSavedStory = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>('savedNews/delete', async (saveId, { rejectWithValue }) => {
  try {
    await removeSavedStory(saveId);
    return saveId;
  } catch (error) {
    return rejectWithValue(
      getErrorMessage(error, 'Could not remove this story.')
    );
  }
});
