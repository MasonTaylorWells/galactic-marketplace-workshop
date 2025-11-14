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
import { RouterLink } from 'vue-router';
import { useUserStore } from '@/stores/user';
import { useCartStore } from '@/stores/cart';

const userStore = useUserStore();
const cartStore = useCartStore();
</script>
