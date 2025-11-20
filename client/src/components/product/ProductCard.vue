<template>
  <div class="glass-card hover:scale-102 hover:border-neon-cyan/30 transition-all duration-300 h-full flex flex-col">
    <!-- Product Image -->
    <div class="relative overflow-hidden rounded-lg mb-4 bg-black/20">
      <RouterLink :to="`/products/${product.id}`" class="block cursor-pointer">
        <img
          :src="product.image_url"
          :alt="product.name"
          class="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
        />
      </RouterLink>
      <div v-if="product.featured" class="absolute top-3 right-3 px-4 py-1.5 rounded-full bg-gradient-to-r from-neon-cyan to-plasma-purple text-white text-xs font-bold shadow-xl border border-white/20 backdrop-blur-sm uppercase tracking-wider">
        Featured
      </div>
      <!-- Low Stock Badges -->
      <div v-if="product.stock_quantity === 0" class="absolute top-3 left-3 px-4 py-1.5 rounded-full bg-red-600 text-white text-xs font-bold shadow-xl border border-red-400/50 backdrop-blur-sm uppercase tracking-wider animate-pulse">
        OUT OF STOCK
      </div>
      <div v-else-if="product.stock_quantity < 10" class="absolute top-3 left-3 px-4 py-1.5 rounded-full bg-amber-500 text-black text-xs font-bold shadow-xl border border-amber-300/50 backdrop-blur-sm uppercase tracking-wider pulse-glow">
        LOW STOCK!
      </div>

      <!-- Comparison Checkbox (Spacecraft only) -->
      <label
        v-if="product.category === 'spacecraft'"
        class="absolute bottom-3 right-3 flex items-center gap-2 glass px-3 py-2 rounded-lg cursor-pointer hover:bg-white/10 transition-all"
        :class="{ 'border-neon-cyan border-2': comparisonStore.isSelected(product.id) }"
        @click.stop
      >
        <input
          type="checkbox"
          :checked="comparisonStore.isSelected(product.id)"
          @change="toggleComparison"
          :disabled="!comparisonStore.canAddMore && !comparisonStore.isSelected(product.id)"
          class="w-4 h-4 rounded accent-neon-cyan cursor-pointer"
        />
        <span class="text-xs text-white font-semibold">Compare</span>
      </label>
    </div>

    <!-- Product Info -->
    <div class="space-y-3 flex-1 flex flex-col">
      <div>
        <h3 class="font-orbitron font-bold text-lg text-white mb-1 leading-tight">{{ product.name }}</h3>
        <p class="text-sm text-neon-cyan/70 font-medium">{{ product.manufacturer }}</p>
      </div>

      <p class="text-white/60 text-sm line-clamp-2 flex-1">{{ product.description }}</p>

      <!-- Rating -->
      <div class="flex items-center space-x-2">
        <div class="flex">
          <span v-for="i in 5" :key="i" class="text-yellow-400 text-lg">
            {{ i <= Math.floor(product.rating) ? '★' : '☆' }}
          </span>
        </div>
        <span class="text-sm text-white/50">({{ product.review_count }} reviews)</span>
      </div>

      <!-- Price & Actions -->
      <div class="pt-4 border-t border-white/10 space-y-3">
        <div class="flex items-baseline justify-between">
          <div>
            <p class="text-3xl font-orbitron font-bold text-neon-cyan">
              {{ formatPrice(product.price) }}
            </p>
            <p class="text-xs text-white/40 mt-1">{{ product.stock_quantity }} units available</p>
          </div>
          <span class="text-sm text-white/40 font-semibold">GC</span>
        </div>

        <div class="flex gap-2">
          <RouterLink
            :to="`/products/${product.id}`"
            class="flex-1 glass px-4 py-2.5 rounded-lg hover:bg-white/10 hover:border-neon-cyan/40 transition-all text-sm font-semibold text-center"
          >
            Details
          </RouterLink>
          <button
            @click="addToCart"
            :disabled="product.stock_quantity === 0"
            class="flex-1 btn-primary text-sm py-2.5"
            :class="{ 'opacity-50 cursor-not-allowed': product.stock_quantity === 0 }"
          >
            {{ product.stock_quantity === 0 ? 'Sold Out' : 'Add to Cart' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { useCartStore } from '@/stores/cart';
import { useComparisonStore } from '@/stores/comparison';
import type { Product } from '@/types';

const props = defineProps<{
  product: Product
}>();

const cartStore = useCartStore();
const comparisonStore = useComparisonStore();

function formatPrice(price: number): string {
  return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function addToCart() {
  if (props.product.stock_quantity > 0) {
    cartStore.addToCart(props.product, 1);
  }
}

function toggleComparison() {
  comparisonStore.toggleComparison(props.product.id);
}
</script>
