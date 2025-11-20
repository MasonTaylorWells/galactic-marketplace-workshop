import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { ordersAPI } from '@/api/orders';
import { productsAPI } from '@/api/products';
import type { Order, Product } from '@/types';

export const useAdminStore = defineStore('admin', () => {
  const orders = ref<Order[]>([]);
  const products = ref<Product[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  // Note: Filtering is intentionally left incomplete for workshop Task #3
  const filters = ref({
    category: 'all',
    stockStatus: 'all'
  });

  async function fetchAllOrders() {
    loading.value = true;
    error.value = null;
    try {
      const response = await ordersAPI.getAllOrders();
      orders.value = response.orders;
    } catch (err: any) {
      error.value = err.response?.data?.error || 'Failed to fetch orders';
    } finally {
      loading.value = false;
    }
  }

  async function fetchAllProducts() {
    loading.value = true;
    error.value = null;
    try {
      const response = await productsAPI.getProducts();
      products.value = response.products;
    } catch (err: any) {
      error.value = err.response?.data?.error || 'Failed to fetch products';
    } finally {
      loading.value = false;
    }
  }

  async function updateOrderStatus(orderId: number, status: string) {
    try {
      await ordersAPI.updateOrderStatus(orderId, status);
      const order = orders.value.find(o => o.id === orderId);
      if (order) {
        order.status = status as any;
      }
    } catch (err: any) {
      error.value = err.response?.data?.error || 'Failed to update order status';
      throw err;
    }
  }

  async function updateProductStock(productId: number, stockQuantity: number) {
    try {
      await productsAPI.updateStock(productId, stockQuantity);
      const product = products.value.find(p => p.id === productId);
      if (product) {
        product.stock_quantity = stockQuantity;
      }
    } catch (err: any) {
      error.value = err.response?.data?.error || 'Failed to update stock';
      throw err;
    }
  }

  function updateFilters(newFilters: Partial<typeof filters.value>) {
    filters.value = { ...filters.value, ...newFilters };
  }

  // Computed property to filter products based on current filters
  const filteredProducts = computed(() => {
    let filtered = products.value;

    // Filter by category
    if (filters.value.category !== 'all') {
      filtered = filtered.filter(product => product.category === filters.value.category);
    }

    // Filter by stock status
    if (filters.value.stockStatus !== 'all') {
      filtered = filtered.filter(product => {
        const stock = product.stock_quantity;
        switch (filters.value.stockStatus) {
          case 'in-stock':
            return stock > 10;
          case 'low-stock':
            return stock > 0 && stock <= 10;
          case 'out-of-stock':
            return stock === 0;
          default:
            return true;
        }
      });
    }

    return filtered;
  });

  return {
    orders,
    products,
    filteredProducts,
    filters,
    loading,
    error,
    fetchAllOrders,
    fetchAllProducts,
    updateOrderStatus,
    updateProductStock,
    updateFilters
  };
});
