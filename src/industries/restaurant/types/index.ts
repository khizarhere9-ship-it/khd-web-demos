export type MenuCategory =
  | 'Burgers'
  | 'Pizza'
  | 'Fried Chicken'
  | 'Sandwiches / Wraps'
  | 'Fries / Sides'
  | 'Pasta'
  | 'Desserts'
  | 'Beverages'
  | 'Combos / Deals';

export interface SizeOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface AddonOption {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  shortDescription: string;
  description: string;
  price: number;
  image: string;
  featured?: boolean;
  signature?: boolean;
  available: boolean;
  prepMinutes: number;
  spiceLevel: 0 | 1 | 2 | 3;
  calories: number;
  ingredients: string[];
  tags: string[];
  sizes: SizeOption[];
  addons: AddonOption[];
  rating: number;
  reviewCount: number;
}

export interface CartCustomization {
  sizeId: string;
  sizeLabel: string;
  sizePriceDelta: number;
  addonIds: string[];
  addons: AddonOption[];
  specialInstructions: string;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  category: MenuCategory;
  image: string;
  basePrice: number;
  unitPrice: number;
  quantity: number;
  customization: CartCustomization;
}

export type FulfillmentType = 'delivery' | 'pickup';
export type PaymentMethod = 'cod' | 'online_whatsapp';

export interface CheckoutForm {
  customerName: string;
  phone: string;
  address: string;
  instructions: string;
  fulfillment: FulfillmentType;
  paymentMethod: PaymentMethod;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  customer: CheckoutForm;
  whatsappUrl?: string;
}

export type AssistantLanguage = 'en' | 'ur' | 'roman-ur';

export interface PendingCartAction {
  id: string;
  type: 'add' | 'remove' | 'update_qty' | 'update_customization';
  summary: string;
  productId?: string;
  cartKey?: string;
  quantity?: number;
  customization?: CartCustomization;
  resolved?: 'confirmed' | 'cancelled';
}

export interface AssistantMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  language: AssistantLanguage;
  timestamp: string;
  pendingAction?: PendingCartAction;
  suggestedProductIds?: string[];
}

export interface OfferItem {
  id: string;
  title: string;
  code: string;
  badge: string;
  description: string;
  validUntil: string;
  discountNote: string;
  image: string;
  relatedCategory: MenuCategory;
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
  dishOrdered: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Kitchen' | 'Signature Plates' | 'Atmosphere';
  caption: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
}
