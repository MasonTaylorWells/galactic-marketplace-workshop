import apiClient from './client';
import type { Order, CreateOrderPayload } from '@/types';

export const ordersAPI = {
  async createOrder(payload: CreateOrderPayload): Promise<{ success: boolean; orderId: number; trackingNumber: string }> {
    const response = await apiClient.post<{ success: boolean; orderId: number; trackingNumber: string }>('/orders', payload);
    return response.data;
  },

  async getUserOrders(): Promise<{ orders: Order[] }> {
    const response = await apiClient.get<{ orders: Order[] }>('/orders/my-orders');
    return response.data;
  },

  async getOrderById(id: number): Promise<{ order: Order }> {
    const response = await apiClient.get<{ order: Order }>(`/orders/${id}`);
    return response.data;
  },

  async getAllOrders(): Promise<{ orders: Order[] }> {
    const response = await apiClient.get<{ orders: Order[] }>('/orders/all');
    return response.data;
  },

  async updateOrderStatus(id: number, status: string): Promise<{ success: boolean }> {
    const response = await apiClient.patch<{ success: boolean }>(`/orders/${id}/status`, { status });
    return response.data;
  }
};
