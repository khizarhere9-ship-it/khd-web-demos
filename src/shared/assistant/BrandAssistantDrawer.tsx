import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, Sparkles, X } from 'lucide-react';
import {
  AssistantChatMessage,
  BrandAssistantConfig,
  localKnowledgeAdapter,
} from './BrandAssistantEngine';
import { buildWhatsAppUrl } from '../../config/business-contact';

interface BrandAssistantDrawerProps {
  config: BrandAssistantConfig;
}

/**
 * Brand-themed AI business assistant widget.
 * Visually adapts colors, borders, typography contrast, and prompts to each industry.
 * Zero emojis; honest demo/fallback labeling.
 */
export const BrandAssistantDrawer: React.FC<BrandAssistantDrawerProps> = ({
  config,
}) => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<AssistantChatMessage[]>([
    {
      id: 'init',
      sender: 'assistant',
      text: config.welcomeMessage,
      timestamp: 'Now',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const send = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed || loading) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed, timestamp: now },
    ]);
    setInput('');
    setLoading(true);

    try {
      const reply = await localKnowledgeAdapter.query(trimmed, config);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now() + 1}`,
          sender: 'assistant',
          text: reply.text,
          isFallback: reply.isFallback,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          sender: 'assistant',
          text: 'Assistant encountered a local error. Please try again or reach out via WhatsApp.',
          isFallback: true,
          timestamp: now,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Brand-Specific Assistant Launcher */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Open ${config.assistantName} assistant for ${config.brandName}`}
        className="fixed bottom-5 right-5 z-40 inline-flex min-h-[46px] items-center gap-2.5 rounded-full border px-4 py-2.5 text-xs font-bold uppercase tracking-wider shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98]"
        style={{
          backgroundColor: config.accentColor,
          color: config.accentTextColor,
          borderColor: config.borderColor,
        }}
      >
        <Sparkles className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">{config.assistantName}</span>
        <span className="sm:hidden">Assistant</span>
      </button>

      {/* Expandable Chat Panel */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end bg-black/50 p-0 sm:p-5"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${config.assistantName} — ${config.brandName}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-[82vh] w-full flex-col overflow-hidden border shadow-2xl sm:h-[600px] sm:max-w-md sm:rounded-md"
            style={{
              backgroundColor: config.surfaceBg,
              color: config.textColor,
              borderColor: config.borderColor,
            }}
          >
            {/* Header */}
            <header
              className="flex items-center justify-between border-b px-4 py-3.5"
              style={{ backgroundColor: config.headerBg, borderColor: config.borderColor }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-sm"
                  style={{
                    backgroundColor: config.accentColor,
                    color: config.accentTextColor,
                  }}
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold leading-tight">{config.assistantName}</h2>
                  <p className="text-[11px]" style={{ color: config.mutedColor }}>
                    {config.roleLabel} · Demo KB Mode
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="flex h-8 w-8 items-center justify-center border"
                style={{ borderColor: config.borderColor, color: config.textColor }}
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            {/* Suggested Prompts */}
            <div
              className="flex gap-2 overflow-x-auto border-b px-3 py-2"
              style={{ borderColor: config.borderColor }}
            >
              {config.suggestedQuestions.map((sq) => (
                <button
                  key={sq}
                  type="button"
                  onClick={() => send(sq)}
                  className="shrink-0 border px-2.5 py-1 text-[11px] font-medium transition-opacity hover:opacity-80"
                  style={{
                    borderColor: config.borderColor,
                    color: config.textColor,
                    backgroundColor: config.headerBg,
                  }}
                >
                  {sq}
                </button>
              ))}
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className="max-w-[88%] whitespace-pre-line border px-3.5 py-2.5 text-xs leading-relaxed"
                    style={
                      m.sender === 'user'
                        ? {
                            backgroundColor: config.accentColor,
                            color: config.accentTextColor,
                            borderColor: config.accentColor,
                          }
                        : {
                            backgroundColor: config.headerBg,
                            color: config.textColor,
                            borderColor: config.borderColor,
                          }
                    }
                  >
                    {m.text}
                  </div>
                  <span className="mt-1 text-[10px]" style={{ color: config.mutedColor }}>
                    {m.sender === 'user' ? 'You' : config.assistantName} · {m.timestamp}
                  </span>
                </div>
              ))}
              {loading && (
                <p className="text-xs" style={{ color: config.mutedColor }}>
                  Searching {config.brandName} knowledge base...
                </p>
              )}
              <div ref={endRef} />
            </div>

            {/* Disclaimer & Composer */}
            <div
              className="border-t p-3"
              style={{ backgroundColor: config.headerBg, borderColor: config.borderColor }}
            >
              <p className="mb-2 text-[10px] leading-snug" style={{ color: config.mutedColor }}>
                {config.disclaimer}
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="flex items-center gap-2"
              >
                <label htmlFor={`asst-${config.brandId}`} className="sr-only">
                  Ask {config.assistantName}
                </label>
                <input
                  id={`asst-${config.brandId}`}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={`Ask ${config.assistantName}...`}
                  className="min-h-[40px] flex-1 border px-3 text-xs focus:outline-none"
                  style={{
                    backgroundColor: config.surfaceBg,
                    color: config.textColor,
                    borderColor: config.borderColor,
                  }}
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="flex h-10 w-10 items-center justify-center"
                  style={{
                    backgroundColor: config.accentColor,
                    color: config.accentTextColor,
                  }}
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
              <a
                href={buildWhatsAppUrl(
                  `Assalam o Alaikum, I was chatting with ${config.assistantName} on the ${config.brandName} demo and would like to speak with your team.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold underline underline-offset-4"
                style={{ color: config.accentColor }}
              >
                <MessageSquare className="h-3 w-3" aria-hidden="true" />
                <span>Continue with human team on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
