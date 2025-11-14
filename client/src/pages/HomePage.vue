<template>
  <div class="space-y-16">
    <!-- Hero Section -->
    <section class="text-center py-12">
      <div class="max-w-4xl mx-auto space-y-8">
        <div class="inline-block px-6 py-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/10 mb-4">
          <p class="text-sm text-neon-cyan font-medium tracking-wide">Accepting Galactic Credits Since 2847</p>
        </div>
        <h1 class="text-7xl font-orbitron font-black mb-6 text-gradient leading-tight">
          Welcome to Galactic Marketplace
        </h1>
        <p class="text-2xl text-white/70 mb-4 max-w-3xl mx-auto font-light leading-relaxed">
          Premium spaceship parts, interstellar travel packages, and exotic goods from across the universe.
        </p>
        <p class="text-lg text-white/50 mb-12 max-w-2xl mx-auto italic">
          Because mediocrity is only acceptable on Earth.
        </p>
        <RouterLink
          to="/products"
          class="btn-premium text-lg px-12 py-5 inline-block uppercase tracking-wider font-semibold"
        >
          Explore Collection
        </RouterLink>
        <p class="text-xs text-white/30 mt-6">Free shipping on orders over 1 million GC*</p>
        <p class="text-xs text-white/20 mt-1">*Excludes black holes, alternate dimensions, and the Andromeda galaxy</p>
      </div>
    </section>

    <!-- Featured Products -->
    <section>
      <div class="flex items-center justify-between mb-10">
        <h2 class="text-3xl font-orbitron font-bold">Featured Products</h2>
        <RouterLink
          to="/products"
          class="group flex items-center gap-2 text-neon-cyan hover:text-white transition-colors font-medium"
        >
          <span>View All</span>
          <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </RouterLink>
      </div>

      <div v-if="productsStore.loading" class="text-center py-20">
        <div class="spinner mx-auto"></div>
        <p class="mt-4 text-white/60">Consulting with quantum computers...</p>
        <p class="mt-2 text-white/40 text-sm">This is taking longer than expected. The AI is probably judging our product descriptions.</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ProductCard
          v-for="product in productsStore.featuredProducts"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>

    <!-- Categories -->
    <section>
      <h2 class="text-3xl font-orbitron font-bold mb-8">Shop by Category</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <RouterLink
          v-for="category in productsStore.categories"
          :key="category.id"
          :to="{path: '/products', query: {category: category.id}}"
          class="glass-card text-center hover:scale-102 hover:border-neon-cyan/40 transition-all cursor-pointer group py-10"
        >
          <div class="mb-5 flex items-center justify-center">
            <div class="w-28 h-28 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-plasma-purple/20 flex items-center justify-center border border-neon-cyan/30 group-hover:border-neon-cyan group-hover:shadow-glow transition-all">
              <span class="text-base font-orbitron font-bold text-neon-cyan tracking-widest">{{ category.icon }}</span>
            </div>
          </div>
          <h3 class="font-orbitron font-bold text-xl group-hover:text-neon-cyan transition-colors">{{ category.name }}</h3>
          <p class="text-white/40 text-sm mt-2 font-light">Explore Collection</p>
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { useProductsStore } from '@/stores/products';
import ProductCard from '@/components/product/ProductCard.vue';

const productsStore = useProductsStore();

onMounted(async () => {
  await productsStore.fetchProducts();
});
</script>
