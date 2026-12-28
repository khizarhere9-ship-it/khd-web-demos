import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useCartStore } from '../cart/useCartStore';

export const FlyingCartEffects: React.FC = () => {
  const flyingItems = useCartStore((s) => s.flyingItems);
  const removeFlyingItem = useCartStore((s) => s.removeFlyingItem);
  const toastMessage = useCartStore((s) => s.toastMessage);
  const toastType = useCartStore((s) => s.toastType);
  const dismissToast = useCartStore((s) => s.dismissToast);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(dismissToast, 3200);
    return () => clearTimeout(timer);
  }, [toastMessage, dismissToast]);

  const targetEl =
    typeof document !== 'undefined' ? document.getElementById('kh-cart-trigger') : null;
  const targetRect = targetEl?.getBoundingClientRect();
  const destX = targetRect ? targetRect.left + targetRect.width / 2 : window.innerWidth - 60;
  const destY = targetRect ? targetRect.top + targetRect.height / 2 : 30;

  return (
    <>
      {/* Flying 3D thumbnail toward Cart icon */}
      <div className="pointer-events-none fixed inset-0 z-[70]" aria-hidden="true">
        <AnimatePresence>
          {flyingItems.map((fly) => (
            <motion.img
              key={fly.id}
              src={fly.image}
              alt=""
              initial={{
                x: fly.startX - 24,
                y: fly.startY - 24,
                scale: 1,
                rotate: 0,
                opacity: 1,
              }}
              animate={{
                x: destX - 16,
                y: destY - 16,
                scale: 0.25,
                rotate: 180,
                opacity: 0.2,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={() => removeFlyingItem(fly.id)}
              className="h-14 w-14 rounded-full border-2 border-kh-yellow object-cover shadow-2xl"
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Toast Notification */}
      <div
        className="pointer-events-none fixed bottom-6 left-1/2 z-[65] -translate-x-1/2 px-4"
        aria-live="polite"
      >
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-md border border-kh-borderStrong bg-kh-black/95 px-4 py-2.5 text-xs font-medium text-kh-cream shadow-2xl"
            >
              {toastType === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-kh-yellow" aria-hidden="true" />
              ) : (
                <Info className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
              )}
              <span>{toastMessage}</span>
              <button
                type="button"
                onClick={dismissToast}
                aria-label="Dismiss notification"
                className="ml-1 text-kh-muted hover:text-kh-cream"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
