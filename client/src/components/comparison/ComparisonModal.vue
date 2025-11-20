<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue';
import { useComparisonStore } from '../../stores/comparison';
import { useCartStore } from '../../stores/cart';
import type { Product } from '../../types';

const props = defineProps<{
  show: boolean;
}>();

const emit = defineEmits<{
  close: [];
}>();

const comparisonStore = useComparisonStore();
const cartStore = useCartStore();

const spacecraft = computed(() => comparisonStore.selectedProducts);

// Spec keys in order
const specKeys = [
  'Crew Capacity',
  'Passenger Capacity',
  'Max Speed',
  'Range',
  'Fuel Type',
  'Cargo Capacity',
  'Shield Rating',
  'Weapons Systems',
];

function closeModal() {
  emit('close');
}

function handleEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    closeModal();
  }
}

function removeFromComparison(productId: number) {
  comparisonStore.removeFromComparison(productId);
  if (comparisonStore.selectedCount === 0) {
    closeModal();
  }
}

function addToCart(product: Product) {
  cartStore.addToCart(product, 1);
}

// Helper function to parse numeric values for highlighting
function parseNumericValue(value: string | number | undefined): number | null {
  if (value === undefined) return null;
  const str = String(value).toLowerCase();

  // Remove common units and parse
  const cleaned = str.replace(/[^\d.]/g, '');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? null : parsed;
}

// Get the best value index for a spec row
function getBestValueIndex(specKey: string): number | null {
  const values = spacecraft.value.map(s => s.specs?.[specKey]);

  // Don't highlight categorical specs
  if (specKey === 'Fuel Type' || specKey === 'Weapons Systems') {
    return null;
  }

  const numericValues = values.map(v => parseNumericValue(v));

  // If all null, no highlighting
  if (numericValues.every(v => v === null)) return null;

  // Find max value index
  let maxVal = -Infinity;
  let maxIndex = -1;

  numericValues.forEach((val, idx) => {
    if (val !== null && val > maxVal) {
      maxVal = val;
      maxIndex = idx;
    }
  });

  return maxIndex >= 0 ? maxIndex : null;
}

onMounted(() => {
  document.addEventListener('keydown', handleEscape);
});

onUnmounted(() => {
  document.removeEventListener('keydown', handleEscape);
});
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="show && spacecraft.length > 0"
        @click.self="closeModal"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      >
        <div class="glass-card max-w-6xl w-full max-h-[90vh] overflow-auto">
          <!-- Header -->
          <div class="flex justify-between items-center mb-6">
            <h2 class="font-orbitron text-2xl text-white">Compare Spacecraft</h2>
            <button
              @click="closeModal"
              class="text-white/60 hover:text-white transition-colors text-2xl"
              aria-label="Close modal"
            >
              ×
            </button>
          </div>

          <!-- Comparison Table -->
          <div class="overflow-x-auto">
            <table class="w-full">
              <!-- Product Headers -->
              <thead>
                <tr>
                  <th class="text-left p-4 font-orbitron text-white/60 w-48">Specification</th>
                  <th
                    v-for="product in spacecraft"
                    :key="product.id"
                    class="p-4 text-center"
                  >
                    <div class="space-y-3">
                      <!-- Product Image -->
                      <div class="relative">
                        <img
                          :src="product.image_url"
                          :alt="product.name"
                          class="w-32 h-32 object-cover rounded-lg mx-auto"
                        />
                        <button
                          @click="removeFromComparison(product.id)"
                          class="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 hover:bg-red-600 text-white text-sm flex items-center justify-center transition-colors"
                          title="Remove from comparison"
                        >
                          ×
                        </button>
                      </div>

                      <!-- Product Name -->
                      <h3 class="font-orbitron text-lg text-white">{{ product.name }}</h3>

                      <!-- Manufacturer -->
                      <p class="text-neon-cyan text-sm">{{ product.manufacturer }}</p>

                      <!-- Price -->
                      <p class="text-2xl font-bold text-white">
                        {{ product.price.toLocaleString() }}
                        <span class="text-sm text-white/60">GC</span>
                      </p>

                      <!-- Add to Cart Button -->
                      <button
                        @click="addToCart(product)"
                        class="btn-primary w-full text-sm py-2"
                        :disabled="product.stock_quantity === 0"
                      >
                        {{ product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart' }}
                      </button>
                    </div>
                  </th>
                </tr>
              </thead>

              <!-- Specs Rows -->
              <tbody>
                <tr
                  v-for="specKey in specKeys"
                  :key="specKey"
                  class="border-t border-white/10"
                >
                  <td class="p-4 font-semibold text-white/80">{{ specKey }}</td>
                  <td
                    v-for="(product, index) in spacecraft"
                    :key="product.id"
                    class="p-4 text-center"
                    :class="{
                      'text-green-400 font-semibold': getBestValueIndex(specKey) === index,
                      'text-white': getBestValueIndex(specKey) !== index,
                    }"
                  >
                    {{ product.specs?.[specKey] || 'N/A' }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Footer Actions -->
          <div class="mt-6 flex justify-between items-center">
            <button
              @click="comparisonStore.clearComparison(); closeModal();"
              class="text-red-400 hover:text-red-300 transition-colors"
            >
              Clear All
            </button>
            <button @click="closeModal" class="btn-secondary px-6 py-2">
              Close
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
