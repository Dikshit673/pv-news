import { createAsyncThunk } from '@reduxjs/toolkit';
import axios, { AxiosError } from 'axios';

import type { ApiErrorResponse, ApiResponse } from '@/shared/types/api';
import type { News } from '@/shared/types/news';

import createNewsApiUrl from './createNewsApiUrl';

type FetchNewsPayload = {
  page: number;
  pageSize: number;
  query: string;
  category: string;
  country: string;
};

type NewsResponse = {
  status: string;
  totalResults: number;
  articles: News[];
};

type SuccessResponse = {
  success: true;
  message: string;
} & NewsResponse;

type RejectValueType = Pick<ApiErrorResponse, 'success' | 'message'>;

export const No_Network_Response = {
  success: false,
  message: 'network error',
} satisfies RejectValueType;

export const No_Server_Response = {
  success: false,
  message: 'no response by api',
} satisfies RejectValueType;

const fetchNews = createAsyncThunk<
  SuccessResponse,
  FetchNewsPayload,
  { rejectValue: RejectValueType }
>(
  'fetchNews',
  async ({ page, pageSize, query, category, country }, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;
    try {
      const apiUrl = createNewsApiUrl(page, pageSize, query, category, country);
      const { data } = await axios.get<ApiResponse<NewsResponse>>(apiUrl);
      return { success: true, message: data.message, ...data.data };
    } catch (error) {
      const err = error as AxiosError<ApiErrorResponse>;
      const { response, code } = err;
      if (code === 'ERR_NETWORK') return rejectWithValue(No_Network_Response);
      if (!response) return rejectWithValue(No_Server_Response);
      return rejectWithValue(response.data);
    }
  }
);

export default fetchNews;
