import { RESTAURANT_CONFIG } from '../config/restaurant';
import { FAQS, OFFERS } from '../data/content';
import { MENU_ITEMS } from '../data/menu';
import {
  AssistantLanguage,
  CartItem,
  MenuItem,
  PendingCartAction,
} from '../types';
import { formatPrice } from '../utils/format';

export interface AssistantProviderInput {
  userText: string;
  cartItems: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export interface AssistantProviderResponse {
  text: string;
  language: AssistantLanguage;
  pendingAction?: PendingCartAction;
  suggestedProductIds?: string[];
}

/**
 * Modular interface so a future Gemini API adapter can drop straight in
 * without modifying the Chef Junior UI or cart integration.
 */
export interface AssistantProvider {
  id: string;
  respond: (input: AssistantProviderInput) => Promise<AssistantProviderResponse>;
}

const ROMAN_URDU_MARKERS = [
  'assalam', 'salam', 'aoa', 'bhai', 'kya', 'hai', 'hain', 'chahiye', 'btao',
  'batao', 'kitne', 'kitna', 'qeemat', 'kimat', 'mera', 'meri', 'mere', 'kar',
  'karo', 'kr', 'do', 'nahi', 'haan', 'shukriya', 'meherbani', 'khaana',
  'khana', 'acha', 'teekh', 'theek', 'daal', 'dal', 'hata', 'nikal', 'bill',
  'waqt', 'kab', 'khulta', 'band', 'bhej', 'add kr', 'dikhao', 'konsa', 'kaunsa',
];

export function detectLanguage(text: string): AssistantLanguage {
  const urduRegex = /[\u0600-\u06FF]/;
  if (urduRegex.test(text)) {
    return 'ur';
  }
  const lower = text.toLowerCase();
  const words = lower.split(/[^a-z0-9]+/).filter(Boolean);
  let matches = 0;
  for (const marker of ROMAN_URDU_MARKERS) {
    if (marker.includes(' ')) {
      if (lower.includes(marker)) matches += 2;
    } else if (words.includes(marker)) {
      matches += 1;
    }
  }
  if (matches >= 1) {
    return 'roman-ur';
  }
  return 'en';
}

function findMatchingProducts(query: string): MenuItem[] {
  const q = query.toLowerCase();
  return MENU_ITEMS.filter((item) => {
    const haystack = [
      item.name,
      item.category,
      item.shortDescription,
      ...item.tags,
      ...item.ingredients,
    ]
      .join(' ')
      .toLowerCase();
    const tokens = q.split(/[^a-z0-9]+/).filter((t) => t.length >= 3);
    if (haystack.includes(q.trim()) && q.trim().length >= 3) return true;
    return tokens.some((token) => haystack.includes(token));
  });
}

function extractQuantity(text: string): number {
  const match = text.match(/\b([1-9]|10)\b/);
  if (match) return Number(match[1]);
  const lower = text.toLowerCase();
  if (lower.includes('two') || lower.includes('do ')) return 2;
  if (lower.includes('three') || lower.includes('teen')) return 3;
  if (lower.includes('four') || lower.includes('chaar')) return 4;
  return 1;
}

function pickDefaultCustomization(product: MenuItem) {
  const defaultSize = product.sizes[0];
  return {
    sizeId: defaultSize.id,
    sizeLabel: defaultSize.label,
    sizePriceDelta: defaultSize.priceDelta,
    addonIds: [],
    addons: [],
    specialInstructions: '',
  };
}

function formatCartSummary(
  items: CartItem[],
  subtotal: number,
  deliveryFee: number,
  total: number,
  lang: AssistantLanguage
): string {
  if (items.length === 0) {
    if (lang === 'ur') return 'آپ کا کارٹ فی الحال خالی ہے۔ میں آپ کو کوئی خاص ڈش تجویز کر سکتا ہوں؟';
    if (lang === 'roman-ur') return 'Aap ka cart abhi khali hai. Kya main aap ko koi signature dish suggest karoon?';
    return 'Your cart is currently empty. Would you like a recommendation from our signature menu?';
  }
  const lines = items.map(
    (item) => `- ${item.quantity}x ${item.name} (${item.customization.sizeLabel}): ${formatPrice(item.unitPrice * item.quantity)}`
  );
  if (lang === 'ur') {
    return `آپ کے کارٹ کا خلاصہ:\n${lines.join('\n')}\nسب ٹوٹل: ${formatPrice(subtotal)}\nڈیلیوری: ${deliveryFee === 0 ? 'مفت' : formatPrice(deliveryFee)}\nکل رقم: ${formatPrice(total)}`;
  }
  if (lang === 'roman-ur') {
    return `Aap ke cart ki tafseel:\n${lines.join('\n')}\nSubtotal: ${formatPrice(subtotal)}\nDelivery: ${deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}\nTotal: ${formatPrice(total)}`;
  }
  return `Here is your current cart:\n${lines.join('\n')}\nSubtotal: ${formatPrice(subtotal)}\nDelivery: ${deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}\nTotal: ${formatPrice(total)}`;
}

export const localChefJuniorProvider: AssistantProvider = {
  id: 'kh-local-kb-v1',
  async respond({ userText, cartItems, subtotal, deliveryFee, total }) {
    const lang = detectLanguage(userText);
    const lower = userText.toLowerCase().trim();

    // 1. Greetings
    if (/^(hi|hello|hey|salam|assalam|aoa|good\s+(morning|afternoon|evening)|سلام|ہیلو)\b/i.test(lower) && lower.length < 30) {
      if (lang === 'ur') {
        return {
          language: lang,
          text: `وعلیکم السلام۔ میں Chef Junior ہوں، ${RESTAURANT_CONFIG.brandName} کا ڈیجیٹل اسسٹنٹ۔ میں مینو، قیمتیں، اجزاء، آفرز اور آپ کے کارٹ میں مدد کر سکتا ہوں۔ آج آپ کیا آرڈر کرنا چاہیں گے؟`,
          suggestedProductIds: ['kh-obsidian-smash', 'kh-inferno-pie', 'kh-grand-feast'],
        };
      }
      if (lang === 'roman-ur') {
        return {
          language: lang,
          text: `Assalam-o-Alaikum. Main Chef Junior hoon, ${RESTAURANT_CONFIG.brandName} ka assistant. Main menu, prices, ingredients, offers aur cart manage karne mein aap ki madad kar sakta hoon. Aaj kya pasand karein ge?`,
          suggestedProductIds: ['kh-obsidian-smash', 'kh-inferno-pie', 'kh-grand-feast'],
        };
      }
      return {
        language: lang,
        text: `Welcome to ${RESTAURANT_CONFIG.brandName}. I am Chef Junior, your dining assistant. I can search the menu, explain ingredients and pricing, check offers, or prepare cart updates for your confirmation. How may I assist you today?`,
        suggestedProductIds: ['kh-obsidian-smash', 'kh-inferno-pie', 'kh-grand-feast'],
      };
    }

    // 2. Cart Review
    if (/(\bcart\b|my cart|view cart|show cart|cart summary|cart dikhao|checkout|total|bill|کارٹ|بل|ٹوٹل)/.test(lower)) {
      return {
        language: lang,
        text: formatCartSummary(cartItems, subtotal, deliveryFee, total, lang),
      };
    }

    // 3. Remove from cart (requires explicit confirmation)
    if (/(remove|delete|hata|nikal|ختم|ہٹا)/.test(lower) && cartItems.length > 0) {
      const target =
        cartItems.find((ci) => lower.includes(ci.name.toLowerCase().split(' ')[0])) ||
        cartItems[cartItems.length - 1];

      const pendingAction: PendingCartAction = {
        id: `act-${Date.now()}`,
        type: 'remove',
        summary: `Remove ${target.quantity}x ${target.name} (${target.customization.sizeLabel})`,
        cartKey: target.cartKey,
      };

      const text =
        lang === 'ur'
          ? `میں "${target.name}" کو آپ کے کارٹ سے ہٹانے کے لیے تیار ہوں۔ براہ کرم نیچے تصدیق یا منسوخ کریں۔`
          : lang === 'roman-ur'
          ? `Main "${target.name}" ko aap ke cart se remove karne laga hoon. Please neeche confirm ya cancel karein.`
          : `I have prepared a request to remove ${target.quantity}x ${target.name} from your cart. Please confirm below before I make the change.`;

      return { language: lang, text, pendingAction };
    }

    // 4. Add to cart (requires explicit confirmation)
    if (/(add|order|put in cart|daal|dal|include|شامل|آرڈر|منگوا)/.test(lower)) {
      const matches = findMatchingProducts(userText);
      const product = matches[0];
      if (product) {
        const qty = extractQuantity(userText);
        const customization = pickDefaultCustomization(product);
        const pendingAction: PendingCartAction = {
          id: `act-${Date.now()}`,
          type: 'add',
          summary: `Add ${qty}x ${product.name} (${customization.sizeLabel}) — ${formatPrice(product.price * qty)}`,
          productId: product.id,
          quantity: qty,
          customization,
        };

        const text =
          lang === 'ur'
            ? `میں ${qty}x ${product.name} (${customization.sizeLabel}) آپ کے کارٹ میں شامل کرنے کی تیاری کر رہا ہوں، کل ${formatPrice(product.price * qty)}۔ براہ کرم تصدیق کریں۔`
            : lang === 'roman-ur'
            ? `Main ${qty}x ${product.name} (${customization.sizeLabel}) cart mein add karne ke liye ready hoon (${formatPrice(product.price * qty)}). Please neeche confirm karein.`
            : `I can add ${qty}x ${product.name} (${customization.sizeLabel}) for ${formatPrice(product.price * qty)}. Please confirm below to update your cart.`;

        return { language: lang, text, pendingAction };
      }
    }

    // 5. Offers & Deals
    if (/(offer|deal|discount|promo|code|combo|آفر|ڈیل|ڈسکاؤنٹ)/.test(lower)) {
      const offerLines = OFFERS.map(
        (o) => `- ${o.title} (${o.badge}) — Code: ${o.code}. ${o.description}`
      ).join('\n');
      const text =
        lang === 'ur'
          ? `موجودہ ${RESTAURANT_CONFIG.brandName} آفرز:\n${offerLines}`
          : lang === 'roman-ur'
          ? `Hamari maujooda ${RESTAURANT_CONFIG.brandName} offers:\n${offerLines}`
          : `Current ${RESTAURANT_CONFIG.brandName} offers:\n${offerLines}`;
      return {
        language: lang,
        text,
        suggestedProductIds: ['kh-grand-feast', 'kh-inferno-pie'],
      };
    }

    // 6. Opening hours, delivery, pickup, location, payment FAQs
    for (const faq of FAQS) {
      if (faq.keywords.some((kw) => lower.includes(kw))) {
        return {
          language: lang,
          text:
            lang === 'roman-ur'
              ? `${faq.answer} (Yeh sample frontend demo maloomat hai.)`
              : faq.answer,
        };
      }
    }

    // 7. Spicy / Recommendations
    if (/(recommend|suggest|best|signature|popular|spicy|sweet|dessert|مشہور|تجویز|سپائسی|میٹھا)/.test(lower)) {
      let picks = MENU_ITEMS.filter((i) => i.signature);
      if (/(spicy|hot|chili|سپائسی|تیز)/.test(lower)) {
        picks = MENU_ITEMS.filter((i) => i.spiceLevel >= 2).slice(0, 3);
      } else if (/(sweet|dessert|chocolate|cake|میٹھا)/.test(lower)) {
        picks = MENU_ITEMS.filter((i) => i.category === 'Desserts');
      }
      const list = picks
        .map((p) => `- ${p.name} (${formatPrice(p.price)}): ${p.shortDescription}`)
        .join('\n');

      const text =
        lang === 'ur'
          ? `میری خاص تجاویز:\n${list}`
          : lang === 'roman-ur'
          ? `Meri top recommendations:\n${list}\nAgar aap kisi ko cart mein add karna chahein to naam likh kar batayein.`
          : `My top recommendations for you:\n${list}\nAsk me to add any item to your cart and I will prepare a confirmation card.`;

      return {
        language: lang,
        text,
        suggestedProductIds: picks.map((p) => p.id),
      };
    }

    // 8. Menu search / ingredients / price inquiry
    const productMatches = findMatchingProducts(userText);
    if (productMatches.length > 0) {
      const top = productMatches.slice(0, 3);
      const summary = top
        .map(
          (p) =>
            `- ${p.name} (${p.category}) — ${formatPrice(p.price)}\n  Ingredients: ${p.ingredients.join(', ')}\n  Prep time: ${p.prepMinutes} min | Spice: ${p.spiceLevel}/3`
        )
        .join('\n');
      const text =
        lang === 'ur'
          ? `مینو میں یہ آئٹمز ملے:\n${summary}`
          : lang === 'roman-ur'
          ? `Menu mein yeh items milay:\n${summary}\nCart mein add karne ke liye likhein: "Add ${top[0].name}".`
          : `Here is what I found on the k_H menu:\n${summary}\nSay "Add ${top[0].name}" whenever you are ready to prepare an order.`;
      return {
        language: lang,
        text,
        suggestedProductIds: top.map((p) => p.id),
      };
    }

    // 9. Honest fallback (never invent missing info)
    const text =
      lang === 'ur'
        ? `معذرت، مجھے "${userText}" کے متعلق ہمارے کنفیگر شدہ مینو یا معلومات میں کوئی درست جواب نہیں ملا۔ آپ مینو آئٹمز، قیمتیں، ڈیلیوری، اوقات یا آفرز کے بارے میں پوچھ سکتے ہیں۔`
        : lang === 'roman-ur'
        ? `Maaf kijiyega, "${userText}" ke baray mein mere local knowledge base mein maloomat nahi mili. Aap menu, prices, ingredients, delivery, opening hours ya offers ke baray mein pooch sakte hain.`
        : `I do not have verified information for "${userText}" in the configured k_H knowledge base. I can help with menu items, ingredients, prices, customization, offers, opening hours, delivery details, or reviewing your cart.`;
    return { language: lang, text };
  },
};
