<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="font-orbitron text-4xl font-bold text-white mb-8">My Account</h1>

    <!-- Not Logged In -->
    <div v-if="!userStore.isAuthenticated" class="glass-card text-center py-16">
      <h2 class="font-orbitron text-2xl text-white mb-4">Please log in to view your account</h2>
      <RouterLink to="/login" class="btn-primary inline-block">Log In</RouterLink>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- User Profile -->
      <div class="lg:col-span-1">
        <div class="glass-card space-y-6">
          <h2 class="font-orbitron text-2xl font-bold text-white">Profile</h2>

          <div class="space-y-4">
            <div>
              <p class="text-white/50 text-sm">Name</p>
              <p class="text-white font-semibold">{{ userStore.user?.name }}</p>
            </div>

            <div>
              <p class="text-white/50 text-sm">Email</p>
              <p class="text-white font-semibold">{{ userStore.user?.email }}</p>
            </div>

            <div>
              <p class="text-white/50 text-sm">Home Planet</p>
              <p class="text-white font-semibold">{{ userStore.user?.planet || 'Not specified' }}</p>
            </div>

            <div>
              <p class="text-white/50 text-sm">Account Type</p>
              <p class="text-white font-semibold capitalize">{{ userStore.user?.role }}</p>
            </div>
          </div>

          <div class="border-t border-white/10 pt-6">
            <button @click="handleLogout" class="glass px-4 py-2 rounded-lg hover:bg-white/10 transition-all w-full">
              Log Out
            </button>
          </div>

          <div v-if="userStore.isAdmin" class="border-t border-white/10 pt-6">
            <RouterLink to="/admin" class="btn-neon w-full block text-center">
              Admin Dashboard
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Order History -->
      <div class="lg:col-span-2">
        <div class="glass-card">
          <h2 class="font-orbitron text-2xl font-bold text-white mb-6">Order History</h2>

          <!-- Loading -->
          <div v-if="loading" class="flex justify-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon-cyan"></div>
          </div>

          <!-- Error -->
          <div v-else-if="error" class="text-center py-12">
            <p class="text-red-400">{{ error }}</p>
            <button @click="fetchOrders" class="btn-primary mt-4">Retry</button>
          </div>

          <!-- No Orders -->
          <div v-else-if="orders.length === 0" class="text-center py-12">
            <p class="text-white/60 mb-4">No orders yet</p>
            <RouterLink to="/products" class="btn-primary inline-block">Start Shopping</RouterLink>
          </div>

          <!-- Orders List -->
          <div v-else class="space-y-4">
            <div v-for="order in orders" :key="order.id" class="glass p-4 rounded-lg">
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div>
                  <p class="font-orbitron font-bold text-white">Order #{{ order.id }}</p>
                  <p class="text-white/60 text-sm">{{ formatDate(order.created_at) }}</p>
                </div>
                <div class="text-left sm:text-right mt-2 sm:mt-0">
                  <p class="font-orbitron font-bold text-neon-cyan">{{ formatPrice(order.total) }} GC</p>
                  <span
                    class="inline-block px-3 py-1 rounded-full text-xs font-semibold mt-1"
                    :class="getStatusClass(order.status)"
                  >
                    {{ order.status.toUpperCase() }}
                  </span>
                </div>
              </div>

              <div class="space-y-2 text-sm">
                <p class="text-white/70">
                  <strong>Destination:</strong> {{ order.shipping_planet }}
                </p>
                <p class="text-white/70">
                  <strong>Address:</strong> {{ order.shipping_address }}
                </p>
                <p class="text-white/70">
                  <strong>Payment:</strong> {{ order.payment_method }}
                </p>
                <p v-if="order.tracking_number" class="text-white/70">
                  <strong>Tracking:</strong> {{ order.tracking_number }}
                </p>
              </div>

              <!-- Order Items -->
              <div v-if="order.items && order.items.length > 0" class="mt-4 pt-4 border-t border-white/10">
                <p class="text-white/50 text-sm mb-2">Items:</p>
                <div class="space-y-2">
                  <div v-for="item in order.items" :key="item.id" class="flex items-center justify-between text-sm">
                    <div class="flex items-center space-x-3">
                      <img
                        v-if="item.image_url"
                        :src="item.image_url"
                        :alt="item.name || 'Product'"
                        class="w-10 h-10 object-cover rounded"
                      />
                      <div>
                        <p class="text-white">{{ item.name || item.product?.name || 'Product' }}</p>
                        <p class="text-white/60">Qty: {{ item.quantity }}</p>
                      </div>
                    </div>
                    <p class="text-neon-cyan font-semibold">{{ formatPrice(item.price * item.quantity) }} GC</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter, RouterLink } from 'vue-router';
import { useUserStore } from '@/stores/user';
import { ordersAPI } from '@/api/orders';
import type { Order } from '@/types';

const router = useRouter();
const userStore = useUserStore();

const orders = ref<Order[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);

onMounted(() => {
  if (userStore.isAuthenticated) {
    fetchOrders();
  }
});

async function fetchOrders() {
  loading.value = true;
  error.value = null;
  try {
    const response = await ordersAPI.getUserOrders();
    orders.value = response.orders;
  } catch (err: any) {
    error.value = err.response?.data?.error || 'Failed to fetch orders';
  } finally {
    loading.value = false;
  }
}

function handleLogout() {
  userStore.logout();
  router.push('/');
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
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
</script>
