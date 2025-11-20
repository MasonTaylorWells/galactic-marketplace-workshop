export interface User {
  id: number;
  email: string;
  name: string;
  planet: string;
  role: 'customer' | 'admin';
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'spaceship-parts' | 'travel-packages' | 'exotic-goods' | 'spacecraft';
  manufacturer: string;
  image_url: string;
  stock_quantity: number;
  rating: number;
  review_count: number;
  specs?: Record<string, string | number>;
  featured: boolean;
  created_at: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Review {
  id: number;
  product_id: number;
  user_id: number;
  rating: number;
  title: string;
  comment: string;
  created_at: string;
  user?: {
    name: string;
    planet: string;
  };
}

export interface Order {
  id: number;
  user_id: number;
  total: number;
  shipping_cost: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shipping_planet: string;
  shipping_address: string;
  payment_method: string;
  tracking_number?: string;
  created_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: number;
  product?: Product;
  name?: string;
  image_url?: string;
  manufacturer?: string;
}

export interface CreateOrderPayload {
  items: Array<{
    product_id: number;
    quantity: number;
    price: number;
  }>;
  shipping_planet: string;
  shipping_address: string;
  payment_method: string;
  total: number;
  shipping_cost: number;
}

export interface ProductFilters {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'featured';
}

export interface InventoryUpdate {
  type: 'INVENTORY_UPDATE' | 'INVENTORY_SNAPSHOT';
  data: {
    productId?: number;
    stockQuantity?: number;
    [key: string]: any;
  };
}

export interface ProductSuggestion {
  id: number;
  name: string;
  category: string;
  price: number;
  image_url: string;
}
