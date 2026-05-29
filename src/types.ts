/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: 'cardio' | 'strength' | 'weights' | 'accessories' | 'premium';
  priceETB: number;
  specs: string[];
  features: string[];
  image: string;
  description: string;
  inStock: boolean;
  warrantyYears: number;
  isBestSeller?: boolean;
  isNew?: boolean;
  brand: 'Joy Elite' | 'Impulse Fitness' | 'Matrix Professional' | 'Kettlebell Kings' | 'Joy Premium';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface QuoteRequest {
  fullName: string;
  phoneNumber: string;
  deliveryArea: string;
  gymSpaceType: 'home' | 'corporate' | 'commercial' | 'hotel';
  installationRequired: boolean;
  notes?: string;
  items: CartItem[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization?: string;
  comment: string;
  rating: number;
  avatar: string;
}

export interface GymBundle {
  id: string;
  name: string;
  tagline: string;
  description: string;
  idealFor: string;
  areaNeededSqM: number;
  priceETB: number;
  items: { productName: string; qty: number }[];
  image: string;
  badge: string;
}
