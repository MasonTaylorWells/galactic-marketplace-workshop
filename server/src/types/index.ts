export interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  planet: string;
  role: 'customer' | 'admin';
  created_at: string;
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
  specs?: ProductSpecs;
  featured: boolean;
  created_at: string;
}

export interface ProductSpecs {
  [key: string]: string | number;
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
}

export interface AuthRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends AuthRequest {
  name: string;
  planet?: string;
}

export interface JWTPayload {
  userId: number;
  email: string;
  role: string;
}
