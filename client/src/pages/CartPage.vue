<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="font-orbitron text-4xl font-bold text-white mb-8">Shopping Cart</h1>

    <!-- Empty Cart -->
    <div v-if="cartStore.items.length === 0" class="glass-card text-center py-16">
      <div class="text-6xl mb-4">🛒</div>
      <h2 class="font-orbitron text-2xl text-white mb-4">Your cart is empty</h2>
      <p class="text-white/60 mb-8">Explore the galaxy's finest products!</p>
      <RouterLink to="/products" class="btn-primary inline-block">Browse Products</RouterLink>
    </div>

    <!-- Cart Items -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Items List -->
      <div class="lg:col-span-2 space-y-4">
        <div v-for="item in cartStore.items" :key="item.product.id" class="glass-card">
          <div class="flex flex-col sm:flex-row gap-4">
            <!-- Product Image -->
            <RouterLink :to="`/products/${item.product.id}`" class="flex-shrink-0">
              <img
                :src="item.product.image_url"
                :alt="item.product.name"
                class="w-full sm:w-32 h-32 object-cover rounded-lg hover:opacity-80 transition-opacity"
              />
            </RouterLink>

            <!-- Product Details -->
            <div class="flex-1 space-y-2">
              <RouterLink :to="`/products/${item.product.id}`">
                <h3 class="font-orbitron font-bold text-lg text-white hover:text-neon-cyan transition-colors">
                  {{ item.product.name }}
                </h3>
              </RouterLink>
              <p class="text-white/60 text-sm">{{ item.product.manufacturer }}</p>
              <p class="text-neon-cyan font-orbitron font-bold">
                {{ formatPrice(item.product.price) }} GC
              </p>
              <p class="text-white/50 text-sm">
                {{ item.product.stock_quantity }} available
              </p>
            </div>

            <!-- Quantity Controls -->
            <div class="flex sm:flex-col items-center justify-between sm:justify-center gap-4">
              <div class="flex items-center space-x-3">
                <button
                  @click="cartStore.updateQuantity(item.product.id, item.quantity - 1)"
                  class="glass px-3 py-1 rounded hover:bg-white/10 transition-all"
                  :disabled="item.quantity <= 1"
                >
                  -
                </button>
                <span class="text-white font-orbitron w-12 text-center">{{ item.quantity }}</span>
                <button
                  @click="cartStore.updateQuantity(item.product.id, item.quantity + 1)"
                  class="glass px-3 py-1 rounded hover:bg-white/10 transition-all"
                  :disabled="item.quantity >= item.product.stock_quantity"
                >
                  +
                </button>
              </div>

              <!-- Item Total & Remove -->
              <div class="flex sm:flex-col items-center gap-3">
                <p class="font-orbitron font-bold text-white">
                  {{ formatPrice(item.product.price * item.quantity) }} GC
                </p>
                <button
                  @click="cartStore.removeFromCart(item.product.id)"
                  class="text-red-400 hover:text-red-300 transition-colors text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Summary -->
      <div class="lg:col-span-1">
        <div class="glass-card sticky top-8 space-y-6">
          <h2 class="font-orbitron text-2xl font-bold text-white">Order Summary</h2>

          <!-- Promo Code -->
          <div>
            <label class="block text-white/70 mb-2 text-sm">Promo Code</label>
            <div class="flex space-x-2">
              <input
                v-model="promoCodeInput"
                type="text"
                class="input-field flex-1"
                placeholder="Enter code"
                :disabled="!!cartStore.promoCode"
              />
              <button
                v-if="!cartStore.promoCode"
                @click="applyPromo"
                class="btn-primary"
              >
                Apply
              </button>
              <button
                v-else
                @click="removePromo"
                class="glass px-4 py-2 rounded-lg hover:bg-white/10 transition-all"
              >
                Remove
              </button>
            </div>
            <p v-if="promoError" class="text-red-400 text-sm mt-1">{{ promoError }}</p>
            <p v-if="cartStore.promoCode" class="text-green-400 text-sm mt-1">
              Code "{{ cartStore.promoCode }}" applied!
            </p>
            <p class="text-white/50 text-xs mt-2">
              Try: MARS10, SPACE20, or FREESHIP
            </p>
          </div>

          <!-- Price Breakdown -->
          <div class="space-y-3 border-t border-white/10 pt-4">
            <div class="flex justify-between text-white/70">
              <span>Subtotal ({{ cartStore.itemCount }} items)</span>
              <span>{{ formatPrice(cartStore.subtotal) }} GC</span>
            </div>
            <div class="flex justify-between text-white/70">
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

          <!-- Checkout Button -->
          <RouterLink to="/checkout" class="btn-neon w-full block text-center">
            Proceed to Checkout
          </RouterLink>

          <RouterLink to="/products" class="block text-center text-neon-cyan hover:text-neon-purple transition-colors">
            Continue Shopping
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import { useCartStore } from '@/stores/cart';

const cartStore = useCartStore();
const promoCodeInput = ref('');
const promoError = ref<string | null>(null);

function applyPromo() {
  promoError.value = null;
  const success = cartStore.applyPromoCode(promoCodeInput.value);
  if (!success) {
    promoError.value = 'Invalid promo code';
  } else {
    promoCodeInput.value = '';
  }
}

function removePromo() {
  cartStore.removePromoCode();
  promoCodeInput.value = '';
  promoError.value = null;
}

function formatPrice(price: number): string {
  return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
</script>
