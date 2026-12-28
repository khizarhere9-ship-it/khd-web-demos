import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  CartCustomization,
  CartItem,
  CheckoutForm,
  FulfillmentType,
  MenuItem,
  OrderRecord,
} from '../types';
import {
  buildCartKey,
  calculateDeliveryFee,
  calculateUnitPrice,
  generateOrderId,
} from '../utils/format';
import { buildWhatsAppOrderUrl } from '../utils/whatsapp';

interface FlyingAnimation {
  id: string;
  image: string;
  startX: number;
  startY: number;
}

interface CartState {
  items: CartItem[];
  isDrawerOpen: boolean;
  fulfillment: FulfillmentType;
  lastOrder: OrderRecord | null;
  toastMessage: string | null;
  toastType: 'success' | 'info' | 'error';
  flyingItems: FlyingAnimation[];

  // Actions
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  setFulfillment: (type: FulfillmentType) => void;
  addItem: (
    product: MenuItem,
    customization: CartCustomization,
    quantity?: number,
    originRect?: { x: number; y: number }
  ) => void;
  removeItem: (cartKey: string) => void;
  updateQuantity: (cartKey: string, quantity: number) => void;
  updateCustomization: (
    oldCartKey: string,
    product: MenuItem,
    newCustomization: CartCustomization,
    quantity?: number
  ) => void;
  clearCart: () => void;
  placeDemoOrder: (form: CheckoutForm) => OrderRecord;
  clearLastOrder: () => void;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  dismissToast: () => void;
  removeFlyingItem: (id: string) => void;

  // Derived helpers
  getItemCount: () => number;
  getSubtotal: () => number;
  getDeliveryFee: () => number;
  getTotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isDrawerOpen: false,
      fulfillment: 'delivery',
      lastOrder: null,
      toastMessage: null,
      toastType: 'success',
      flyingItems: [],

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      toggleDrawer: () => set((s) => ({ isDrawerOpen: !s.isDrawerOpen })),
      setFulfillment: (type) => set({ fulfillment: type }),

      addItem: (product, customization, quantity = 1, originRect) => {
        const unitPrice = calculateUnitPrice(
          product.price,
          customization.sizePriceDelta,
          customization.addons
        );
        const cartKey = buildCartKey(product.id, customization);

        set((state) => {
          const existingIndex = state.items.findIndex((i) => i.cartKey === cartKey);
          const nextItems = [...state.items];
          if (existingIndex >= 0) {
            nextItems[existingIndex] = {
              ...nextItems[existingIndex],
              quantity: nextItems[existingIndex].quantity + quantity,
            };
          } else {
            nextItems.push({
              cartKey,
              productId: product.id,
              name: product.name,
              category: product.category,
              image: product.image,
              basePrice: product.price,
              unitPrice,
              quantity,
              customization,
            });
          }

          const nextFlying = originRect
            ? [
                ...state.flyingItems,
                {
                  id: `${Date.now()}-${Math.random()}`,
                  image: product.image,
                  startX: originRect.x,
                  startY: originRect.y,
                },
              ]
            : state.flyingItems;

          return {
            items: nextItems,
            flyingItems: nextFlying,
            toastMessage: `Added ${quantity}x ${product.name} (${customization.sizeLabel}) to cart`,
            toastType: 'success',
          };
        });
      },

      removeItem: (cartKey) => {
        const item = get().items.find((i) => i.cartKey === cartKey);
        set((state) => ({
          items: state.items.filter((i) => i.cartKey !== cartKey),
          toastMessage: item ? `Removed ${item.name} from cart` : 'Item removed',
          toastType: 'info',
        }));
      },

      updateQuantity: (cartKey, quantity) => {
        if (quantity <= 0) {
          get().removeItem(cartKey);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.cartKey === cartKey ? { ...item, quantity } : item
          ),
        }));
      },

      updateCustomization: (oldCartKey, product, newCustomization, quantity) => {
        set((state) => {
          const oldItem = state.items.find((i) => i.cartKey === oldCartKey);
          const qty = quantity ?? oldItem?.quantity ?? 1;
          const unitPrice = calculateUnitPrice(
            product.price,
            newCustomization.sizePriceDelta,
            newCustomization.addons
          );
          const newKey = buildCartKey(product.id, newCustomization);
          const withoutOld = state.items.filter((i) => i.cartKey !== oldCartKey);
          const existingNewIdx = withoutOld.findIndex((i) => i.cartKey === newKey);

          if (existingNewIdx >= 0) {
            withoutOld[existingNewIdx] = {
              ...withoutOld[existingNewIdx],
              quantity: withoutOld[existingNewIdx].quantity + qty,
            };
          } else {
            withoutOld.push({
              cartKey: newKey,
              productId: product.id,
              name: product.name,
              category: product.category,
              image: product.image,
              basePrice: product.price,
              unitPrice,
              quantity: qty,
              customization: newCustomization,
            });
          }

          return {
            items: withoutOld,
            toastMessage: `Updated ${product.name} customization`,
            toastType: 'success',
          };
        });
      },

      clearCart: () =>
        set({ items: [], toastMessage: 'Cart cleared', toastType: 'info' }),

      placeDemoOrder: (form) => {
        const state = get();
        const subtotal = state.getSubtotal();
        const deliveryFee = calculateDeliveryFee(subtotal, form.fulfillment);
        const total = subtotal + deliveryFee;
        const whatsappUrl =
          form.paymentMethod === 'online_whatsapp'
            ? buildWhatsAppOrderUrl(state.items, subtotal, deliveryFee, total, form)
            : undefined;
        const order: OrderRecord = {
          orderId: generateOrderId(),
          createdAt: new Date().toLocaleString('en-PK'),
          items: [...state.items],
          subtotal,
          deliveryFee,
          total,
          customer: form,
          whatsappUrl,
        };
        set({
          items: [],
          lastOrder: order,
          fulfillment: form.fulfillment,
          toastMessage:
            form.paymentMethod === 'online_whatsapp'
              ? `Order summary ready for WhatsApp (${order.orderId})`
              : `Demo order ${order.orderId} confirmed`,
          toastType: 'success',
        });
        return order;
      },

      clearLastOrder: () => set({ lastOrder: null }),

      showToast: (message, type = 'success') =>
        set({ toastMessage: message, toastType: type }),

      dismissToast: () => set({ toastMessage: null }),

      removeFlyingItem: (id) =>
        set((state) => ({
          flyingItems: state.flyingItems.filter((f) => f.id !== id),
        })),

      getItemCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),

      getSubtotal: () =>
        get().items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),

      getDeliveryFee: () => {
        const state = get();
        return calculateDeliveryFee(state.getSubtotal(), state.fulfillment);
      },

      getTotal: () => {
        const state = get();
        return state.getSubtotal() + state.getDeliveryFee();
      },
    }),
    {
      name: 'kh-restaurant-cart-v1',
      partialize: (state) => ({
        items: state.items,
        fulfillment: state.fulfillment,
      }),
    }
  )
);
