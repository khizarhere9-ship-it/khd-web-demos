/**
 * Reusable Frontend Business Assistant Engine.
 * Provides local knowledge-base search & retrieval for each of the 14 industry brands,
 * plus a modular AIProviderAdapter interface so clients can connect a secure server-side
 * AI endpoint without rewriting the chat UI.
 *
 * Security: Never place API keys in frontend code.
 */
export interface AssistantKBItem {
  id: string;
  title: string;
  category: string;
  keywords: string[];
  answer: string;
}

export interface BrandAssistantConfig {
  brandId: string;
  assistantName: string;
  roleLabel: string;
  brandName: string;
  categoryName: string;
  theme: 'dark' | 'light';
  surfaceBg: string;
  headerBg: string;
  borderColor: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  accentTextColor: string;
  welcomeMessage: string;
  disclaimer: string;
  suggestedQuestions: string[];
  knowledgeBase: AssistantKBItem[];
  contactPhone: string;
  contactEmail: string;
  whatsappBase: string;
}

export interface AssistantChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  isFallback?: boolean;
}

export interface AIProviderAdapter {
  id: string;
  query: (
    userMessage: string,
    config: BrandAssistantConfig
  ) => Promise<{ text: string; isFallback: boolean }>;
}

/**
 * Default local retrieval adapter (zero API keys, zero network calls).
 * Replace with a server-side proxy adapter when a client connects their own AI backend.
 */
export const localKnowledgeAdapter: AIProviderAdapter = {
  id: 'local-kb-retrieval-v1',
  async query(userMessage, config) {
    const q = userMessage.toLowerCase().trim();
    const tokens = q.split(/[^a-z0-9]+/).filter((t) => t.length >= 2);

    if (/^(hi|hello|hey|salam|assalam|aoa)\b/i.test(q) && q.length < 30) {
      return {
        text: config.welcomeMessage,
        isFallback: false,
      };
    }

    if (/(contact|phone|whatsapp|email|call|reach|address)/i.test(q)) {
      return {
        text: `You can reach ${config.brandName} via:\n- Phone / WhatsApp: ${config.contactPhone}\n- Email: ${config.contactEmail}\n\nNote: This is a demonstration frontend inside KH Digital Showroom.`,
        isFallback: false,
      };
    }

    let bestItem: AssistantKBItem | null = null;
    let bestScore = 0;

    for (const item of config.knowledgeBase) {
      let score = 0;
      const titleLower = item.title.toLowerCase();
      const catLower = item.category.toLowerCase();
      for (const kw of item.keywords) {
        if (q.includes(kw.toLowerCase())) score += 3;
      }
      for (const t of tokens) {
        if (titleLower.includes(t)) score += 2;
        if (catLower.includes(t)) score += 1;
        if (item.answer.toLowerCase().includes(t)) score += 0.5;
      }
      if (score > bestScore) {
        bestScore = score;
        bestItem = item;
      }
    }

    if (bestItem && bestScore >= 1.5) {
      return {
        text: bestItem.answer,
        isFallback: false,
      };
    }

    const suggestions = config.suggestedQuestions.slice(0, 3).map((s) => `- ${s}`).join('\n');
    return {
      text: `I am running in local demo knowledge-base mode for ${config.brandName} and do not have a verified answer for "${userMessage}". Connect a server-side AI provider to enable open-ended replies.\n\nTry asking:\n${suggestions}`,
      isFallback: true,
    };
  },
};
