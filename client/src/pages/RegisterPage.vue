<template>
  <div class="max-w-md mx-auto">
    <div class="glass-card">
      <h1 class="text-3xl font-orbitron font-bold text-center mb-8">Create Account</h1>
      <form @submit.prevent="handleRegister" class="space-y-6">
        <div>
          <label class="block text-sm font-bold mb-2">Name</label>
          <input v-model="name" type="text" required class="input-field" />
        </div>
        <div>
          <label class="block text-sm font-bold mb-2">Email</label>
          <input v-model="email" type="email" required class="input-field" />
        </div>
        <div>
          <label class="block text-sm font-bold mb-2">Password</label>
          <input v-model="password" type="password" required class="input-field" />
        </div>
        <div>
          <label class="block text-sm font-bold mb-2">Home Planet</label>
          <select v-model="planet" class="input-field">
            <option value="Earth">Earth</option>
            <option value="Mars">Mars</option>
            <option value="Europa">Europa</option>
            <option value="Titan">Titan</option>
            <option value="Ceres">Ceres</option>
          </select>
        </div>
        <div v-if="userStore.error" class="badge-danger">{{ userStore.error }}</div>
        <button type="submit" :disabled="userStore.loading" class="btn-neon w-full">
          {{ userStore.loading ? 'Creating Account...' : 'Register' }}
        </button>
      </form>
      <div class="mt-6 text-center text-white/60">
        Already have an account? <RouterLink to="/login" class="text-neon-cyan">Login here</RouterLink>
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
const name = ref('');
const email = ref('');
const password = ref('');
const planet = ref('Earth');

async function handleRegister() {
  const success = await userStore.register(name.value, email.value, password.value, planet.value);
  if (success) router.push('/');
}
</script>
