import axios, {
  type AxiosError,
  type InternalAxiosRequestConfig,
} from 'axios';

import type { ApiResponse } from '@/shared/types/api';

import type { AuthSession } from '../types';

const apiBaseUrl = import.meta.env.VITE_API_URL || '/api/v1';

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
});

const refreshClient = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
});

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

let accessToken: string | null = null;
let refreshRequest: Promise<string> | null = null;

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

apiClient.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const request = error.config as RetriableRequestConfig | undefined;
    const excludedEndpoints = [
      '/auth/login',
      '/auth/register',
      '/auth/refresh',
      '/auth/logout',
    ];

    if (
      error.response?.status !== 401 ||
      !request ||
      request._retry ||
      excludedEndpoints.some((endpoint) => request.url?.includes(endpoint))
    ) {
      return Promise.reject(error);
    }

    request._retry = true;
    if (!refreshRequest) {
      refreshRequest = refreshClient
        .post<ApiResponse<AuthSession>>('/auth/refresh')
        .then(({ data }) => {
          setAccessToken(data.data.accessToken);
          return data.data.accessToken;
        })
        .finally(() => {
          refreshRequest = null;
        });
    }

    try {
      const token = await refreshRequest;
      request.headers.Authorization = `Bearer ${token}`;
      return apiClient(request);
    } catch (refreshError) {
      setAccessToken(null);
      window.dispatchEvent(new Event('auth:expired'));
      return Promise.reject(refreshError);
    }
  }
);
