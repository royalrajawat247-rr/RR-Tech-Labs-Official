import { useState, useRef, useEffect, type FormEvent } from 'react';
import { X, Send, Bot, User, Minimize2, ExternalLink, Mail, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { trackAppMetric } from '../services/appAnalyticsService';
import {
  CONCIERGE_CHIPS,
  resolveConciergeReply,
  type ConciergeAction,
} from '../utils/concierge';
import type { AppAnchorId } from '../utils/router';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  action?: ConciergeAction;
}

function getAppIdFromConciergeHref(href: string): AppAnchorId | null {
  if (href.includes('jobready-resume-cv-maker')) return 'app1';
  if (href.includes('purepdf-offline-pdf-scan-72f70')) return 'app2';
  if (href.includes('calculator-royal-vault')) return 'app3';
  return null;
}

export function AIChatAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Welcome to the RR Tech Labs Instant Smart Concierge & Order Assistant! Tap any question below for instant app details, direct launch links, or custom project orders — 100% offline with zero network errors.',
    },
  ]);
  const [input, setInput] = useState('');

  const windowRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    const el = messagesContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [isOpen, messages]);

  useEffect(() => {
    if (!isOpen) return;
    const el = windowRef.current;
    if (!el) return;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
      gsap.killTweensOf(el);
      gsap.fromTo(
        el,
        { opacity: 0, scale: 0.88, y: 18 },
        { opacity: 1, scale: 1, y: 0, duration: 0.28, ease: 'back.out(1.5)' }
      );
    }
  }, [isOpen]);

  const handleSend = (textToSend?: string) => {
    const query = (textToSend !== undefined ? textToSend : input).trim();
    if (!query) return;

    const now = Date.now();
    const userMsg: Message = {
      id: `u-${now}`,
      sender: 'user',
      text: query,
    };

    const reply = resolveConciergeReply(query);
    const assistantMsg: Message = {
      id: `a-${now + 1}`,
      sender: 'ai',
      text: reply.text,
      action: reply.action,
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    if (textToSend === undefined) {
      setInput('');
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSend();
  };

  return (
    <div
      className="fixed bottom-[84px] right-3 z-50 origin-bottom-right"
      style={{ transform: 'scale(0.86)' }}
    >
      {!isOpen && (
        <button
          type="button"
          data-testid="ai-chat-launcher"
          onClick={() => setIsOpen(true)}
          aria-label="Open RR Tech Labs Smart Concierge"
          className="group relative w-[52px] h-[52px] rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer ring-2 ring-white/40 robot-orb-floating"
        >
          {/* Ambient Pulsing Glow Aura */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-purple-500/40 via-fuchsia-500/30 to-amber-400/40 blur-md animate-pulse"
          />
          <Bot className="relative z-10 w-6 h-6 text-white group-hover:rotate-12 transition-transform drop-shadow" aria-hidden="true" />
          <span className="absolute -top-1 -right-1 z-20 w-3.5 h-3.5 rounded-full bg-emerald-400 ring-2 ring-[var(--bg-canvas)] animate-ping" />
          <span className="absolute -top-1 -right-1 z-20 w-3.5 h-3.5 rounded-full bg-emerald-400 ring-2 ring-[var(--bg-canvas)]" />
        </button>
      )}

      {isOpen && (
        <div
          ref={windowRef}
          role="dialog"
          aria-label="RR Tech Labs Smart Concierge & Order Assistant"
          className="w-[90vw] sm:w-[380px] h-[490px] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl flex flex-col overflow-hidden will-change-[transform,opacity]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface-muted)]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/30 flex items-center justify-center text-[var(--accent-ink)]">
                <Bot className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xs sm:text-sm font-bold text-[var(--ink-primary)]">
                  RR Tech Labs Smart Concierge
                </h3>
                <p className="text-[10px] text-[var(--ink-muted)] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>100% Offline • Instant Assistant</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Minimize chat"
                className="w-7 h-7 rounded-lg hover:bg-[var(--bg-surface-muted)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="w-7 h-7 rounded-lg hover:bg-[var(--bg-surface-muted)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div ref={messagesContainerRef} className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-[var(--bg-canvas)]">
            {messages.map((m) => {
              const isAi = m.sender === 'ai';
              return (
                <div
                  key={m.id}
                  className={`flex items-start gap-2.5 ${isAi ? '' : 'flex-row-reverse'}`}
                >
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                      isAi
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-ink)] border border-[var(--accent)]/30'
                        : 'bg-[var(--ink-primary)] text-[var(--bg-surface)]'
                    }`}
                  >
                    {isAi ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                  </div>
                  <div className="max-w-[82%] flex flex-col gap-2">
                    <div
                      className={`px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        isAi
                          ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] border border-[var(--border-hairline)] shadow-xs'
                          : 'bg-[var(--accent)] text-white'
                      }`}
                    >
                      {m.text}
                    </div>
                    {isAi && m.action && (
                      <a
                        href={m.action.href}
                        target={m.action.isExternal ? '_blank' : undefined}
                        rel={m.action.isExternal ? 'noopener noreferrer' : undefined}
                        onClick={() => {
                          if (!m.action) return;
                          const matchedAppId = getAppIdFromConciergeHref(m.action.href);
                          if (matchedAppId) {
                            void trackAppMetric(matchedAppId, 'downloads');
                          }
                        }}
                        className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white shadow-xs transition-colors"
                      >
                        {m.action.isExternal ? (
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{m.action.label}</span>
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Always-accessible 4 Instant Question Chips */}
          <div className="px-3 py-2 border-t border-[var(--border-hairline)] bg-[var(--bg-surface-muted)]">
            <div className="flex items-center gap-1 text-[10px] font-semibold text-[var(--ink-muted)] mb-1.5">
              <Sparkles className="w-3 h-3 text-[var(--accent-ink)]" aria-hidden="true" />
              <span>Instant Quick Questions</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CONCIERGE_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleSend(chip)}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form
            onSubmit={onSubmit}
            className="p-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about apps or custom orders..."
              aria-label="Message RR Tech Labs Smart Concierge"
              className="flex-1 min-w-0 px-3 py-2 text-xs sm:text-sm rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="w-9 h-9 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white flex items-center justify-center disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
