import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

export interface CartLine {
  id: string;
  name: string;
  meta?: string;
  price: number;
  img: string;
  qty: number;
}

export interface CartInput {
  id: string;
  name: string;
  meta?: string;
  price?: number;
  img: string;
}

export interface CartApi {
  lines: CartLine[];
  count: number;
  total: number;
  /** Increments every time an item is added — drives the header cart button pulse. */
  pulse: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: CartInput, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const CartCtx = createContext<CartApi | null>(null);

const sanitize = (raw: unknown): CartLine[] => {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (l): l is CartLine =>
        Boolean(l) &&
        typeof l.id === 'string' &&
        typeof l.name === 'string' &&
        typeof l.img === 'string' &&
        typeof l.price === 'number' &&
        typeof l.qty === 'number' &&
        l.qty > 0
    )
    .map((l) => ({ ...l, qty: Math.min(99, Math.max(1, Math.round(l.qty))) }));
};

const readCart = (storageKey: string): CartLine[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(storageKey);
    return raw ? sanitize(JSON.parse(raw)) : [];
  } catch {
    return [];
  }
};

/**
 * Per-site cart store. Each concept website keeps its own cart (namespaced by slug),
 * persisted in localStorage so a refresh does not lose the selection. Checkout is a
 * demo: it opens WhatsApp with the selected items (see Cart.tsx).
 */
export const CartProvider: React.FC<{ slug: string; children: React.ReactNode }> = ({ slug, children }) => {
  const storageKey = `khd-cart:${slug}`;
  const [lines, setLines] = useState<CartLine[]>(() => readCart(storageKey));
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(0);
  const prevKeyRef = useRef(storageKey);

  useEffect(() => {
    if (prevKeyRef.current !== storageKey) {
      prevKeyRef.current = storageKey;
      setLines(readCart(storageKey));
      return;
    }
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(lines));
    } catch {
      /* storage might be unavailable (private mode) — cart still works in memory */
    }
  }, [lines, storageKey]);

  // Close the cart on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const add = useCallback((item: CartInput, qty = 1) => {
    setPulse((p) => p + 1);
    setLines((prev) => {
      const found = prev.find((l) => l.id === item.id);
      if (found) {
        return prev.map((l) => (l.id === item.id ? { ...l, qty: Math.min(99, l.qty + qty) } : l));
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          meta: item.meta,
          price: item.price ?? 0,
          img: item.img,
          qty: Math.max(1, qty),
        },
      ];
    });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(99, Math.round(qty)) } : l))
    );
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartApi>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const total = lines.reduce((n, l) => n + l.qty * l.price, 0);
    return { lines, count, total, pulse, open, setOpen, add, setQty, remove, clear };
  }, [lines, pulse, open, add, setQty, remove, clear]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
};

export const useCart = (): CartApi => {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
};
