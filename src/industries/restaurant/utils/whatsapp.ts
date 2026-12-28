import { RESTAURANT_CONFIG } from '../config/restaurant';
import { CartItem, CheckoutForm } from '../types';
import { formatPrice } from './format';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function buildWhatsAppInquiryUrl(customGreeting?: string): string {
  return buildWhatsAppUrl(customGreeting ?? RESTAURANT_CONFIG.whatsappGreeting);
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  subtotal: number,
  deliveryFee: number,
  total: number,
  customer: CheckoutForm
): string {
  const itemLines = items.map((item) => {
    const addonsText =
      item.customization.addons.length > 0
        ? `\nAdd-ons: ${item.customization.addons.map((a) => a.label).join(', ')}`
        : '';
    const notesText = item.customization.specialInstructions
      ? `\nNote: ${item.customization.specialInstructions}`
      : '';
    return [
      `${item.name} (${item.customization.sizeLabel})${addonsText}${notesText}`,
      `Quantity: ${item.quantity}`,
      `Price: ${formatPrice(item.unitPrice * item.quantity)}`,
    ].join('\n');
  });

  const orderTypeLabel = customer.fulfillment === 'delivery' ? 'Delivery' : 'Pickup';

  const parts = [
    `Hello ${RESTAURANT_CONFIG.brandName}!`,
    `I would like to place an order.`,
    ``,
    `Order Details:`,
    itemLines.join('\n\n'),
    ``,
    `Subtotal: ${formatPrice(subtotal)}`,
    `Delivery: ${deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}`,
    `Total: ${formatPrice(total)}`,
    ``,
    `Order Type: ${orderTypeLabel}`,
  ];

  if (customer.customerName.trim()) {
    parts.push(`Customer Name: ${customer.customerName.trim()}`);
  }
  if (customer.phone.trim()) {
    parts.push(`Phone: ${customer.phone.trim()}`);
  }
  if (customer.fulfillment === 'delivery' && customer.address.trim()) {
    parts.push(`Address: ${customer.address.trim()}`);
  }
  if (customer.instructions.trim()) {
    parts.push(`Instructions: ${customer.instructions.trim()}`);
  }

  parts.push('', 'Please guide me regarding the payment.', 'Thank you!');
  return parts.join('\n');
}

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  subtotal: number,
  deliveryFee: number,
  total: number,
  customer: CheckoutForm
): string {
  return buildWhatsAppUrl(
    buildWhatsAppOrderMessage(items, subtotal, deliveryFee, total, customer)
  );
}
