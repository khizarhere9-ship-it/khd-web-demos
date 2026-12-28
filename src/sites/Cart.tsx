import React, { useEffect, useState } from 'react';
import { Check, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { SiteConfig } from './types';
import { useCart } from './cartStore';
import { buildWhatsAppUrl } from '../config/business-contact';
import { money } from './util';

interface CartProps {
  config: SiteConfig;
  categoryTitle: string;
}

/**
 * One component, six completely different cart experiences:
 * drawer · tray · dock · sheet · ticket · panel (styled in css/cart.css)
 */
export const Cart: React.FC<CartProps> = ({ config, categoryTitle }) => {
  const cart = useCart();
  const { style, label, note } = config.cart;
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!cart.open) setSent(false);
  }, [cart.open]);

  const orderText = [
    `Assalam o Alaikum ${config.brand},`,
    '',
    `I would like to place a ${categoryTitle} order from your website concept:`,
    ...cart.lines.map((l) => `• ${l.qty} × ${l.name}${l.meta ? ` (${l.meta})` : ''} — ${money(l.price * l.qty)}`),
    '',
    `Total: ${money(cart.total)}`,
    '',
    'Please confirm availability and delivery details.',
  ].join('\n');
  const waHref = buildWhatsAppUrl(orderText);
  const isEmpty = cart.lines.length === 0;

  return (
    <>
      <div
        className={`ks-cart-scrim ${cart.open ? 'is-open' : ''} ${style === 'dock' ? 'is-soft' : ''}`}
        onClick={() => cart.setOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`ks-cart ks-cart-${style} ${cart.open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={`${label} — ${config.brand}`}
        aria-hidden={!cart.open}
        data-lenis-prevent
      >
        <div className="ks-cart-head">
          <div>
            <span className="ks-cart-eyebrow">{config.brand}</span>
            <h3 className="ks-display ks-cart-title">
              {label} <span>({cart.count})</span>
            </h3>
          </div>
          <button type="button" className="ks-cart-close" onClick={() => cart.setOpen(false)} aria-label="Close cart">
            <X aria-hidden="true" />
          </button>
        </div>

        {isEmpty ? (
          <div className="ks-cart-empty">
            <span className="ks-cart-empty-ico" aria-hidden="true">
              <ShoppingBag />
            </span>
            <p className="ks-display ks-cart-empty-title">Your {label.toLowerCase()} is empty</p>
            <p className="ks-cart-empty-text">
              Tap “Add” on anything you like to start a selection. Nothing is charged — this is a concept demo.
            </p>
            <button type="button" className="ks-btn ks-btn-sm" onClick={() => cart.setOpen(false)}>
              Continue exploring
            </button>
          </div>
        ) : (
          <div className="ks-cart-body">
            <ul className="ks-cart-lines">
              {cart.lines.map((line) => (
                <li key={line.id} className="ks-cart-line">
                  <div className="ks-cart-thumb">
                    <img src={line.img} alt="" />
                  </div>
                  <div className="ks-cart-info">
                    <span className="ks-cart-name">{line.name}</span>
                    {line.meta ? <span className="ks-cart-meta">{line.meta}</span> : null}
                    <div className="ks-cart-qty">
                      <button type="button" onClick={() => cart.setQty(line.id, line.qty - 1)} aria-label={`Decrease ${line.name} quantity`}>
                        <Minus aria-hidden="true" />
                      </button>
                      <span aria-live="polite">{line.qty}</span>
                      <button type="button" onClick={() => cart.setQty(line.id, line.qty + 1)} aria-label={`Increase ${line.name} quantity`}>
                        <Plus aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="ks-cart-end">
                    <span className="ks-cart-price">{money(line.price * line.qty)}</span>
                    <button type="button" className="ks-cart-rm" onClick={() => cart.remove(line.id)} aria-label={`Remove ${line.name}`}>
                      <Trash2 aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <footer className="ks-cart-foot">
              <div className="ks-cart-total">
                <span>Total</span>
                <b>{money(cart.total)}</b>
              </div>
              <p className="ks-cart-note">{note ?? 'Demo checkout — your order opens in WhatsApp for confirmation.'}</p>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="ks-btn ks-btn-accent ks-cart-checkout"
                onClick={() => setSent(true)}
              >
                {sent ? <Check aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}
                {sent ? 'Order opened in WhatsApp' : `Checkout on WhatsApp`}
              </a>
              <div className="ks-cart-foot-row">
                <button type="button" className="ks-cart-clear" onClick={() => cart.clear()}>
                  Clear all
                </button>
                <button type="button" className="ks-cart-cont" onClick={() => cart.setOpen(false)}>
                  Continue browsing
                </button>
              </div>
            </footer>
          </div>
        )}
      </aside>

      {style === 'dock' && !cart.open ? (
        <button type="button" className="ks-dock-pill" onClick={() => cart.setOpen(true)} aria-label={`Open ${label} — ${cart.count} items`}>
          <ShoppingBag aria-hidden="true" />
          <span>
            {label} · {cart.count}
          </span>
          <span className="ks-dock-total">{money(cart.total)}</span>
        </button>
      ) : null}
    </>
  );
};
