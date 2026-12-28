import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Clock, Flame, Minus, Plus, Star, X } from 'lucide-react';
import { CartCustomization, CartItem, MenuItem } from '../types';
import { Product3DStage } from '../three/Product3DStage';
import { useCartStore } from '../cart/useCartStore';
import { calculateUnitPrice, formatPrice } from '../utils/format';

interface ProductModalProps {
  product: MenuItem | null;
  editingCartItem?: CartItem | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  editingCartItem,
  onClose,
}) => {
  const addItem = useCartStore((s) => s.addItem);
  const updateCustomization = useCartStore((s) => s.updateCustomization);

  const [sizeId, setSizeId] = useState('');
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [instructions, setInstructions] = useState('');
  const [confirmStep, setConfirmStep] = useState(false);

  useEffect(() => {
    if (!product) return;
    if (editingCartItem && editingCartItem.productId === product.id) {
      setSizeId(editingCartItem.customization.sizeId);
      setSelectedAddonIds(editingCartItem.customization.addonIds);
      setQuantity(editingCartItem.quantity);
      setInstructions(editingCartItem.customization.specialInstructions);
    } else {
      setSizeId(product.sizes[0]?.id ?? 'default');
      setSelectedAddonIds([]);
      setQuantity(1);
      setInstructions('');
    }
    setConfirmStep(false);
  }, [product, editingCartItem]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const currentSize =
    product.sizes.find((s) => s.id === sizeId) ?? product.sizes[0];
  const currentAddons = product.addons.filter((a) =>
    selectedAddonIds.includes(a.id)
  );
  const unitPrice = calculateUnitPrice(
    product.price,
    currentSize?.priceDelta ?? 0,
    currentAddons
  );
  const lineTotal = unitPrice * quantity;

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setConfirmStep(false);
  };

  const handleConfirmAction = (e: React.MouseEvent<HTMLButtonElement>) => {
    const customization: CartCustomization = {
      sizeId: currentSize.id,
      sizeLabel: currentSize.label,
      sizePriceDelta: currentSize.priceDelta,
      addonIds: selectedAddonIds,
      addons: currentAddons,
      specialInstructions: instructions.trim(),
    };

    const rect = e.currentTarget.getBoundingClientRect();

    if (editingCartItem) {
      updateCustomization(editingCartItem.cartKey, product, customization, quantity);
    } else {
      addItem(product, customization, quantity, {
        x: rect.left + rect.width / 2,
        y: rect.top,
      });
    }
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} details and customization`}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-lg border border-kh-borderStrong bg-kh-charcoal text-kh-cream shadow-2xl md:grid-cols-12"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-sm border border-kh-border bg-kh-black/90 text-kh-muted transition-colors motion-reduce:transition-none hover:text-kh-cream"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Left: Interactive 3D Stage */}
          <div className="p-4 sm:p-6 md:col-span-5">
            <Product3DStage
              image={product.image}
              name={product.name}
              badgeText={product.tags[0]}
              sizeLabel={currentSize?.label}
              addonCount={currentAddons.length}
            />
          </div>

          {/* Right: Customization & Pricing */}
          <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-7">
            <div>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-kh-yellow">
                <span>{product.category}</span>
                <span className="h-1 w-1 rounded-full bg-kh-borderStrong" />
                <span className="inline-flex items-center gap-1 text-kh-cream tabular-nums">
                  <Star className="h-3.5 w-3.5 fill-kh-yellow text-kh-yellow" aria-hidden="true" />
                  {product.rating.toFixed(1)} ({product.reviewCount})
                </span>
              </div>

              <h2 className="mt-2 pr-8 font-display text-3xl font-bold uppercase leading-tight text-kh-cream">
                {product.name}
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-kh-muted">
                {product.description}
              </p>

              {/* Meta Specs */}
              <div className="mt-4 flex flex-wrap gap-4 border-y border-kh-border py-3 text-xs text-kh-cream/90">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-kh-yellow" aria-hidden="true" />
                  {product.prepMinutes} min prep
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Flame className="h-3.5 w-3.5 text-kh-red" aria-hidden="true" />
                  Spice level: {product.spiceLevel}/3
                </span>
                <span className="tabular-nums text-kh-muted">
                  Approx. {product.calories} kcal
                </span>
              </div>

              {/* Ingredients */}
              <div className="mt-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-kh-muted">
                  Key Ingredients
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {product.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="rounded-sm border border-kh-border bg-kh-black px-2 py-1 text-xs text-kh-cream/85"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sizes — Premium Selection Cards */}
              <div className="mt-4 sm:mt-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-kh-cream">
                    Choose Size
                  </h3>
                  <span className="rounded-sm bg-kh-yellow/15 px-2 py-0.5 text-xs font-semibold text-kh-yellow">
                    Required
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {product.sizes.map((size) => {
                    const active = size.id === sizeId;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setSizeId(size.id);
                          setConfirmStep(false);
                        }}
                        className={`kh-glow-yellow flex items-center justify-between rounded-md border px-3 py-2.5 text-left sm:flex-col sm:items-start sm:gap-1 ${
                          active
                            ? 'border-kh-yellow bg-kh-yellow/12 text-kh-cream shadow-[0_0_16px_rgba(255,201,40,0.18)]'
                            : 'border-kh-border bg-kh-black text-kh-muted hover:border-kh-borderStrong hover:text-kh-cream'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-xs font-bold">{size.label}</span>
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              active
                                ? 'border-kh-yellow bg-kh-yellow text-kh-black'
                                : 'border-kh-borderStrong'
                            }`}
                          >
                            {active && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
                        </div>
                        <span className="text-xs font-semibold tabular-nums text-kh-yellow">
                          {size.priceDelta === 0
                            ? 'Included'
                            : `+${formatPrice(size.priceDelta)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Add-ons — Premium Interactive Option Cards */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-kh-cream">
                    Customize Add-ons
                  </h3>
                  <span className="text-xs text-kh-muted tabular-nums">
                    {selectedAddonIds.length} selected
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {product.addons.map((addon) => {
                    const active = selectedAddonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex items-center justify-between rounded-md border px-3 py-2.5 text-xs transition-colors motion-reduce:transition-none active:scale-[0.99] ${
                          active
                            ? 'border-kh-red bg-kh-red/15 text-kh-cream shadow-[0_0_14px_rgba(215,25,45,0.22)]'
                            : 'border-kh-border bg-kh-black text-kh-muted hover:border-kh-borderStrong hover:text-kh-cream'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                              active
                                ? 'border-kh-red bg-kh-red text-white'
                                : 'border-kh-borderStrong bg-kh-charcoal'
                            }`}
                          >
                            {active && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
                          <span className="font-medium">{addon.label}</span>
                        </span>
                        <span className="shrink-0 font-semibold tabular-nums text-kh-yellow">
                          +{formatPrice(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Special Instructions */}
              <div className="mt-5">
                <label
                  htmlFor="product-instructions"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-kh-muted"
                >
                  Kitchen Instructions (Optional)
                </label>
                <input
                  id="product-instructions"
                  type="text"
                  value={instructions}
                  onChange={(e) => {
                    setInstructions(e.target.value);
                    setConfirmStep(false);
                  }}
                  placeholder="E.g. no pickles, extra crispy, sauce on the side"
                  className="mt-2 w-full rounded-sm border border-kh-border bg-kh-black px-3 py-2 text-sm text-kh-cream placeholder:text-kh-muted focus:border-kh-yellow focus:outline-none"
                />
              </div>
            </div>

            {/* Footer Actions with Explicit Confirmation Step */}
            <div className="mt-6 border-t border-kh-border pt-4">
              {confirmStep ? (
                <div className="rounded-md border border-kh-yellow/50 bg-kh-black p-3.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-kh-yellow">
                    Confirm Cart Update
                  </p>
                  <p className="mt-1 text-xs text-kh-cream">
                    {editingCartItem ? 'Update' : 'Add'} {quantity}x {product.name} ({currentSize.label})
                    {currentAddons.length > 0
                      ? ` with ${currentAddons.map((a) => a.label).join(', ')}`
                      : ''}
                    {' '}for <span className="font-bold tabular-nums">{formatPrice(lineTotal)}</span>?
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={handleConfirmAction}
                      className="flex-1 rounded-sm bg-kh-red px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-kh-cream transition-colors motion-reduce:transition-none hover:bg-kh-redHover"
                    >
                      {editingCartItem ? 'Confirm Update' : 'Confirm Add to Cart'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmStep(false)}
                      className="rounded-sm border border-kh-border px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-kh-muted hover:text-kh-cream"
                    >
                      Back
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {/* Qty Stepper */}
                  <div className="flex items-center rounded-sm border border-kh-border bg-kh-black">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="flex h-10 w-10 items-center justify-center text-kh-cream transition-colors motion-reduce:transition-none hover:bg-kh-elevated"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-bold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="flex h-10 w-10 items-center justify-center text-kh-cream transition-colors motion-reduce:transition-none hover:bg-kh-elevated"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setConfirmStep(true)}
                    className="flex-1 rounded-sm bg-kh-red px-5 py-3 text-xs font-bold uppercase tracking-widest text-kh-cream transition-colors motion-reduce:transition-none hover:bg-kh-redHover"
                  >
                    {editingCartItem ? 'Review Update' : 'Add to Order'} ·{' '}
                    <span className="tabular-nums">{formatPrice(lineTotal)}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
