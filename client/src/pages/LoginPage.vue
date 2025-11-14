<template>
  <div class="max-w-md mx-auto">
    <div class="glass-card">
      <h1 class="text-3xl font-orbitron font-bold text-center mb-8">Login to Your Account</h1>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <div>
          <label class="block text-sm font-bold mb-2">Email</label>
          <input v-model="email" type="email" required class="input-field" placeholder="astronaut@space.com" />
        </div>

        <div>
          <label class="block text-sm font-bold mb-2">Password</label>
          <input v-model="password" type="password" required class="input-field" placeholder="••••••••" />
        </div>

        <div v-if="userStore.error" class="badge-danger">
          {{ userStore.error }}
        </div>

        <button type="submit" :disabled="userStore.loading" class="btn-neon w-full">
          {{ userStore.loading ? 'Logging in...' : 'Login' }}
        </button>
      </form>

      <div class="mt-6 text-center text-white/60">
        Don't have an account?
        <RouterLink to="/register" class="text-neon-cyan hover:text-neon-purple">Register here</RouterLink>
      </div>

      <div class="mt-6 p-4 bg-white/5 rounded-lg text-sm text-white/70">
        <p class="font-bold mb-2">Test Accounts:</p>
        <p>Customer: astronaut@space.com / password123</p>
        <p>Admin: admin@galactic.com / admin123</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, RouterLink } from 'vue-router';
import { useUserStore } from '@/stores/user';

const router = useRouter();
const userStore = useUserStore();

const email = ref('');
const password = ref('');

async function handleLogin() {
  const success = await userStore.login(email.value, password.value);
  if (success) {
    router.push('/');
  }
}
</script>
