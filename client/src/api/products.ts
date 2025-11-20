import apiClient from './client';
import type { Product, Category, ProductFilters, ProductSuggestion } from '@/types';

export const productsAPI = {
  async getProducts(filters?: ProductFilters): Promise<{ products: Product[] }> {
    const response = await apiClient.get<{ products: Product[] }>('/products', { params: filters });
    return response.data;
  },

  async getProductById(id: number): Promise<{ product: Product }> {
    const response = await apiClient.get<{ product: Product }>(`/products/${id}`);
    return response.data;
  },

  async getCategories(): Promise<{ categories: Category[] }> {
    const response = await apiClient.get<{ categories: Category[] }>('/products/categories');
    return response.data;
  },

  async updateStock(id: number, stock_quantity: number): Promise<{ success: boolean }> {
    const response = await apiClient.patch<{ success: boolean }>(`/products/${id}/stock`, { stock_quantity });
    return response.data;
  },

  async searchProducts(query: string): Promise<{ suggestions: ProductSuggestion[] }> {
    const response = await apiClient.get<{ suggestions: ProductSuggestion[] }>('/products/search-suggestions', {
      params: { q: query }
    });
    return response.data;
  }
};
