// Types pour Cascara E-commerce

export type ProductCategory = 'cafe' | 'boisson-chaude' | 'boisson-fraiche' | 'smoothie' | 'patisserie' | 'merch';
export type BadgeType = 'nouveau' | 'saisonnier' | 'partenaire' | 'sans-gluten' | 'vegan';

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: ProductCategory;
  description: string;
  image: string;
  partner?: string;
  badges?: BadgeType[];
  variants?: { name: string; price?: number }[];
  available: boolean;
  ingredients?: string[];
  note?: string;
}

export interface Partner {
  id: string;
  name: string;
  role: string;
  description: string;
  logo?: string;
  link?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  partner?: string;
  image?: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: 'lieu' | 'produits' | 'communaute' | 'evenements';
}

export interface CartItem {
  product: Product;
  quantity: number;
  variant?: string;
  notes?: string;
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
  remainingSlots: number;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: CustomerInfo;
  pickupSlot: TimeSlot;
  total: number;
  status: 'pending' | 'confirmed' | 'ready' | 'completed';
  createdAt: string;
}
