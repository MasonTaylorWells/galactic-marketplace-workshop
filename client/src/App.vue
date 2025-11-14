<template>
  <div id="app" class="min-h-screen">
    <Header />
    <main class="container mx-auto px-4 py-8">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { RouterView } from 'vue-router';
import Header from './components/layout/Header.vue';
import Footer from './components/layout/Footer.vue';
import { useUserStore } from './stores/user';
import { useProductsStore } from './stores/products';

const userStore = useUserStore();
const productsStore = useProductsStore();

onMounted(async () => {
  // Fetch user profile if token exists
  if (userStore.token) {
    await userStore.fetchProfile();
  }

  // Fetch categories
  await productsStore.fetchCategories();

  // Connect to WebSocket for real-time inventory updates
  productsStore.connectWebSocket();
});
</script>
