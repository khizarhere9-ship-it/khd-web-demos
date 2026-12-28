import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Edit3,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  Store,
  X,
} from 'lucide-react';
import { useCartStore } from '../cart/useCartStore';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import { CartItem, CheckoutForm, PaymentMethod } from '../types';
import { formatPrice } from '../utils/format';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface CartDrawerProps {
  onEditItem: (item: CartItem) => void;
}

type DrawerView = 'cart' | 'checkout' | 'confirmation';

export const CartDrawer: React.FC<CartDrawerProps> = ({ onEditItem }) => {
  const isOpen = useCartStore((s) => s.isDrawerOpen);
  const closeDrawer = useCartStore((s) => s.closeDrawer);
  const items = useCartStore((s) => s.items);
  const fulfillment = useCartStore((s) => s.fulfillment);
  const setFulfillment = useCartStore((s) => s.setFulfillment);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const getDeliveryFee = useCartStore((s) => s.getDeliveryFee);
  const getTotal = useCartStore((s) => s.getTotal);
  const placeDemoOrder = useCartStore((s) => s.placeDemoOrder);
  const lastOrder = useCartStore((s) => s.lastOrder);
  const clearLastOrder = useCartStore((s) => s.clearLastOrder);

  const [view, setView] = useState<DrawerView>('cart');
  const [confirmRemoveKey, setConfirmRemoveKey] = useState<string | null>(null);
  const [form, setForm] = useState<CheckoutForm>({
    customerName: '',
    phone: '',
    address: '',
    instructions: '',
    fulfillment,
    paymentMethod: 'cod',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const subtotal = getSubtotal();
  const deliveryFee = getDeliveryFee();
  const total = getTotal();
  const freeThreshold = RESTAURANT_CONFIG.delivery.freeThreshold;
  const remainingForFree = Math.max(0, freeThreshold - subtotal);

  const handleClose = () => {
    closeDrawer();
    setTimeout(() => {
      if (view === 'confirmation') setView('cart');
      setConfirmRemoveKey(null);
    }, 250);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (form.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    if (!/^[0-9+\-\s()]{7,18}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (fulfillment === 'delivery' && form.address.trim().length < 8) {
      nextErrors.address = 'Please provide a complete delivery address.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const order = placeDemoOrder({ ...form, fulfillment });
    if (form.paymentMethod === 'online_whatsapp' && order.whatsappUrl) {
      window.open(order.whatsappUrl, '_blank', 'noopener,noreferrer');
    }
    setView('confirmation');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="k_H Shopping Cart and Checkout"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-kh-border bg-kh-charcoal text-kh-cream shadow-2xl"
          >
            {/* Header */}
            <header className="flex items-center justify-between border-b border-kh-border bg-kh-black px-5 py-4">
              <div className="flex items-center gap-2.5">
                {view === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setView('cart')}
                    aria-label="Back to cart"
                    className="flex h-8 w-8 items-center justify-center rounded-sm border border-kh-border text-kh-muted hover:text-kh-cream"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <ShoppingBag className="h-5 w-5 text-kh-yellow" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold uppercase tracking-wide">
                  {view === 'cart'
                    ? 'Your Order'
                    : view === 'checkout'
                    ? 'Demo Checkout'
                    : 'Order Confirmed'}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close cart drawer"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-kh-border text-kh-muted hover:text-kh-cream"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            {/* VIEW 1: CART */}
            {view === 'cart' && (
              <>
                {/* Fulfillment Toggle */}
                <div className="border-b border-kh-border bg-kh-black/60 px-5 py-3">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`flex items-center justify-center gap-2 rounded-sm border py-2 text-xs font-semibold uppercase tracking-wider transition-colors motion-reduce:transition-none ${
                        fulfillment === 'delivery'
                          ? 'border-kh-yellow bg-kh-yellow/15 text-kh-yellow'
                          : 'border-kh-border bg-kh-charcoal text-kh-muted hover:text-kh-cream'
                      }`}
                    >
                      <Truck className="h-3.5 w-3.5" aria-hidden="true" />
                      Delivery
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`flex items-center justify-center gap-2 rounded-sm border py-2 text-xs font-semibold uppercase tracking-wider transition-colors motion-reduce:transition-none ${
                        fulfillment === 'pickup'
                          ? 'border-kh-yellow bg-kh-yellow/15 text-kh-yellow'
                          : 'border-kh-border bg-kh-charcoal text-kh-muted hover:text-kh-cream'
                      }`}
                    >
                      <Store className="h-3.5 w-3.5" aria-hidden="true" />
                      Pickup
                    </button>
                  </div>

                  {fulfillment === 'delivery' && subtotal > 0 && (
                    <div className="mt-2.5 text-xs text-kh-muted">
                      {remainingForFree === 0 ? (
                        <span className="font-semibold text-kh-yellow">
                          Free delivery unlocked on this order.
                        </span>
                      ) : (
                        <span>
                          Add{' '}
                          <span className="font-semibold text-kh-cream tabular-nums">
                            {formatPrice(remainingForFree)}
                          </span>{' '}
                          more for free delivery.
                        </span>
                      )}
                      <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-kh-elevated">
                        <div
                          className="h-full bg-kh-yellow transition-transform motion-reduce:transition-none duration-300"
                          style={{
                            width: `${Math.min(100, (subtotal / freeThreshold) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Items List */}
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  {items.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-center">
                      <ShoppingBag className="h-12 w-12 text-kh-muted/40" aria-hidden="true" />
                      <h3 className="mt-4 font-display text-xl uppercase text-kh-cream">
                        Your Cart Is Empty
                      </h3>
                      <p className="mt-2 max-w-xs text-xs leading-relaxed text-kh-muted">
                        Explore our smashed Wagyu burgers, wood-fired pies, and crispy tenders to start your order.
                      </p>
                      <a
                        href="#menu"
                        onClick={handleClose}
                        className="mt-6 rounded-sm bg-kh-red px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-kh-cream hover:bg-kh-redHover"
                      >
                        Browse Menu
                      </a>
                    </div>
                  ) : (
                    <ul className="space-y-3">
                      {items.map((item) => (
                        <li
                          key={item.cartKey}
                          className="rounded-md border border-kh-border bg-kh-black p-3"
                        >
                          <div className="flex gap-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-16 w-16 rounded-sm object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="truncate text-sm font-semibold text-kh-cream">
                                  {item.name}
                                </h3>
                                <span className="shrink-0 text-sm font-bold text-kh-yellow tabular-nums">
                                  {formatPrice(item.unitPrice * item.quantity)}
                                </span>
                              </div>
                              <p className="text-xs text-kh-muted">
                                Size: {item.customization.sizeLabel}
                              </p>
                              {item.customization.addons.length > 0 && (
                                <p className="text-xs text-kh-muted">
                                  Add-ons:{' '}
                                  {item.customization.addons.map((a) => a.label).join(', ')}
                                </p>
                              )}
                              {item.customization.specialInstructions && (
                                <p className="mt-0.5 text-xs italic text-kh-cream/70">
                                  Note: {item.customization.specialInstructions}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Controls */}
                          <div className="mt-3 flex items-center justify-between border-t border-kh-border pt-2.5">
                            <div className="flex items-center gap-1 rounded-sm border border-kh-border bg-kh-charcoal">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="flex h-7 w-7 items-center justify-center text-kh-cream hover:bg-kh-elevated"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-7 text-center text-xs font-bold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="flex h-7 w-7 items-center justify-center text-kh-cream hover:bg-kh-elevated"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  handleClose();
                                  onEditItem(item);
                                }}
                                className="inline-flex items-center gap-1 rounded-sm border border-kh-border px-2 py-1 text-xs text-kh-cream hover:border-kh-yellow hover:text-kh-yellow"
                              >
                                <Edit3 className="h-3 w-3" aria-hidden="true" />
                                Edit
                              </button>
                              {confirmRemoveKey === item.cartKey ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    removeItem(item.cartKey);
                                    setConfirmRemoveKey(null);
                                  }}
                                  className="rounded-sm bg-kh-red px-2 py-1 text-xs font-semibold text-white"
                                >
                                  Confirm Remove
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmRemoveKey(item.cartKey)}
                                  aria-label={`Remove ${item.name}`}
                                  className="flex h-7 w-7 items-center justify-center rounded-sm border border-kh-border text-kh-muted hover:border-kh-red hover:text-kh-red"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Totals & Checkout Button */}
                {items.length > 0 && (
                  <footer className="border-t border-kh-border bg-kh-black p-5">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-kh-muted">
                        <span>Subtotal</span>
                        <span className="tabular-nums text-kh-cream">
                          {formatPrice(subtotal)}
                        </span>
                      </div>
                      <div className="flex justify-between text-kh-muted">
                        <span>
                          {fulfillment === 'delivery' ? 'Delivery Charge' : 'Pickup Fee'}
                        </span>
                        <span className="tabular-nums text-kh-cream">
                          {deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-kh-border pt-2 text-base font-bold">
                        <span>Final Total</span>
                        <span className="tabular-nums text-kh-yellow">
                          {formatPrice(total)}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setForm((f) => ({ ...f, fulfillment }));
                        setView('checkout');
                      }}
                      className="mt-4 w-full rounded-sm bg-kh-red py-3 text-xs font-bold uppercase tracking-widest text-kh-cream transition-colors motion-reduce:transition-none hover:bg-kh-redHover"
                    >
                      Proceed to Demo Checkout
                    </button>
                    <p className="mt-2 text-center text-xs text-kh-muted">
                      Frontend demonstration — no real payment or order transmission.
                    </p>
                  </footer>
                )}
              </>
            )}

            {/* VIEW 2: CHECKOUT FORM */}
            {view === 'checkout' && (
              <form
                onSubmit={handleCheckoutSubmit}
                className="flex flex-1 flex-col overflow-y-auto"
              >
                <div className="flex-1 space-y-4 p-5">
                  <div className="rounded-sm border border-kh-yellow/35 bg-kh-yellow/10 p-3 text-xs text-kh-yellow">
                    Frontend Demonstration: Enter sample contact details below. Do not enter real banking or card credentials.
                  </div>

                  <div>
                    <label
                      htmlFor="co-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-kh-muted"
                    >
                      Full Name *
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      value={form.customerName}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, customerName: e.target.value }))
                      }
                      placeholder="Sample Customer Name"
                      className="mt-1.5 w-full rounded-sm border border-kh-border bg-kh-black px-3 py-2.5 text-sm text-kh-cream focus:border-kh-yellow focus:outline-none"
                    />
                    {errors.customerName && (
                      <p className="mt-1 text-xs text-kh-red">{errors.customerName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="co-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-kh-muted"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      placeholder="+92 300 0000000"
                      className="mt-1.5 w-full rounded-sm border border-kh-border bg-kh-black px-3 py-2.5 text-sm text-kh-cream focus:border-kh-yellow focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-kh-red">{errors.phone}</p>
                    )}
                  </div>

                  {fulfillment === 'delivery' && (
                    <div>
                      <label
                        htmlFor="co-address"
                        className="block text-xs font-semibold uppercase tracking-wider text-kh-muted"
                      >
                        Delivery Address *
                      </label>
                      <textarea
                        id="co-address"
                        rows={2}
                        value={form.address}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, address: e.target.value }))
                        }
                        placeholder="House, Street, Area, Landmark"
                        className="mt-1.5 w-full rounded-sm border border-kh-border bg-kh-black px-3 py-2.5 text-sm text-kh-cream focus:border-kh-yellow focus:outline-none"
                      />
                      {errors.address && (
                        <p className="mt-1 text-xs text-kh-red">{errors.address}</p>
                      )}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="co-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-kh-muted"
                    >
                      Order Instructions (Optional)
                    </label>
                    <input
                      id="co-notes"
                      type="text"
                      value={form.instructions}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, instructions: e.target.value }))
                      }
                      placeholder="Gate code, cutlery request, spice preference"
                      className="mt-1.5 w-full rounded-sm border border-kh-border bg-kh-black px-3 py-2.5 text-sm text-kh-cream focus:border-kh-yellow focus:outline-none"
                    />
                  </div>

                  {/* Payment Options: COD Demo vs Online Payment via WhatsApp */}
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-kh-muted">
                      Payment Method
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-2">
                      {(
                        [
                          {
                            id: 'cod' as PaymentMethod,
                            label: 'Cash on Delivery (Demo)',
                            desc: 'Frontend demonstration order review and simulated confirmation.',
                            icon: 'card' as const,
                          },
                          {
                            id: 'online_whatsapp' as PaymentMethod,
                            label: 'Online Payment via WhatsApp',
                            desc: 'Coordinates payment manually on WhatsApp (03252176269). Opens your pre-filled order message — no card details collected here.',
                            icon: 'wa' as const,
                          },
                        ] as const
                      ).map((method) => {
                        const active = form.paymentMethod === method.id;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() =>
                              setForm((f) => ({ ...f, paymentMethod: method.id }))
                            }
                            className={`flex items-start gap-3 rounded-sm border p-3 text-left transition-colors motion-reduce:transition-none ${
                              active
                                ? method.id === 'online_whatsapp'
                                  ? 'border-emerald-500/70 bg-emerald-600/15'
                                  : 'border-kh-yellow bg-kh-yellow/10'
                                : 'border-kh-border bg-kh-black hover:border-kh-borderStrong'
                            }`}
                          >
                            {method.icon === 'wa' ? (
                              <WhatsAppIcon
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  active ? 'text-emerald-400' : 'text-kh-muted'
                                }`}
                              />
                            ) : (
                              <CreditCard
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  active ? 'text-kh-yellow' : 'text-kh-muted'
                                }`}
                                aria-hidden="true"
                              />
                            )}
                            <div>
                              <span className="block text-xs font-semibold text-kh-cream">
                                {method.label}
                              </span>
                              <span className="block text-xs text-kh-muted">
                                {method.desc}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <footer className="border-t border-kh-border bg-kh-black p-5">
                  <div className="flex justify-between text-base font-bold">
                    <span>Order Total</span>
                    <span className="tabular-nums text-kh-yellow">{formatPrice(total)}</span>
                  </div>
                  <button
                    type="submit"
                    className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-sm py-3 text-xs font-bold uppercase tracking-widest transition-colors motion-reduce:transition-none ${
                      form.paymentMethod === 'online_whatsapp'
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-kh-red text-kh-cream hover:bg-kh-redHover'
                    }`}
                  >
                    {form.paymentMethod === 'online_whatsapp' ? (
                      <>
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Continue to WhatsApp Order</span>
                      </>
                    ) : (
                      <span>Place Demo Order (COD)</span>
                    )}
                  </button>
                </footer>
              </form>
            )}

            {/* VIEW 3: ORDER CONFIRMATION */}
            {view === 'confirmation' && lastOrder && (
              <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6">
                <div>
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-kh-yellow/50 bg-kh-yellow/15 text-kh-yellow">
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold uppercase text-kh-cream">
                      Demo Order Confirmed
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-kh-yellow tabular-nums">
                      Reference: {lastOrder.orderId}
                    </p>
                    <p className="mt-2 rounded-sm border border-kh-border bg-kh-black p-3 text-xs text-kh-muted">
                      {lastOrder.customer.paymentMethod === 'online_whatsapp'
                        ? 'Your pre-filled order message has been prepared for WhatsApp (03252176269). Please review it and press Send inside WhatsApp to coordinate payment. This website never sends messages automatically.'
                        : 'This is a simulated frontend demonstration confirmation. No real restaurant received this order and no payment was processed.'}
                    </p>
                    {lastOrder.whatsappUrl && (
                      <a
                        href={lastOrder.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-emerald-600 px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-emerald-700"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Open WhatsApp Order Message</span>
                      </a>
                    )}
                  </div>

                  <div className="mt-6 space-y-2 rounded-md border border-kh-border bg-kh-black p-4 text-xs">
                    <div className="flex justify-between">
                      <span className="text-kh-muted">Customer</span>
                      <span className="font-semibold text-kh-cream">
                        {lastOrder.customer.customerName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-kh-muted">Fulfillment</span>
                      <span className="capitalize text-kh-cream">
                        {lastOrder.customer.fulfillment}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-kh-muted">Payment Mode</span>
                      <span className="text-kh-cream">
                        {lastOrder.customer.paymentMethod === 'cod'
                          ? 'Cash on Delivery (Demo)'
                          : 'Online Payment via WhatsApp'}
                      </span>
                    </div>
                    <div className="border-t border-kh-border pt-2">
                      {lastOrder.items.map((it) => (
                        <div key={it.cartKey} className="flex justify-between py-1">
                          <span className="text-kh-cream/90">
                            {it.quantity}x {it.name} ({it.customization.sizeLabel})
                          </span>
                          <span className="tabular-nums text-kh-yellow">
                            {formatPrice(it.unitPrice * it.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between border-t border-kh-border pt-2 text-sm font-bold">
                      <span>Total</span>
                      <span className="tabular-nums text-kh-yellow">
                        {formatPrice(lastOrder.total)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    clearLastOrder();
                    setView('cart');
                    closeDrawer();
                  }}
                  className="mt-6 w-full rounded-sm bg-kh-yellow py-3 text-xs font-bold uppercase tracking-widest text-kh-black hover:bg-kh-yellowHover"
                >
                  Continue Exploring k_H
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
