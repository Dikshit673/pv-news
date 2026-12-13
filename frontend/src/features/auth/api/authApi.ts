import type { ApiResponse } from '@/shared/types/api';

import type { AuthSession, AuthUser } from '../types';
import { apiClient } from './apiClient';

export const register = (email: string, password: string) =>
  apiClient.post<ApiResponse<AuthSession>>('/auth/register', {
    email,
    password,
  });

export const login = (email: string, password: string) =>
  apiClient.post<ApiResponse<AuthSession>>('/auth/login', { email, password });

export const refreshSession = () =>
  apiClient.post<ApiResponse<AuthSession>>('/auth/refresh');

export const logout = () => apiClient.post('/auth/logout');

export const getCurrentUser = () =>
  apiClient.get<ApiResponse<{ user: AuthUser }>>('/auth/me');
