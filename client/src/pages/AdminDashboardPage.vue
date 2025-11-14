<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="font-orbitron text-4xl font-bold text-white mb-8">Admin Dashboard</h1>

    <!-- Not Admin -->
    <div v-if="!userStore.isAdmin" class="glass-card text-center py-16">
      <h2 class="font-orbitron text-2xl text-white mb-4">Access Denied</h2>
      <p class="text-white/60 mb-8">You must be an admin to access this page.</p>
      <RouterLink to="/" class="btn-primary inline-block">Go Home</RouterLink>
    </div>

    <div v-else class="space-y-8">
      <!-- Products Section -->
      <div class="glass-card">
        <div class="flex items-center justify-between mb-6">
          <h2 class="font-orbitron text-2xl font-bold text-white">Product Inventory</h2>
          <button @click="refreshProducts" class="glass px-4 py-2 rounded-lg hover:bg-white/10 transition-all">
            Refresh
          </button>
        </div>

        <!-- Filters - Intentionally incomplete for workshop Task #3 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label class="block text-white/70 mb-2 text-sm">Filter by Category</label>
            <select
              v-model="adminStore.filters.category"
              @change="adminStore.updateFilters({ category: adminStore.filters.category })"
              class="input-field"
            >
              <option value="all">All Categories</option>
              <option value="spaceship-parts">Spaceship Parts</option>
              <option value="travel-packages">Travel Packages</option>
              <option value="exotic-goods">Exotic Goods</option>
              <option value="spacecraft">Spacecraft</option>
            </select>
          </div>

          <div>
            <label class="block text-white/70 mb-2 text-sm">Filter by Stock Status</label>
            <select
              v-model="adminStore.filters.stockStatus"
              @change="adminStore.updateFilters({ stockStatus: adminStore.filters.stockStatus })"
              class="input-field"
            >
              <option value="all">All Stock Levels</option>
              <option value="in-stock">In Stock</option>
              <option value="low-stock">Low Stock</option>
              <option value="out-of-stock">Out of Stock</option>
            </select>
          </div>
        </div>

        <!-- Note: Filtering is intentionally incomplete -->
        <p class="text-yellow-400 text-sm mb-4 p-3 bg-yellow-500/10 rounded border border-yellow-500/20">
          Note: Product filtering is not yet implemented. This will be completed in Workshop Task #3.
        </p>

        <!-- Loading -->
        <div v-if="adminStore.loading" class="flex justify-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon-cyan"></div>
        </div>

        <!-- Products Table -->
        <div v-else class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-white/10">
                <th class="text-left py-3 px-4 text-white/70 font-semibold">ID</th>
                <th class="text-left py-3 px-4 text-white/70 font-semibold">Product</th>
                <th class="text-left py-3 px-4 text-white/70 font-semibold">Category</th>
                <th class="text-left py-3 px-4 text-white/70 font-semibold">Price</th>
                <th class="text-left py-3 px-4 text-white/70 font-semibold">Stock</th>
                <th class="text-left py-3 px-4 text-white/70 font-semibold">Rating</th>
                <th class="text-left py-3 px-4 text-white/70 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="product in adminStore.products"
                :key="product.id"
                class="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td class="py-3 px-4 text-white/70">{{ product.id }}</td>
                <td class="py-3 px-4">
                  <div class="flex items-center space-x-3">
                    <img :src="product.image_url" :alt="product.name" class="w-12 h-12 object-cover rounded" />
                    <div>
                      <p class="text-white font-semibold">{{ product.name }}</p>
                      <p class="text-white/50 text-sm">{{ product.manufacturer }}</p>
                    </div>
                  </div>
                </td>
                <td class="py-3 px-4 text-white/70 capitalize">{{ product.category.replace('-', ' ') }}</td>
                <td class="py-3 px-4 text-neon-cyan font-orbitron">{{ formatPrice(product.price) }} GC</td>
                <td class="py-3 px-4">
                  <span
                    :class="getStockClass(product.stock_quantity)"
                    class="font-semibold"
                  >
                    {{ product.stock_quantity }}
                  </span>
                </td>
                <td class="py-3 px-4 text-white/70">
                  {{ product.rating.toFixed(1) }} ({{ product.review_count }})
                </td>
                <td class="py-3 px-4">
                  <button
                    @click="openStockModal(product)"
                    class="text-neon-cyan hover:text-neon-purple transition-colors text-sm"
                  >
                    Update Stock
                  </button>
                </td>
              </tr>
            </tbody>
          </table>

          <p v-if="adminStore.products.length === 0" class="text-center py-8 text-white/60">
            No products found
          </p>
        </div>
      </div>

      <!-- Orders Section -->
      <div class="glass-card">
        <div class="flex items-center justify-between mb-6">
          <h2 class="font-orbitron text-2xl font-bold text-white">Recent Orders</h2>
          <button @click="refreshOrders" class="glass px-4 py-2 rounded-lg hover:bg-white/10 transition-all">
            Refresh
          </button>
        </div>

        <!-- Loading -->
        <div v-if="adminStore.loading" class="flex justify-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon-cyan"></div>
        </div>

        <!-- Orders Table -->
        <div v-else class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-white/10">
                <th class="text-left py-3 px-4 text-white/70 font-semibold">Order ID</th>
                <th class="text-left py-3 px-4 text-white/70 font-semibold">Date</th>
                <th class="text-left py-3 px-4 text-white/70 font-semibold">Customer</th>
                <th class="text-left py-3 px-4 text-white/70 font-semibold">Total</th>
                <th class="text-left py-3 px-4 text-white/70 font-semibold">Status</th>
                <th class="text-left py-3 px-4 text-white/70 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="order in adminStore.orders"
                :key="order.id"
                class="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td class="py-3 px-4 text-white font-orbitron">#{{ order.id }}</td>
                <td class="py-3 px-4 text-white/70">{{ formatDate(order.created_at) }}</td>
                <td class="py-3 px-4 text-white/70">User #{{ order.user_id }}</td>
                <td class="py-3 px-4 text-neon-cyan font-orbitron">{{ formatPrice(order.total) }} GC</td>
                <td class="py-3 px-4">
                  <span
                    class="px-3 py-1 rounded-full text-xs font-semibold"
                    :class="getStatusClass(order.status)"
                  >
                    {{ order.status.toUpperCase() }}
                  </span>
                </td>
                <td class="py-3 px-4">
                  <select
                    :value="order.status"
                    @change="updateStatus(order.id, ($event.target as HTMLSelectElement).value)"
                    class="glass px-3 py-1 rounded text-sm text-white"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            </tbody>
          </table>

          <p v-if="adminStore.orders.length === 0" class="text-center py-8 text-white/60">
            No orders found
          </p>
        </div>
      </div>
    </div>

    <!-- Stock Update Modal -->
    <div
      v-if="stockModal.show"
      class="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
      @click.self="closeStockModal"
    >
      <div class="glass-card max-w-md w-full">
        <h3 class="font-orbitron text-xl text-white mb-4">Update Stock</h3>
        <p class="text-white/70 mb-4">{{ stockModal.product?.name }}</p>

        <div class="mb-6">
          <label class="block text-white/70 mb-2">Stock Quantity</label>
          <input
            v-model.number="stockModal.newQuantity"
            type="number"
            min="0"
            class="input-field"
          />
        </div>

        <div class="flex space-x-4">
          <button @click="closeStockModal" class="glass px-4 py-2 rounded-lg hover:bg-white/10 transition-all flex-1">
            Cancel
          </button>
          <button @click="updateStock" class="btn-primary flex-1">
            Update
          </button>
        </div>

        <p v-if="stockModal.error" class="text-red-400 text-sm mt-4">{{ stockModal.error }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { useUserStore } from '@/stores/user';
import { useAdminStore } from '@/stores/admin';
import type { Product } from '@/types';

const userStore = useUserStore();
const adminStore = useAdminStore();

const stockModal = ref({
  show: false,
  product: null as Product | null,
  newQuantity: 0,
  error: null as string | null
});

onMounted(() => {
  if (userStore.isAdmin) {
    refreshProducts();
    refreshOrders();
  }
});

async function refreshProducts() {
  await adminStore.fetchAllProducts();
}

async function refreshOrders() {
  await adminStore.fetchAllOrders();
}

function openStockModal(product: Product) {
  stockModal.value = {
    show: true,
    product,
    newQuantity: product.stock_quantity,
    error: null
  };
}

function closeStockModal() {
  stockModal.value = {
    show: false,
    product: null,
    newQuantity: 0,
    error: null
  };
}

async function updateStock() {
  if (!stockModal.value.product) return;

  try {
    await adminStore.updateProductStock(stockModal.value.product.id, stockModal.value.newQuantity);
    closeStockModal();
  } catch (err: any) {
    stockModal.value.error = err.response?.data?.error || 'Failed to update stock';
  }
}

async function updateStatus(orderId: number, newStatus: string) {
  try {
    await adminStore.updateOrderStatus(orderId, newStatus);
  } catch (err) {
    console.error('Failed to update order status:', err);
  }
}

function getStockClass(stock: number): string {
  if (stock === 0) return 'text-red-400';
  if (stock < 10) return 'text-yellow-400';
  return 'text-green-400';
}

function getStatusClass(status: string): string {
  const classes: Record<string, string> = {
    pending: 'bg-yellow-500/20 text-yellow-400',
    processing: 'bg-blue-500/20 text-blue-400',
    shipped: 'bg-purple-500/20 text-purple-400',
    delivered: 'bg-green-500/20 text-green-400',
    cancelled: 'bg-red-500/20 text-red-400'
  };
  return classes[status] || 'bg-gray-500/20 text-gray-400';
}

function formatPrice(price: number): string {
  return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
</script>
