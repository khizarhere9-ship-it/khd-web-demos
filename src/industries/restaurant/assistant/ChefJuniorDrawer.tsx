import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Send,
  ShoppingBag,
  X,
} from 'lucide-react';
import { VerifiedBadge } from '../components/VerifiedBadge';
import { localChefJuniorProvider } from './assistantEngine';
import { useCartStore } from '../cart/useCartStore';
import { getMenuItemById } from '../data/menu';
import { AssistantMessage, PendingCartAction } from '../types';
import { formatPrice } from '../utils/format';

interface ChefJuniorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenProduct: (productId: string) => void;
}

const QUICK_PROMPTS = [
  'Recommend signature dishes',
  'Mera cart dikhao',
  'Any offers available?',
  'Add Obsidian Wagyu Smash',
  'Delivery charges?',
];

export const ChefJuniorDrawer: React.FC<ChefJuniorDrawerProps> = ({
  isOpen,
  onClose,
  onOpenProduct,
}) => {
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      language: 'en',
      timestamp: 'Now',
      text: 'Welcome to k_H. I am Chef Junior, your restaurant concierge. Ask in English, Urdu, or Roman Urdu for menu details, ingredients, pricing, offers, contact info (03252176269 / khizarhere9@email.com), or confirmed cart actions.',
      suggestedProductIds: ['kh-obsidian-smash', 'kh-inferno-pie', 'kh-grand-feast'],
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const items = useCartStore((s) => s.items);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const getDeliveryFee = useCartStore((s) => s.getDeliveryFee);
  const getTotal = useCartStore((s) => s.getTotal);
  const addItem = useCartStore((s) => s.addItem);
  const removeItem = useCartStore((s) => s.removeItem);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isThinking) return;

    const userMsg: AssistantMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      language: 'en',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsThinking(true);

    const response = await localChefJuniorProvider.respond({
      userText: trimmed,
      cartItems: items,
      subtotal: getSubtotal(),
      deliveryFee: getDeliveryFee(),
      total: getTotal(),
    });

    const botMsg: AssistantMessage = {
      id: `bot-${Date.now() + 1}`,
      sender: 'assistant',
      text: response.text,
      language: response.language,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      pendingAction: response.pendingAction,
      suggestedProductIds: response.suggestedProductIds,
    };

    setMessages((prev) => [...prev, botMsg]);
    setIsThinking(false);
  };

  const resolvePendingAction = (
    messageId: string,
    action: PendingCartAction,
    confirm: boolean
  ) => {
    if (confirm) {
      if (action.type === 'add' && action.productId && action.customization) {
        const product = getMenuItemById(action.productId);
        if (product) {
          addItem(product, action.customization, action.quantity ?? 1);
        }
      } else if (action.type === 'remove' && action.cartKey) {
        removeItem(action.cartKey);
      }
    }

    setMessages((prev) =>
      prev.map((m) =>
        m.id === messageId && m.pendingAction
          ? {
              ...m,
              pendingAction: {
                ...m.pendingAction,
                resolved: confirm ? 'confirmed' : 'cancelled',
              },
            }
          : m
      )
    );

    const targetMsg = messages.find((m) => m.id === messageId);
    const replyLang = targetMsg?.language ?? 'en';
    const count = useCartStore.getState().getItemCount();

    const followUpText = confirm
      ? replyLang === 'ur'
        ? `تصدیق ہو گئی۔ آپ کا k_H کارٹ اپ ڈیٹ کر دیا گیا ہے (کل ${count} آئٹمز)۔`
        : replyLang === 'roman-ur'
        ? `Confirm ho gaya. Aap ka k_H cart update ho gaya hai (total ${count} items).`
        : `Confirmed. Your k_H cart has been updated (${count} items total).`
      : replyLang === 'ur'
      ? 'ٹھیک ہے، میں نے یہ تبدیلی منسوخ کر دی ہے اور آپ کا کارٹ ویسا ہی ہے۔'
      : replyLang === 'roman-ur'
      ? 'Theek hai, maine yeh tabdeeli cancel kar di hai aur aap ka cart waisa hi hai.'
      : 'Understood. I cancelled that change and left your cart untouched.';

    const followUp: AssistantMessage = {
      id: `follow-${Date.now()}`,
      sender: 'assistant',
      language: replyLang,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: followUpText,
    };
    setMessages((prev) => [...prev, followUp]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Chef Junior Restaurant Assistant"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-kh-border bg-kh-charcoal text-kh-cream shadow-2xl"
          >
            {/* Header with Official k_H Logo & Blue Verified-Style Badge */}
            <header className="flex items-center justify-between border-b border-blue-500/25 bg-gradient-to-r from-[#0d1424] via-kh-black to-kh-black px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-blue-400/50 bg-kh-black p-0.5">
                  <img
                    src="/assets/brand/kh-logo.jpg"
                    alt="k_H official logo"
                    className="h-full w-full rounded-full object-cover"
                  />
                  <VerifiedBadge className="absolute -bottom-0.5 -right-0.5 h-4 w-4 border border-[#0d1424]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-display text-lg font-bold uppercase tracking-wide text-kh-cream">
                      Chef Junior
                    </h2>
                    <VerifiedBadge className="h-4 w-4" />
                  </div>
                  <p className="text-xs text-blue-200/75">
                    Official k_H Concierge · EN / UR / Roman UR
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Chef Junior"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-kh-border text-kh-muted transition-colors motion-reduce:transition-none hover:border-kh-borderStrong hover:text-kh-cream"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            {/* Quick Prompt Bar */}
            <div className="flex gap-2 overflow-x-auto border-b border-kh-border bg-kh-black/60 px-4 py-2.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 rounded-sm border border-kh-border bg-kh-elevated px-2.5 py-1 text-xs text-kh-cream transition-colors motion-reduce:transition-none hover:border-blue-400/50 hover:text-blue-200"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Messages Area */}
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
              {messages.map((msg) => {
                const isUrdu = msg.language === 'ur';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[88%] whitespace-pre-line rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-kh-red text-kh-cream'
                          : 'border border-kh-border bg-kh-elevated text-kh-cream'
                      } ${isUrdu ? 'urdu-text' : ''}`}
                    >
                      {msg.text}
                    </div>

                    {/* Explicit Confirmation Card for Cart Mutations */}
                    {msg.pendingAction && (
                      <div className="mt-2 w-[88%] rounded-lg border border-blue-500/40 bg-kh-black p-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                          Cart Confirmation Required
                        </p>
                        <p className="mt-1 text-xs text-kh-cream">
                          {msg.pendingAction.summary}
                        </p>
                        {msg.pendingAction.resolved ? (
                          <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-kh-muted">
                            <Check className="h-3.5 w-3.5 text-kh-yellow" aria-hidden="true" />
                            <span className="capitalize">{msg.pendingAction.resolved}</span>
                          </div>
                        ) : (
                          <div className="mt-3 flex gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                resolvePendingAction(msg.id, msg.pendingAction!, true)
                              }
                              className="flex-1 rounded-sm bg-kh-chefBlue px-3 py-1.5 text-xs font-semibold text-white transition-colors motion-reduce:transition-none hover:bg-blue-700"
                            >
                              Confirm Change
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                resolvePendingAction(msg.id, msg.pendingAction!, false)
                              }
                              className="rounded-sm border border-kh-border px-3 py-1.5 text-xs font-medium text-kh-muted transition-colors motion-reduce:transition-none hover:border-kh-borderStrong hover:text-kh-cream"
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Suggested Product Quick Chips */}
                    {msg.suggestedProductIds && msg.suggestedProductIds.length > 0 && (
                      <div className="mt-2 flex max-w-[88%] flex-wrap gap-1.5">
                        {msg.suggestedProductIds.map((pid) => {
                          const p = getMenuItemById(pid);
                          if (!p) return null;
                          return (
                            <button
                              key={pid}
                              type="button"
                              onClick={() => {
                                onClose();
                                onOpenProduct(pid);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-sm border border-kh-borderStrong bg-kh-black px-2 py-1 text-xs text-kh-yellow transition-colors motion-reduce:transition-none hover:bg-kh-elevated"
                            >
                              <ShoppingBag className="h-3 w-3" aria-hidden="true" />
                              <span>{p.name}</span>
                              <span className="text-kh-muted tabular-nums">
                                {formatPrice(p.price)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <span className="mt-1 text-xs text-kh-muted">
                      {msg.sender === 'user' ? 'You' : 'Chef Junior'} · {msg.timestamp}
                    </span>
                  </div>
                );
              })}
              {isThinking && (
                <div className="inline-flex items-center gap-2 rounded-lg border border-blue-500/30 bg-kh-elevated px-3 py-2 text-xs text-blue-200">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-kh-yellow" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400 [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-kh-red [animation-delay:300ms]" />
                  <span className="ml-1">Chef Junior is checking the menu...</span>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(inputValue);
              }}
              className="border-t border-kh-border bg-kh-black p-3"
            >
              <div className="flex items-center gap-2">
                <label htmlFor="chef-junior-input" className="sr-only">
                  Ask Chef Junior
                </label>
                <input
                  id="chef-junior-input"
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask in English, Urdu, or Roman Urdu..."
                  className="flex-1 rounded-md border border-kh-border bg-kh-charcoal px-3 py-2.5 text-sm text-kh-cream placeholder:text-kh-muted focus:border-blue-500 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send message to Chef Junior"
                  disabled={!inputValue.trim() || isThinking}
                  className="flex h-10 w-10 items-center justify-center rounded-md bg-kh-chefBlue text-white transition-colors motion-reduce:transition-none hover:bg-blue-700 disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-center text-xs text-kh-muted">
                Local knowledge base assistant (demo). Modular provider ready for future API integration.
              </p>
            </form>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
