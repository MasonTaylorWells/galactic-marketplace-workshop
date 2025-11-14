<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="font-orbitron text-4xl font-bold text-white mb-8">Checkout</h1>

    <!-- Empty Cart Redirect -->
    <div v-if="cartStore.items.length === 0" class="glass-card text-center py-16">
      <h2 class="font-orbitron text-2xl text-white mb-4">Your cart is empty</h2>
      <RouterLink to="/products" class="btn-primary inline-block">Browse Products</RouterLink>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Checkout Form -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Step 1: Shipping Information -->
        <div class="glass-card">
          <div class="flex items-center justify-between mb-6">
            <h2 class="font-orbitron text-2xl font-bold text-white">1. Shipping Information</h2>
            <span v-if="currentStep > 1" class="text-green-400">✓</span>
          </div>

          <div v-show="currentStep === 1" class="space-y-4">
            <div>
              <label class="block text-white/70 mb-2">Destination Planet</label>
              <select v-model="shippingInfo.planet" class="input-field" required>
                <option value="">Select a planet</option>
                <option value="Earth">Earth</option>
                <option value="Mars">Mars</option>
                <option value="Jupiter">Jupiter</option>
                <option value="Saturn">Saturn</option>
                <option value="Neptune">Neptune</option>
                <option value="Alpha Centauri">Alpha Centauri</option>
              </select>
            </div>

            <div>
              <label class="block text-white/70 mb-2">Shipping Address</label>
              <textarea
                v-model="shippingInfo.address"
                rows="3"
                class="input-field resize-none"
                placeholder="Enter your complete shipping address"
                required
              ></textarea>
            </div>

            <button
              @click="nextStep"
              :disabled="!shippingInfo.planet || !shippingInfo.address"
              class="btn-primary"
              :class="{ 'opacity-50 cursor-not-allowed': !shippingInfo.planet || !shippingInfo.address }"
            >
              Continue to Payment
            </button>
          </div>

          <div v-show="currentStep > 1" class="text-white/70">
            <p><strong>Planet:</strong> {{ shippingInfo.planet }}</p>
            <p><strong>Address:</strong> {{ shippingInfo.address }}</p>
            <button @click="currentStep = 1" class="text-neon-cyan hover:text-neon-purple transition-colors text-sm mt-2">
              Edit
            </button>
          </div>
        </div>

        <!-- Step 2: Payment Method -->
        <div class="glass-card">
          <div class="flex items-center justify-between mb-6">
            <h2 class="font-orbitron text-2xl font-bold text-white">2. Payment Method</h2>
            <span v-if="currentStep > 2" class="text-green-400">✓</span>
          </div>

          <div v-show="currentStep === 2" class="space-y-4">
            <div class="space-y-3">
              <label class="flex items-center space-x-3 glass p-4 rounded-lg cursor-pointer hover:bg-white/10 transition-all">
                <input
                  type="radio"
                  v-model="paymentMethod"
                  value="Galactic Credit Card"
                  class="form-radio text-neon-cyan"
                />
                <span class="text-white">Galactic Credit Card</span>
              </label>

              <label class="flex items-center space-x-3 glass p-4 rounded-lg cursor-pointer hover:bg-white/10 transition-all">
                <input
                  type="radio"
                  v-model="paymentMethod"
                  value="Crypto Transfer"
                  class="form-radio text-neon-cyan"
                />
                <span class="text-white">Crypto Transfer</span>
              </label>

              <label class="flex items-center space-x-3 glass p-4 rounded-lg cursor-pointer hover:bg-white/10 transition-all">
                <input
                  type="radio"
                  v-model="paymentMethod"
                  value="Planetary Bank Transfer"
                  class="form-radio text-neon-cyan"
                />
                <span class="text-white">Planetary Bank Transfer</span>
              </label>

              <label class="flex items-center space-x-3 glass p-4 rounded-lg cursor-pointer hover:bg-white/10 transition-all">
                <input
                  type="radio"
                  v-model="paymentMethod"
                  value="Quantum Wallet"
                  class="form-radio text-neon-cyan"
                />
                <span class="text-white">Quantum Wallet</span>
              </label>
            </div>

            <div class="flex space-x-4">
              <button @click="currentStep = 1" class="glass px-6 py-2 rounded-lg hover:bg-white/10 transition-all">
                Back
              </button>
              <button
                @click="nextStep"
                :disabled="!paymentMethod"
                class="btn-primary flex-1"
                :class="{ 'opacity-50 cursor-not-allowed': !paymentMethod }"
              >
                Continue to Review
              </button>
            </div>
          </div>

          <div v-show="currentStep > 2" class="text-white/70">
            <p><strong>Method:</strong> {{ paymentMethod }}</p>
            <button @click="currentStep = 2" class="text-neon-cyan hover:text-neon-purple transition-colors text-sm mt-2">
              Edit
            </button>
          </div>
        </div>

        <!-- Step 3: Review Order -->
        <div class="glass-card">
          <h2 class="font-orbitron text-2xl font-bold text-white mb-6">3. Review Order</h2>

          <div v-show="currentStep === 3">
            <div class="space-y-4 mb-6">
              <div v-for="item in cartStore.items" :key="item.product.id" class="flex items-center space-x-4 pb-4 border-b border-white/10">
                <img :src="item.product.image_url" :alt="item.product.name" class="w-16 h-16 object-cover rounded" />
                <div class="flex-1">
                  <p class="text-white font-semibold">{{ item.product.name }}</p>
                  <p class="text-white/60 text-sm">Qty: {{ item.quantity }}</p>
                </div>
                <p class="text-neon-cyan font-orbitron font-bold">
                  {{ formatPrice(item.product.price * item.quantity) }} GC
                </p>
              </div>
            </div>

            <div class="flex space-x-4">
              <button @click="currentStep = 2" class="glass px-6 py-2 rounded-lg hover:bg-white/10 transition-all">
                Back
              </button>
              <button
                @click="placeOrder"
                :disabled="processingOrder"
                class="btn-neon flex-1"
                :class="{ 'opacity-50 cursor-not-allowed': processingOrder }"
              >
                {{ processingOrder ? 'Processing...' : 'Place Order' }}
              </button>
            </div>

            <p v-if="orderError" class="text-red-400 text-sm mt-4">{{ orderError }}</p>
          </div>
        </div>
      </div>

      <!-- Order Summary -->
      <div class="lg:col-span-1">
        <div class="glass-card sticky top-8 space-y-4">
          <h2 class="font-orbitron text-2xl font-bold text-white mb-4">Order Summary</h2>

          <div class="space-y-3 text-white/70">
            <div class="flex justify-between">
              <span>Subtotal ({{ cartStore.itemCount }} items)</span>
              <span>{{ formatPrice(cartStore.subtotal) }} GC</span>
            </div>
            <div class="flex justify-between">
              <span>Shipping</span>
              <span>{{ cartStore.shippingCost === 0 ? 'FREE' : formatPrice(cartStore.shippingCost) + ' GC' }}</span>
            </div>
            <div v-if="cartStore.discount > 0" class="flex justify-between text-green-400">
              <span>Discount</span>
              <span>-{{ formatPrice(cartStore.discount) }} GC</span>
            </div>
            <div class="flex justify-between text-white font-orbitron font-bold text-xl border-t border-white/10 pt-3">
              <span>Total</span>
              <span class="text-neon-cyan">{{ formatPrice(cartStore.total) }} GC</span>
            </div>
          </div>

          <div v-if="shippingInfo.planet" class="border-t border-white/10 pt-4 text-white/70 text-sm">
            <p class="font-semibold text-white mb-2">Estimated Delivery</p>
            <p>{{ getEstimatedDelivery(shippingInfo.planet) }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, RouterLink } from 'vue-router';
import { useCartStore } from '@/stores/cart';
import { useUserStore } from '@/stores/user';
import { ordersAPI } from '@/api/orders';
import type { CreateOrderPayload } from '@/types';

const router = useRouter();
const cartStore = useCartStore();
const userStore = useUserStore();

const currentStep = ref(1);
const shippingInfo = ref({
  planet: '',
  address: ''
});
const paymentMethod = ref('');
const processingOrder = ref(false);
const orderError = ref<string | null>(null);

function nextStep() {
  if (currentStep.value < 3) {
    currentStep.value++;
  }
}

async function placeOrder() {
  if (!userStore.isAuthenticated) {
    router.push('/login');
    return;
  }

  processingOrder.value = true;
  orderError.value = null;

  try {
    const orderPayload: CreateOrderPayload = {
      items: cartStore.items.map(item => ({
        product_id: item.product.id,
        quantity: item.quantity,
        price: item.product.price
      })),
      shipping_planet: shippingInfo.value.planet,
      shipping_address: shippingInfo.value.address,
      payment_method: paymentMethod.value,
      total: cartStore.total,
      shipping_cost: cartStore.shippingCost
    };

    const response = await ordersAPI.createOrder(orderPayload);

    if (response.success) {
      cartStore.clearCart();
      router.push(`/order-confirmation/${response.orderId}`);
    }
  } catch (err: any) {
    orderError.value = err.response?.data?.error || 'Failed to place order';
  } finally {
    processingOrder.value = false;
  }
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
</script>
