import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { useProductsStore } from './products';
import type { Product } from '../types';

export const useComparisonStore = defineStore('comparison', () => {
  const selectedIds = ref<number[]>([]);
  const maxSelections = 3;

  // Load from localStorage on initialization
  const savedComparison = localStorage.getItem('spacecraft-comparison');
  if (savedComparison) {
    try {
      selectedIds.value = JSON.parse(savedComparison);
    } catch (e) {
      console.error('Failed to load comparison from localStorage', e);
    }
  }

  // Computed properties
  const selectedCount = computed(() => selectedIds.value.length);

  const canAddMore = computed(() => selectedIds.value.length < maxSelections);

  const selectedProducts = computed(() => {
    const productsStore = useProductsStore();
    return selectedIds.value
      .map(id => productsStore.products.find(p => p.id === id))
      .filter((p): p is Product => p !== undefined);
  });

  // Actions
  function isSelected(productId: number): boolean {
    return selectedIds.value.includes(productId);
  }

  function addToComparison(productId: number) {
    if (selectedIds.value.length >= maxSelections) {
      return;
    }
    if (!selectedIds.value.includes(productId)) {
      selectedIds.value.push(productId);
      saveComparison();
    }
  }

  function removeFromComparison(productId: number) {
    const index = selectedIds.value.indexOf(productId);
    if (index > -1) {
      selectedIds.value.splice(index, 1);
      saveComparison();
    }
  }

  function toggleComparison(productId: number) {
    if (isSelected(productId)) {
      removeFromComparison(productId);
    } else {
      addToComparison(productId);
    }
  }

  function clearComparison() {
    selectedIds.value = [];
    saveComparison();
  }

  function saveComparison() {
    localStorage.setItem('spacecraft-comparison', JSON.stringify(selectedIds.value));
  }

  return {
    selectedIds,
    selectedCount,
    canAddMore,
    selectedProducts,
    isSelected,
    addToComparison,
    removeFromComparison,
    toggleComparison,
    clearComparison,
    maxSelections,
  };
});
