import apiClient from './client';
import type { Review } from '@/types';

export const reviewsAPI = {
  async getProductReviews(productId: number): Promise<{ reviews: Review[] }> {
    const response = await apiClient.get<{ reviews: Review[] }>(`/reviews/product/${productId}`);
    return response.data;
  },

  async createReview(productId: number, rating: number, title: string, comment: string): Promise<{ success: boolean; reviewId: number }> {
    const response = await apiClient.post<{ success: boolean; reviewId: number }>(`/reviews/product/${productId}`, {
      rating,
      title,
      comment
    });
    return response.data;
  }
};
