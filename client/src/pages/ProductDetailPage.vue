<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center items-center min-h-[400px]">
      <div class="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-neon-cyan"></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="glass-card text-center py-12">
      <p class="text-red-400 text-lg">{{ error }}</p>
      <RouterLink to="/products" class="btn-primary mt-4 inline-block">Back to Products</RouterLink>
    </div>

    <!-- Product Details -->
    <div v-else-if="product" class="space-y-8">
      <!-- Back Button -->
      <RouterLink to="/products" class="inline-flex items-center text-neon-cyan hover:text-neon-purple transition-colors">
        <span class="mr-2">←</span> Back to Products
      </RouterLink>

      <!-- Product Info -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Image -->
        <div class="glass-card">
          <img :src="product.image_url" :alt="product.name" class="w-full h-96 object-cover rounded-lg" />
          <div v-if="product.featured" class="mt-4 inline-block badge bg-neon-purple text-white">
            ⭐ Featured Product
          </div>
        </div>

        <!-- Details -->
        <div class="glass-card space-y-6">
          <div>
            <h1 class="font-orbitron font-bold text-3xl text-white mb-2">{{ product.name }}</h1>
            <p class="text-white/60">{{ product.manufacturer }}</p>
          </div>

          <!-- Rating -->
          <div class="flex items-center space-x-3">
            <div class="flex">
              <span v-for="i in 5" :key="i" class="text-yellow-400 text-xl">
                {{ i <= Math.floor(product.rating) ? '★' : '☆' }}
              </span>
            </div>
            <span class="text-white/70">{{ product.rating.toFixed(1) }}</span>
            <span class="text-white/50">({{ product.review_count }} reviews)</span>
          </div>

          <!-- Price -->
          <div class="border-y border-white/10 py-4">
            <p class="text-4xl font-orbitron font-bold text-neon-cyan">
              {{ formatPrice(product.price) }} <span class="text-xl">GC</span>
            </p>
          </div>

          <!-- Stock Status -->
          <div>
            <!-- Prominent Low Stock Warning Banner -->
            <div v-if="product.stock_quantity === 0" class="mb-4 px-6 py-3 rounded-lg bg-red-600/20 border-2 border-red-500 backdrop-blur-sm animate-pulse">
              <p class="text-red-400 font-bold text-center uppercase tracking-wider">
                ⚠️ OUT OF STOCK
              </p>
            </div>
            <div v-else-if="product.stock_quantity < 10" class="mb-4 px-6 py-3 rounded-lg bg-amber-500/20 border-2 border-amber-400 backdrop-blur-sm pulse-glow">
              <p class="text-amber-400 font-bold text-center uppercase tracking-wider">
                ⚡ LOW STOCK! Only {{ product.stock_quantity }} left!
              </p>
            </div>

            <p class="text-white/70">
              <span class="font-semibold">Stock:</span>
              <span :class="product.stock_quantity > 0 ? 'text-green-400' : 'text-red-400'" class="ml-2">
                {{ product.stock_quantity > 0 ? `${product.stock_quantity} units available` : 'Out of Stock' }}
              </span>
            </p>
            <p class="text-white/70 mt-2">
              <span class="font-semibold">Category:</span>
              <span class="ml-2 capitalize">{{ product.category.replace('-', ' ') }}</span>
            </p>
          </div>

          <!-- Description -->
          <div>
            <h3 class="font-orbitron text-lg text-white mb-2">Description</h3>
            <p class="text-white/70">{{ product.description }}</p>
          </div>

          <!-- Specifications -->
          <div v-if="product.specs && Object.keys(product.specs).length > 0">
            <h3 class="font-orbitron text-lg text-white mb-3">Specifications</h3>
            <div class="grid grid-cols-2 gap-2">
              <div v-for="(value, key) in product.specs" :key="key" class="glass px-3 py-2 rounded">
                <p class="text-white/50 text-sm">{{ key }}</p>
                <p class="text-white">{{ value }}</p>
              </div>
            </div>
          </div>

          <!-- Add to Cart -->
          <div class="flex items-center space-x-4 pt-4">
            <div class="flex items-center space-x-3">
              <button
                @click="decrementQuantity"
                class="glass px-4 py-2 rounded-lg hover:bg-white/10 transition-all"
                :disabled="quantity <= 1"
              >
                -
              </button>
              <span class="text-white font-orbitron text-lg w-12 text-center">{{ quantity }}</span>
              <button
                @click="incrementQuantity"
                class="glass px-4 py-2 rounded-lg hover:bg-white/10 transition-all"
                :disabled="quantity >= product.stock_quantity"
              >
                +
              </button>
            </div>
            <button
              @click="handleAddToCart"
              :disabled="product.stock_quantity === 0"
              class="btn-primary flex-1"
              :class="{ 'opacity-50 cursor-not-allowed': product.stock_quantity === 0 }"
            >
              {{ product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart' }}
            </button>
          </div>
          <p v-if="addedToCart" class="text-green-400 text-sm">Added to cart!</p>
        </div>
      </div>

      <!-- Reviews Section -->
      <div class="glass-card">
        <h2 class="font-orbitron text-2xl text-white mb-6">Customer Reviews</h2>

        <!-- Loading Reviews -->
        <div v-if="reviewsLoading" class="flex justify-center py-8">
          <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon-cyan"></div>
        </div>

        <!-- Reviews List -->
        <div v-else-if="reviews.length > 0" class="space-y-6">
          <div v-for="review in reviews" :key="review.id" class="glass p-4 rounded-lg">
            <div class="flex items-start justify-between mb-3">
              <div>
                <div class="flex items-center space-x-2 mb-1">
                  <span class="font-semibold text-white">{{ review.user?.name || 'Anonymous' }}</span>
                  <span class="text-white/50 text-sm">from {{ review.user?.planet || 'Unknown' }}</span>
                </div>
                <div class="flex">
                  <span v-for="i in 5" :key="i" class="text-yellow-400">
                    {{ i <= review.rating ? '★' : '☆' }}
                  </span>
                </div>
              </div>
              <span class="text-white/50 text-sm">{{ formatDate(review.created_at) }}</span>
            </div>
            <h4 class="font-semibold text-white mb-2">{{ review.title }}</h4>
            <p class="text-white/70">{{ review.comment }}</p>
          </div>
        </div>

        <!-- No Reviews -->
        <div v-else class="text-center py-8 text-white/60">
          <p>No reviews yet. Be the first to review this product!</p>
        </div>

        <!-- Add Review Form (only if logged in) -->
        <div v-if="userStore.isAuthenticated" class="mt-8 pt-8 border-t border-white/10">
          <h3 class="font-orbitron text-xl text-white mb-4">Write a Review</h3>
          <form @submit.prevent="submitReview" class="space-y-4">
            <div>
              <label class="block text-white/70 mb-2">Rating</label>
              <div class="flex space-x-2">
                <button
                  v-for="i in 5"
                  :key="i"
                  type="button"
                  @click="newReview.rating = i"
                  class="text-3xl transition-colors"
                  :class="i <= newReview.rating ? 'text-yellow-400' : 'text-white/20'"
                >
                  ★
                </button>
              </div>
            </div>
            <div>
              <label class="block text-white/70 mb-2">Title</label>
              <input
                v-model="newReview.title"
                type="text"
                required
                class="input-field"
                placeholder="Summary of your experience"
              />
            </div>
            <div>
              <label class="block text-white/70 mb-2">Review</label>
              <textarea
                v-model="newReview.comment"
                required
                rows="4"
                class="input-field resize-none"
                placeholder="Share your thoughts about this product..."
              ></textarea>
            </div>
            <button type="submit" class="btn-primary" :disabled="submittingReview">
              {{ submittingReview ? 'Submitting...' : 'Submit Review' }}
            </button>
            <p v-if="reviewError" class="text-red-400 text-sm">{{ reviewError }}</p>
            <p v-if="reviewSuccess" class="text-green-400 text-sm">Review submitted successfully!</p>
          </form>
        </div>
        <div v-else class="mt-8 pt-8 border-t border-white/10 text-center">
          <p class="text-white/60 mb-4">Please log in to write a review</p>
          <RouterLink to="/login" class="btn-primary inline-block">Log In</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { useProductsStore } from '@/stores/products';
import { useCartStore } from '@/stores/cart';
import { useUserStore } from '@/stores/user';
import { reviewsAPI } from '@/api/reviews';
import type { Product, Review } from '@/types';

const route = useRoute();
const productsStore = useProductsStore();
const cartStore = useCartStore();
const userStore = useUserStore();

const product = ref<Product | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);

const quantity = ref(1);
const addedToCart = ref(false);

const reviews = ref<Review[]>([]);
const reviewsLoading = ref(false);
const newReview = ref({
  rating: 5,
  title: '',
  comment: ''
});
const submittingReview = ref(false);
const reviewError = ref<string | null>(null);
const reviewSuccess = ref(false);

onMounted(async () => {
  const productId = Number(route.params.id);
  if (!productId || isNaN(productId)) {
    error.value = 'Invalid product ID';
    loading.value = false;
    return;
  }

  const fetchedProduct = await productsStore.fetchProductById(productId);
  if (fetchedProduct) {
    product.value = fetchedProduct;
    await fetchReviews(productId);
  } else {
    error.value = 'Product not found';
  }
  loading.value = false;
});

async function fetchReviews(productId: number) {
  reviewsLoading.value = true;
  try {
    const response = await reviewsAPI.getProductReviews(productId);
    reviews.value = response.reviews;
  } catch (err) {
    console.error('Failed to fetch reviews:', err);
  } finally {
    reviewsLoading.value = false;
  }
}

function incrementQuantity() {
  if (product.value && quantity.value < product.value.stock_quantity) {
    quantity.value++;
  }
}

function decrementQuantity() {
  if (quantity.value > 1) {
    quantity.value--;
  }
}

function handleAddToCart() {
  if (product.value && product.value.stock_quantity > 0) {
    cartStore.addToCart(product.value, quantity.value);
    addedToCart.value = true;
    setTimeout(() => {
      addedToCart.value = false;
    }, 2000);
  }
}

async function submitReview() {
  if (!product.value) return;

  submittingReview.value = true;
  reviewError.value = null;
  reviewSuccess.value = false;

  try {
    await reviewsAPI.createReview(
      product.value.id,
      newReview.value.rating,
      newReview.value.title,
      newReview.value.comment
    );
    reviewSuccess.value = true;
    newReview.value = { rating: 5, title: '', comment: '' };
    await fetchReviews(product.value.id);
    setTimeout(() => {
      reviewSuccess.value = false;
    }, 3000);
  } catch (err: any) {
    reviewError.value = err.response?.data?.error || 'Failed to submit review';
  } finally {
    submittingReview.value = false;
  }
}

function formatPrice(price: number): string {
  return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
</script>
