<template>
  <div>
    <h1 class="text-4xl font-orbitron font-bold mb-8">All Products</h1>

    <!-- Filters -->
    <div class="glass-card mb-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <!-- Category Filter -->
        <div>
          <label class="block text-sm font-bold mb-2">Category</label>
          <select v-model="filters.category" @change="applyFilters" class="input-field">
            <option value="all">All Categories</option>
            <option v-for="cat in productsStore.categories" :key="cat.id" :value="cat.id">
              {{ cat.name }}
            </option>
          </select>
        </div>

        <!-- Search -->
        <div>
          <label class="block text-sm font-bold mb-2">Search</label>
          <input
            v-model="filters.search"
            @input="applyFilters"
            type="text"
            placeholder="Search products..."
            class="input-field"
          />
        </div>

        <!-- Sort -->
        <div>
          <label class="block text-sm font-bold mb-2">Sort By</label>
          <select v-model="filters.sort" @change="applyFilters" class="input-field">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Rating</option>
            <option value="newest">Newest</option>
          </select>
        </div>

        <!-- Clear -->
        <div class="flex items-end">
          <button @click="clearFilters" class="btn-secondary w-full">Clear Filters</button>
        </div>
      </div>
    </div>

    <!-- Products Grid -->
    <div v-if="productsStore.loading" class="text-center py-20">
      <div class="spinner mx-auto"></div>
      <p class="mt-4 text-white/60">Loading products...</p>
    </div>

    <div v-else-if="productsStore.products.length === 0" class="text-center py-20">
      <p class="text-2xl text-white/60">No products found</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ProductCard
        v-for="product in productsStore.products"
        :key="product.id"
        :product="product"
      />
    </div>

    <!-- Comparison Features -->
    <CompareButton @open-comparison="showComparisonModal = true" />
    <ComparisonModal :show="showComparisonModal" @close="showComparisonModal = false" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useProductsStore } from '@/stores/products';
import ProductCard from '@/components/product/ProductCard.vue';
import CompareButton from '@/components/comparison/CompareButton.vue';
import ComparisonModal from '@/components/comparison/ComparisonModal.vue';
import type { ProductFilters } from '@/types';

const route = useRoute();
const productsStore = useProductsStore();

const filters = ref<ProductFilters>({
  category: (route.query.category as string) || 'all',
  search: '',
  sort: 'featured'
});

const showComparisonModal = ref(false);

function applyFilters() {
  const filterParams: ProductFilters = {
    sort: filters.value.sort
  };

  if (filters.value.category && filters.value.category !== 'all') {
    filterParams.category = filters.value.category;
  }

  if (filters.value.search) {
    filterParams.search = filters.value.search;
  }

  productsStore.fetchProducts(filterParams);
}

function clearFilters() {
  filters.value = {
    category: 'all',
    search: '',
    sort: 'featured'
  };
  applyFilters();
}

// Watch for route query changes (e.g., from footer links)
watch(() => route.query.category, (newCategory) => {
  if (newCategory) {
    filters.value.category = newCategory as string;
    applyFilters();
  }
}, { immediate: false });

onMounted(() => {
  applyFilters();
});
</script>
