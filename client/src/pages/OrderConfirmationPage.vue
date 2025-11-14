<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center items-center min-h-[400px]">
      <div class="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-neon-cyan"></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="glass-card text-center py-12">
      <p class="text-red-400 text-lg mb-4">{{ error }}</p>
      <RouterLink to="/account" class="btn-primary inline-block">View Orders</RouterLink>
    </div>

    <!-- Order Confirmation -->
    <div v-else-if="order" class="max-w-3xl mx-auto">
      <!-- Success Header -->
      <div class="glass-card text-center mb-8 animate-float">
        <div class="text-6xl mb-4">✓</div>
        <h1 class="font-orbitron text-3xl font-bold text-white mb-2">Order Confirmed!</h1>
        <p class="text-white/70 text-lg">Thank you for your purchase</p>
      </div>

      <!-- Order Details -->
      <div class="glass-card mb-8">
        <h2 class="font-orbitron text-2xl font-bold text-white mb-6">Order Details</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <p class="text-white/50 text-sm mb-1">Order Number</p>
            <p class="text-white font-orbitron font-bold text-xl">#{{ order.id }}</p>
          </div>

          <div>
            <p class="text-white/50 text-sm mb-1">Order Date</p>
            <p class="text-white font-semibold">{{ formatDate(order.created_at) }}</p>
          </div>

          <div>
            <p class="text-white/50 text-sm mb-1">Tracking Number</p>
            <p class="text-neon-cyan font-orbitron font-bold">{{ order.tracking_number || 'Pending' }}</p>
          </div>

          <div>
            <p class="text-white/50 text-sm mb-1">Status</p>
            <span
              class="inline-block px-3 py-1 rounded-full text-xs font-semibold"
              :class="getStatusClass(order.status)"
            >
              {{ order.status.toUpperCase() }}
            </span>
          </div>
        </div>

        <div class="border-t border-white/10 pt-6 space-y-4">
          <div>
            <p class="text-white/50 text-sm mb-1">Shipping Destination</p>
            <p class="text-white font-semibold">{{ order.shipping_planet }}</p>
            <p class="text-white/70 text-sm mt-1">{{ order.shipping_address }}</p>
          </div>

          <div>
            <p class="text-white/50 text-sm mb-1">Payment Method</p>
            <p class="text-white font-semibold">{{ order.payment_method }}</p>
          </div>

          <div>
            <p class="text-white/50 text-sm mb-1">Estimated Delivery</p>
            <p class="text-white font-semibold">{{ getEstimatedDelivery(order.shipping_planet) }}</p>
          </div>
        </div>
      </div>

      <!-- Order Items -->
      <div class="glass-card mb-8">
        <h2 class="font-orbitron text-2xl font-bold text-white mb-6">Order Items</h2>

        <div class="space-y-4">
          <div
            v-for="item in order.items"
            :key="item.id"
            class="flex items-center space-x-4 pb-4 border-b border-white/10 last:border-0"
          >
            <img
              v-if="item.image_url"
              :src="item.image_url"
              :alt="item.name || 'Product'"
              class="w-20 h-20 object-cover rounded"
            />
            <div class="flex-1">
              <p class="text-white font-semibold">{{ item.name || item.product?.name || 'Product' }}</p>
              <p class="text-white/60 text-sm">{{ item.manufacturer || item.product?.manufacturer || '' }}</p>
              <p class="text-white/60 text-sm">Quantity: {{ item.quantity }}</p>
            </div>
            <div class="text-right">
              <p class="text-white/50 text-sm">{{ formatPrice(item.price) }} GC each</p>
              <p class="text-neon-cyan font-orbitron font-bold">
                {{ formatPrice(item.price * item.quantity) }} GC
              </p>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="border-t border-white/10 mt-6 pt-6 space-y-3">
          <div class="flex justify-between text-white/70">
            <span>Subtotal</span>
            <span>{{ formatPrice(order.total - order.shipping_cost) }} GC</span>
          </div>
          <div class="flex justify-between text-white/70">
            <span>Shipping</span>
            <span>{{ order.shipping_cost === 0 ? 'FREE' : formatPrice(order.shipping_cost) + ' GC' }}</span>
          </div>
          <div class="flex justify-between text-white font-orbitron font-bold text-xl border-t border-white/10 pt-3">
            <span>Total</span>
            <span class="text-neon-cyan">{{ formatPrice(order.total) }} GC</span>
          </div>
        </div>
      </div>

      <!-- Next Steps -->
      <div class="glass-card">
        <h2 class="font-orbitron text-xl font-bold text-white mb-4">What's Next?</h2>
        <ul class="space-y-3 text-white/70 mb-6">
          <li class="flex items-start">
            <span class="text-neon-cyan mr-2">→</span>
            <span>You will receive a confirmation email shortly with your order details</span>
          </li>
          <li class="flex items-start">
            <span class="text-neon-cyan mr-2">→</span>
            <span>Track your order status in your account dashboard</span>
          </li>
          <li class="flex items-start">
            <span class="text-neon-cyan mr-2">→</span>
            <span>Your order will be processed and shipped within 1-2 business days</span>
          </li>
          <li class="flex items-start">
            <span class="text-neon-cyan mr-2">→</span>
            <span>Intergalactic shipping times vary by destination</span>
          </li>
        </ul>

        <div class="flex flex-col sm:flex-row gap-4">
          <RouterLink to="/account" class="btn-primary flex-1 text-center">
            View Order History
          </RouterLink>
          <RouterLink to="/products" class="glass px-6 py-2 rounded-lg hover:bg-white/10 transition-all flex-1 text-center">
            Continue Shopping
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { ordersAPI } from '@/api/orders';
import type { Order } from '@/types';

const route = useRoute();
const order = ref<Order | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);

onMounted(async () => {
  const orderId = Number(route.params.id);
  if (!orderId || isNaN(orderId)) {
    error.value = 'Invalid order ID';
    loading.value = false;
    return;
  }

  try {
    const response = await ordersAPI.getOrderById(orderId);
    order.value = response.order;
  } catch (err: any) {
    error.value = err.response?.data?.error || 'Failed to fetch order details';
  } finally {
    loading.value = false;
  }
});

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

function getEstimatedDelivery(planet: string): string {
  const deliveryTimes: Record<string, string> = {
    'Earth': '2-3 days',
    'Mars': '5-7 days',
    'Jupiter': '10-14 days',
    'Saturn': '14-21 days',
    'Neptune': '21-30 days',
    'Alpha Centauri': '4-6 years'
  };
  return deliveryTimes[planet] || '7-14 days';
}

function formatPrice(price: number): string {
  return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}
</script>
