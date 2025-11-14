import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { CartItem, Product } from '@/types';

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([]);
  const promoCode = ref<string | null>(null);
  const discount = ref<number>(0);

  // Load cart from localStorage on initialization
  const savedCart = localStorage.getItem('cart');
  if (savedCart) {
    items.value = JSON.parse(savedCart);
  }

  const itemCount = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0);
  });

  const subtotal = computed(() => {
    return items.value.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  });

  const shippingCost = computed(() => {
    // Simple shipping calculation based on total
    if (subtotal.value === 0) return 0;
    if (subtotal.value > 50000) return 0; // Free shipping over 50000 GC
    return 500; // Base shipping cost
  });

  const total = computed(() => {
    return subtotal.value + shippingCost.value - discount.value;
  });

  const cartWeight = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0) * 10; // Simplified weight calculation
  });

  function addToCart(product: Product, quantity: number = 1) {
    const existingItem = items.value.find(item => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      items.value.push({
        product,
        quantity
      });
    }

    saveCart();
  }

  function removeFromCart(productId: number) {
    items.value = items.value.filter(item => item.product.id !== productId);
    saveCart();
  }

  function updateQuantity(productId: number, quantity: number) {
    const item = items.value.find(item => item.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        removeFromCart(productId);
      } else {
        item.quantity = quantity;
        saveCart();
      }
    }
  }

  function clearCart() {
    items.value = [];
    promoCode.value = null;
    discount.value = 0;
    saveCart();
  }

  function applyPromoCode(code: string): boolean {
    const upperCode = code.toUpperCase();

    // Simple promo code logic
    if (upperCode === 'MARS10') {
      discount.value = subtotal.value * 0.1;
      promoCode.value = code;
      return true;
    } else if (upperCode === 'FREESHIP') {
      discount.value = shippingCost.value;
      promoCode.value = code;
      return true;
    } else if (upperCode === 'SPACE20') {
      discount.value = subtotal.value * 0.2;
      promoCode.value = code;
      return true;
    }

    return false;
  }

  function removePromoCode() {
    promoCode.value = null;
    discount.value = 0;
  }

  function saveCart() {
    localStorage.setItem('cart', JSON.stringify(items.value));
  }

  return {
    items,
    promoCode,
    discount,
    itemCount,
    subtotal,
    shippingCost,
    total,
    cartWeight,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    applyPromoCode,
    removePromoCode
  };
});
