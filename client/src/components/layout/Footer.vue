<template>
  <footer class="glass border-t border-white/10 mt-20">
    <div class="container mx-auto px-4 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 class="text-xl font-orbitron font-bold mb-4 text-gradient">Galactic Marketplace</h3>
          <p class="text-white/60 text-sm">
            Your trusted source for spaceship parts, interstellar travel, and exotic goods from across the galaxy.
          </p>
        </div>

        <div>
          <h4 class="font-orbitron font-bold mb-4">Shop Categories</h4>
          <ul class="space-y-2 text-sm">
            <li><RouterLink :to="{path: '/products', query: {category: 'spaceship-parts'}}" class="text-white/60 hover:text-neon-cyan transition-colors">Spaceship Parts</RouterLink></li>
            <li><RouterLink :to="{path: '/products', query: {category: 'travel-packages'}}" class="text-white/60 hover:text-neon-cyan transition-colors">Travel Packages</RouterLink></li>
            <li><RouterLink :to="{path: '/products', query: {category: 'exotic-goods'}}" class="text-white/60 hover:text-neon-cyan transition-colors">Exotic Goods</RouterLink></li>
            <li><RouterLink :to="{path: '/products', query: {category: 'spacecraft'}}" class="text-white/60 hover:text-neon-cyan transition-colors">Spacecraft</RouterLink></li>
          </ul>
        </div>

        <div>
          <h4 class="font-orbitron font-bold mb-4">Customer Service</h4>
          <ul class="space-y-2 text-sm">
            <li><RouterLink to="/account" class="text-white/60 hover:text-neon-cyan transition-colors">My Account</RouterLink></li>
            <li><RouterLink to="/cart" class="text-white/60 hover:text-neon-cyan transition-colors">Shopping Cart</RouterLink></li>
            <li><RouterLink to="/products" class="text-white/60 hover:text-neon-cyan transition-colors">Browse Products</RouterLink></li>
            <li><RouterLink to="/" class="text-white/60 hover:text-neon-cyan transition-colors">Home</RouterLink></li>
          </ul>
        </div>

        <div>
          <h4 class="font-orbitron font-bold mb-4">Contact</h4>
          <ul class="space-y-3 text-sm text-white/60">
            <li class="flex items-center gap-3">
              <svg class="w-4 h-4 text-neon-cyan flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+1-800-GALAXY</span>
            </li>
            <li class="flex items-center gap-3">
              <svg class="w-4 h-4 text-neon-cyan flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>support@galactic.market</span>
            </li>
            <li class="flex items-center gap-3">
              <svg class="w-4 h-4 text-neon-cyan flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Mars Colony, Utopia Planitia</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-white/10 mt-8 pt-8 text-center text-white/40 text-sm space-y-2">
        <p>&copy; 2847 Galactic Marketplace. All rights reserved across the universe.</p>
        <p class="text-xs text-white/30">Patent pending in 847 star systems. Void where prohibited by laws of physics.</p>
        <p class="text-xs text-white/20">No starships were harmed in the making of this marketplace. Probably.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>
