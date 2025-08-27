export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  description: string;
  category: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  features?: string[];
  shipping?: {
    freeShipping: boolean;
    estimatedDays: string;
  };
}

export interface CartItem extends Product {
  quantity: number;
}