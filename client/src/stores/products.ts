import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { productsAPI } from '@/api/products';
import type { Product, Category, ProductFilters, InventoryUpdate } from '@/types';

export const useProductsStore = defineStore('products', () => {
  const products = ref<Product[]>([]);
  const categories = ref<Category[]>([]);
  const currentProduct = ref<Product | null>(null);
  const filters = ref<ProductFilters>({
    category: 'all',
    search: '',
    sort: 'featured'
  });
  const loading = ref(false);
  const error = ref<string | null>(null);

  // WebSocket connection for inventory updates
  let ws: WebSocket | null = null;

  const filteredProducts = computed(() => {
    return products.value;
  });

  const featuredProducts = computed(() => {
    return products.value.filter(p => p.featured).slice(0, 6);
  });

  async function fetchProducts(customFilters?: ProductFilters) {
    loading.value = true;
    error.value = null;
    try {
      const response = await productsAPI.getProducts(customFilters || filters.value);
      products.value = response.products;
    } catch (err: any) {
      error.value = err.response?.data?.error || 'Failed to fetch products';
    } finally {
      loading.value = false;
    }
  }

  async function fetchProductById(id: number) {
    loading.value = true;
    error.value = null;
    try {
      const response = await productsAPI.getProductById(id);
      currentProduct.value = response.product;
      return response.product;
    } catch (err: any) {
      error.value = err.response?.data?.error || 'Failed to fetch product';
      return null;
    } finally {
      loading.value = false;
    }
  }

  async function fetchCategories() {
    try {
      const response = await productsAPI.getCategories();
      categories.value = response.categories;
    } catch (err: any) {
      error.value = err.response?.data?.error || 'Failed to fetch categories';
    }
  }

  function updateFilters(newFilters: Partial<ProductFilters>) {
    filters.value = { ...filters.value, ...newFilters };
    fetchProducts();
  }

  function connectWebSocket() {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(`${protocol}//${window.location.hostname}:3000/ws/inventory`);

    ws.onmessage = (event) => {
      const message: InventoryUpdate = JSON.parse(event.data);

      if (message.type === 'INVENTORY_UPDATE' && message.data.productId) {
        const product = products.value.find(p => p.id === message.data.productId);
        if (product) {
          product.stock_quantity = message.data.stockQuantity!;
        }
        if (currentProduct.value?.id === message.data.productId) {
          currentProduct.value.stock_quantity = message.data.stockQuantity!;
        }
      } else if (message.type === 'INVENTORY_SNAPSHOT') {
        Object.entries(message.data).forEach(([productId, stockQuantity]) => {
          const product = products.value.find(p => p.id === Number(productId));
          if (product) {
            product.stock_quantity = stockQuantity as number;
          }
        });
      }
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    ws.onclose = () => {
      console.log('WebSocket disconnected. Reconnecting in 5 seconds...');
      setTimeout(() => connectWebSocket(), 5000);
    };
  }

  function disconnectWebSocket() {
    if (ws) {
      ws.close();
      ws = null;
    }
  }

  return {
    products,
    categories,
    currentProduct,
    filters,
    loading,
    error,
    filteredProducts,
    featuredProducts,
    fetchProducts,
    fetchProductById,
    fetchCategories,
    updateFilters,
    connectWebSocket,
    disconnectWebSocket
  };
});
