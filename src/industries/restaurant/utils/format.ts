import { RESTAURANT_CONFIG } from '../config/restaurant';
import { AddonOption, CartCustomization } from '../types';

export function formatPrice(amount: number): string {
  return `${RESTAURANT_CONFIG.currencySymbol} ${Math.round(amount).toLocaleString('en-PK')}`;
}

export function buildCartKey(productId: string, customization: CartCustomization): string {
  const sortedAddons = [...customization.addonIds].sort().join(',');
  const note = customization.specialInstructions.trim().toLowerCase();
  return `${productId}__${customization.sizeId}__${sortedAddons}__${note}`;
}

export function calculateUnitPrice(
  basePrice: number,
  sizePriceDelta: number,
  addons: AddonOption[]
): number {
  const addonsSum = addons.reduce((acc, a) => acc + a.price, 0);
  return basePrice + sizePriceDelta + addonsSum;
}

export function calculateDeliveryFee(subtotal: number, fulfillment: 'delivery' | 'pickup'): number {
  if (fulfillment === 'pickup' || subtotal <= 0) return 0;
  return subtotal >= RESTAURANT_CONFIG.delivery.freeThreshold ? 0 : RESTAURANT_CONFIG.delivery.fee;
}

export function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function generateOrderId(): string {
  const suffix = Math.floor(100000 + Math.random() * 900000);
  return `KH-${suffix}`;
}
