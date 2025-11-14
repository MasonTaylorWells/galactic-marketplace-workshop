import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { authAPI } from '@/api/auth';
import type { User } from '@/types';

export const useUserStore = defineStore('user', () => {
  const user = ref<User | null>(null);
  const token = ref<string | null>(localStorage.getItem('token'));
  const loading = ref(false);
  const error = ref<string | null>(null);

  const isAuthenticated = computed(() => !!token.value);
  const isAdmin = computed(() => user.value?.role === 'admin');

  async function login(email: string, password: string) {
    loading.value = true;
    error.value = null;
    try {
      const response = await authAPI.login(email, password);
      user.value = response.user;
      token.value = response.token;
      localStorage.setItem('token', response.token);
      return true;
    } catch (err: any) {
      error.value = err.response?.data?.error || 'Login failed';
      return false;
    } finally {
      loading.value = false;
    }
  }

  async function register(name: string, email: string, password: string, planet?: string) {
    loading.value = true;
    error.value = null;
    try {
      const response = await authAPI.register(name, email, password, planet);
      user.value = response.user;
      token.value = response.token;
      localStorage.setItem('token', response.token);
      return true;
    } catch (err: any) {
      error.value = err.response?.data?.error || 'Registration failed';
      return false;
    } finally {
      loading.value = false;
    }
  }

  async function fetchProfile() {
    if (!token.value) return;

    loading.value = true;
    try {
      const response = await authAPI.getProfile();
      user.value = response.user;
    } catch (err: any) {
      error.value = err.response?.data?.error || 'Failed to fetch profile';
      // If token is invalid, logout
      if (err.response?.status === 401) {
        logout();
      }
    } finally {
      loading.value = false;
    }
  }

  function logout() {
    user.value = null;
    token.value = null;
    localStorage.removeItem('token');
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    isAdmin,
    login,
    register,
    fetchProfile,
    logout
  };
});
