<script setup lang="ts">
import { useComparisonStore } from '../../stores/comparison';

const emit = defineEmits<{
  openComparison: [];
}>();

const comparisonStore = useComparisonStore();

function openComparison() {
  emit('openComparison');
}
</script>

<template>
  <Transition name="slide-up">
    <button
      v-if="comparisonStore.selectedCount > 0"
      @click="openComparison"
      class="fixed bottom-8 right-8 z-40 btn-premium px-6 py-4 rounded-full shadow-glow-lg flex items-center gap-3 animate-pulse-glow"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
      <span class="font-orbitron font-semibold">
        Compare ({{ comparisonStore.selectedCount }})
      </span>
      <span
        class="bg-white/20 px-2 py-1 rounded-full text-xs"
      >
        {{ comparisonStore.selectedCount }}/{{ comparisonStore.maxSelections }}
      </span>
    </button>
  </Transition>
</template>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from {
  transform: translateY(100px);
  opacity: 0;
}

.slide-up-leave-to {
  transform: translateY(100px);
  opacity: 0;
}

@keyframes pulse-glow {
  0%, 100% {
    box-shadow: 0 0 20px rgba(6, 182, 212, 0.5);
  }
  50% {
    box-shadow: 0 0 30px rgba(6, 182, 212, 0.8);
  }
}

.animate-pulse-glow {
  animation: pulse-glow 2s ease-in-out infinite;
}
</style>
