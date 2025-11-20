<template>
  <header class="glass border-b border-white/10 sticky top-0 z-50">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center space-x-3 group">
          <div class="w-12 h-12 rounded-lg overflow-hidden shadow-glow group-hover:shadow-glow-lg transition-all ring-2 ring-neon-cyan/30 group-hover:ring-neon-cyan/60">
            <img
              src="https://images.unsplash.com/photo-1669287731413-bfd7ce1fcc9e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Galactic Marketplace Logo"
              class="w-full h-full object-cover"
            />
          </div>
          <div>
            <h1 class="text-2xl font-orbitron font-bold text-gradient">Galactic Marketplace</h1>
            <p class="text-xs text-white/50 font-light tracking-wide">Premium Space Commerce</p>
          </div>
        </RouterLink>

        <!-- Navigation -->
        <nav class="hidden md:flex items-center space-x-6">
          <RouterLink to="/" class="text-white/80 hover:text-white transition-colors">Home</RouterLink>
          <RouterLink to="/products" class="text-white/80 hover:text-white transition-colors">Products</RouterLink>
          <RouterLink v-if="userStore.isAdmin" to="/admin" class="text-white/80 hover:text-white transition-colors">Admin</RouterLink>
        </nav>

        <!-- Search -->
        <div class="hidden md:block relative flex-1 max-w-md mx-8" ref="searchContainer">
          <div class="relative">
            <input
              v-model="searchQuery"
              @input="onSearchInput"
              @focus="showSuggestions = true"
              type="text"
              placeholder="Search products..."
              class="w-full glass px-4 py-2.5 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-neon-cyan/40 transition-all"
            />
            <svg class="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <!-- Autocomplete Dropdown -->
          <div
            v-if="showSuggestions && (suggestions.length > 0 || (searchQuery.length > 0 && !isLoading))"
            class="absolute top-full mt-2 w-full glass-card rounded-lg overflow-hidden shadow-2xl border border-neon-cyan/20 max-h-96 overflow-y-auto"
          >
            <!-- Loading State -->
            <div v-if="isLoading" class="px-4 py-6 text-center text-white/60">
              <div class="inline-block w-5 h-5 border-2 border-neon-cyan/30 border-t-neon-cyan rounded-full animate-spin"></div>
              <p class="mt-2 text-sm">Searching...</p>
            </div>

            <!-- Suggestions -->
            <div v-else-if="suggestions.length > 0">
              <button
                v-for="suggestion in suggestions"
                :key="suggestion.id"
                @click="navigateToProduct(suggestion.id)"
                class="w-full flex items-center space-x-3 px-4 py-3 hover:bg-white/10 transition-colors text-left border-b border-white/5 last:border-b-0"
              >
                <img
                  :src="suggestion.image_url"
                  :alt="suggestion.name"
                  class="w-12 h-12 object-cover rounded-lg ring-1 ring-white/20"
                />
                <div class="flex-1 min-w-0">
                  <h4 class="text-white font-medium truncate">{{ suggestion.name }}</h4>
                  <p class="text-white/60 text-sm capitalize">{{ suggestion.category.replace('-', ' ') }}</p>
                </div>
                <div class="text-neon-cyan font-semibold text-sm">
                  ${{ suggestion.price.toLocaleString() }}
                </div>
              </button>
            </div>

            <!-- No Results -->
            <div v-else class="px-4 py-6 text-center text-white/60">
              <svg class="w-12 h-12 mx-auto mb-2 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p class="text-sm">No products found</p>
              <p class="text-xs text-white/40 mt-1">Try a different search term</p>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex items-center space-x-4">
          <!-- Cart -->
          <RouterLink to="/cart" class="relative group">
            <div class="glass px-4 py-2.5 rounded-lg hover:bg-white/10 hover:border-neon-cyan/40 transition-all flex items-center space-x-2">
              <svg class="w-5 h-5 text-white/80 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span v-if="cartStore.itemCount > 0" class="absolute -top-1 -right-1 bg-gradient-to-r from-neon-pink to-neon-purple text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg">
                {{ cartStore.itemCount }}
              </span>
            </div>
          </RouterLink>

          <!-- User Menu -->
          <div v-if="userStore.isAuthenticated" class="flex items-center space-x-3">
            <RouterLink to="/account" class="glass px-5 py-2.5 rounded-lg hover:bg-white/10 hover:border-neon-cyan/40 transition-all font-medium">
              {{ userStore.user?.name }}
            </RouterLink>
            <button @click="userStore.logout()" class="glass px-5 py-2.5 rounded-lg hover:bg-white/10 hover:border-white/30 transition-all font-medium">
              Logout
            </button>
          </div>
          <RouterLink v-else to="/login" class="btn-premium px-6 py-2.5 uppercase tracking-wider text-sm font-semibold">
            Sign In
          </RouterLink>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
import { useCartStore } from '@/stores/cart';
import { productsAPI } from '@/api/products';
import type { ProductSuggestion } from '@/types';

const router = useRouter();
const userStore = useUserStore();
const cartStore = useCartStore();

// Search state
const searchQuery = ref('');
const suggestions = ref<ProductSuggestion[]>([]);
const showSuggestions = ref(false);
const isLoading = ref(false);
const searchContainer = ref<HTMLElement | null>(null);
let debounceTimeout: number | null = null;

// Debounced search input handler
const onSearchInput = () => {
  // Clear previous timeout
  if (debounceTimeout) {
    clearTimeout(debounceTimeout);
  }

  // If query is empty, clear suggestions
  if (searchQuery.value.trim().length === 0) {
    suggestions.value = [];
    isLoading.value = false;
    return;
  }

  // Set loading state
  isLoading.value = true;

  // Debounce: wait 300ms after user stops typing
  debounceTimeout = window.setTimeout(async () => {
    try {
      const response = await productsAPI.searchProducts(searchQuery.value.trim());
      suggestions.value = response.suggestions;
    } catch (error) {
      console.error('Search error:', error);
      suggestions.value = [];
    } finally {
      isLoading.value = false;
    }
  }, 300);
};

// Navigate to product detail page
const navigateToProduct = (productId: number) => {
  showSuggestions.value = false;
  searchQuery.value = '';
  suggestions.value = [];
  router.push({ name: 'product-detail', params: { id: productId } });
};

// Click outside handler to close dropdown
const handleClickOutside = (event: MouseEvent) => {
  if (searchContainer.value && !searchContainer.value.contains(event.target as Node)) {
    showSuggestions.value = false;
  }
};

// Setup click outside listener
onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
  if (debounceTimeout) {
    clearTimeout(debounceTimeout);
  }
});
</script>
