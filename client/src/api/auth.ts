import apiClient from './client';
import type { AuthResponse, User } from '@/types';

export const authAPI = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/login', { email, password });
    return response.data;
  },

  async register(name: string, email: string, password: string, planet?: string): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/register', { name, email, password, planet });
    return response.data;
  },

  async getProfile(): Promise<{ user: User }> {
    const response = await apiClient.get<{ user: User }>('/auth/profile');
    return response.data;
  }
};
