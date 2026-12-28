import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface StoreCartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  variantLabel: string;
  quantity: number;
}

export interface StoreCartState {
  items: StoreCartItem[];
  addItem: (item: Omit<StoreCartItem, 'key' | 'quantity'>, qty?: number) => void;
  updateQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
  count: () => number;
  subtotal: () => number;
}

/**
 * Factory creating independent, safely persisted shopping carts per industry.
 * Keys: cart:clothing, cart:jewellery, cart:perfume (never touches kh-restaurant-cart-v1).
 */
export function createStoreCart(storageKey: string) {
  return create<StoreCartState>()(
    persist(
      (set, get) => ({
        items: [],
        addItem: (item, qty = 1) => {
          const safeQty = Math.max(1, Math.min(10, qty));
          const key = `${item.productId}::${item.variantLabel}`;
          set((state) => {
            const idx = state.items.findIndex((i) => i.key === key);
            if (idx >= 0) {
              const next = [...state.items];
              next[idx] = {
                ...next[idx],
                quantity: Math.min(10, next[idx].quantity + safeQty),
              };
              return { items: next };
            }
            return { items: [...state.items, { ...item, key, quantity: safeQty }] };
          });
        },
        updateQty: (key, qty) => {
          if (qty <= 0) {
            set((state) => ({ items: state.items.filter((i) => i.key !== key) }));
            return;
          }
          const clamped = Math.max(1, Math.min(10, qty));
          set((state) => ({
            items: state.items.map((i) =>
              i.key === key ? { ...i, quantity: clamped } : i
            ),
          }));
        },
        removeItem: (key) =>
          set((state) => ({ items: state.items.filter((i) => i.key !== key) })),
        clear: () => set({ items: [] }),
        count: () => get().items.reduce((s, i) => s + i.quantity, 0),
        subtotal: () => get().items.reduce((s, i) => s + i.price * i.quantity, 0),
      }),
      {
        name: storageKey,
      }
    )
  );
}

export function formatPKR(amount: number): string {
  return `PKR ${Math.round(amount).toLocaleString('en-PK')}`;
}
