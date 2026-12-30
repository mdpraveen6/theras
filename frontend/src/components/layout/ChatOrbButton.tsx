"use client";

import {
  type FormEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import {
  Loader2,
  Mail,
  MessageCircle,
  RefreshCw,
  SendHorizontal,
  Sparkles,
  SquarePen,
  X,
} from "lucide-react";
import { ChatMarkdown } from "@/components/chat/ChatMarkdown";
import { emailHref, whatsappMessageHref } from "@/data/site";
import { cn } from "@/lib/utils";

const CHAT_API_BASE = (
  process.env.NEXT_PUBLIC_CHAT_API_URL?.trim() ||
  (process.env.NODE_ENV === "development" ? "http://localhost:5000" : "")
).replace(/\/+$/, "");

const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_MESSAGES = 12;
const MAX_HISTORY_CHARS = 11000;
const REQUEST_TIMEOUT_MS = 45000;

const SUGGESTED_QUESTIONS = [
  "What services does The RAS offer?",
  "How much does a website cost?",
  "Can you build an AI chatbot for my business?",
  "Show me your live projects",
] as const;

const WELCOME_MESSAGE =
  "Hi, I'm **The RAS AI Assistant**. I can help you explore our services, understand how we work, look at live projects, or start a project enquiry.\n\nWhat would you like to know?";

type ChatRole = "user" | "assistant";

type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
};

type ChatHistoryItem = {
  role: ChatRole;
  content: string;
};

type FailedRequest = {
  messageId: string;
  text: string;
  error: string;
};

class ChatRequestError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ChatRequestError";
  }
}

function createId(prefix: string): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

function createConversationId(): string {
  return createId("chat");
}

function buildHistory(messages: ChatMessage[]): ChatHistoryItem[] {
  const recent = messages.slice(-MAX_HISTORY_MESSAGES).map((message) => ({
    role: message.role,
    content: message.content.slice(0, MAX_MESSAGE_LENGTH),
  }));

  let totalChars = recent.reduce((sum, item) => sum + item.content.length, 0);
  while (recent.length > 1 && totalChars > MAX_HISTORY_CHARS) {
    const removed = recent.shift();
    if (removed) totalChars -= removed.content.length;
  }

  return recent;
}

async function requestChatReply({
  conversationId,
  message,
  history,
  signal,
}: {
  conversationId: string;
  message: string;
  history: ChatHistoryItem[];
  signal: AbortSignal;
}): Promise<string> {
  if (!CHAT_API_BASE) {
    throw new ChatRequestError(
      "The assistant isn't connected yet. Please reach The RAS on WhatsApp or by email.",
    );
  }

  let response: Response;
  try {
    response = await fetch(`${CHAT_API_BASE}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ conversationId, message, history }),
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
    throw new ChatRequestError(
      "I couldn't reach the assistant. Check your connection and try again, or contact The RAS on WhatsApp or by email.",
    );
  }

  const payload = (await response.json().catch(() => null)) as {
    reply?: unknown;
    error?: unknown;
  } | null;

  if (!response.ok) {
    const errorMessage =
      typeof payload?.error === "string" && payload.error.trim()
        ? payload.error.trim()
        : "Something went wrong while contacting the assistant. Please try again.";
    throw new ChatRequestError(errorMessage);
  }

  if (!payload || typeof payload.reply !== "string" || !payload.reply.trim()) {
    throw new ChatRequestError(
      "The assistant returned an empty reply. Please try again.",
    );
  }

  return payload.reply.trim();
}

function BrandLogo({ className }: { className?: string }) {
  const rawId = useId();
  const id = `chat-logo-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id={`${id}-bg`}
          x1="4"
          y1="4"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient
          id={`${id}-gloss`}
          x1="20"
          y1="0"
          x2="20"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="20" fill={`url(#${id}-bg)`} />
      <circle cx="20" cy="20" r="19" fill={`url(#${id}-gloss)`} />
      <circle
        cx="20"
        cy="20"
        r="19.4"
        fill="none"
        stroke="rgba(255,255,255,0.34)"
        strokeWidth="1.1"
      />
      <path
        d="M12.5 28.5V11.5h7.9a5.4 5.4 0 0 1 0 10.8h-3.6l7.4 6.2"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="28.4" cy="12.4" r="2.1" fill="#fff" />
    </svg>
  );
}

export function ChatOrbButton() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState<FailedRequest | null>(null);

  const conversationIdRef = useRef("");
  const requestSeqRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const shouldRestoreFocusRef = useRef(false);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const closeChat = useCallback((restoreFocus = true) => {
    if (restoreFocus) shouldRestoreFocusRef.current = true;
    setOpen(false);
  }, []);

  useEffect(() => {
    if (open) return;

    if (shouldRestoreFocusRef.current) {
      shouldRestoreFocusRef.current = false;
      launcherRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const timer = window.setTimeout(() => {
      const isDesktop = window.matchMedia("(min-width: 768px)").matches;
      if (isDesktop) inputRef.current?.focus();
      else panelRef.current?.focus();
    }, 80);

    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) {
        event.preventDefault();
        closeChat(true);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, closeChat]);

  useEffect(() => {
    if (!open) return;
    const container = scrollRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [open, messages, loading, failed]);

  useEffect(() => {
    const textarea = inputRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 112)}px`;
  }, [input]);

  useEffect(() => {
    return () => {
      requestSeqRef.current += 1;
      abortRef.current?.abort();
    };
  }, []);

  async function sendMessage(
    rawText: string,
    options: { retry?: boolean } = {},
  ) {
    const text = rawText.trim();
    if (!text || loading || text.length > MAX_MESSAGE_LENGTH) return;

    const isRetry = options.retry === true && failed !== null;
    const failedId = failed?.messageId ?? null;
    const retainedMessages = failedId
      ? messages.filter((message) => message.id !== failedId)
      : messages;
    const userMessageId =
      isRetry && failedId ? failedId : createId("msg");
    const history = buildHistory(retainedMessages);

    if (!conversationIdRef.current) {
      conversationIdRef.current = createConversationId();
    }

    if (isRetry) {
      setMessages(messages);
    } else {
      setMessages([
        ...retainedMessages,
        { id: userMessageId, role: "user", content: text },
      ]);
      setInput("");
    }

    setFailed(null);
    setLoading(true);
    if (!open) setOpen(true);

    requestSeqRef.current += 1;
    const sequence = requestSeqRef.current;
    abortRef.current?.abort();

    const controller = new AbortController();
    abortRef.current = controller;
    let timedOut = false;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, REQUEST_TIMEOUT_MS);

    try {
      const reply = await requestChatReply({
        conversationId: conversationIdRef.current,
        message: text,
        history,
        signal: controller.signal,
      });

      if (sequence !== requestSeqRef.current) return;

      setMessages((current) => [
        ...current,
        { id: createId("msg"), role: "assistant", content: reply },
      ]);
    } catch (error) {
      if (sequence !== requestSeqRef.current) return;
      if (
        error instanceof DOMException &&
        error.name === "AbortError" &&
        !timedOut
      ) {
        return;
      }

      let errorMessage: string;
      if (timedOut) {
        errorMessage =
          "The assistant took too long to respond. Please try again, or contact The RAS on WhatsApp or by email.";
      } else if (error instanceof Error && error.message) {
        errorMessage = error.message;
      } else {
        errorMessage =
          "Something went wrong while contacting the assistant. Please try again.";
      }

      setFailed({ messageId: userMessageId, text, error: errorMessage });
    } finally {
      window.clearTimeout(timeoutId);
      if (sequence === requestSeqRef.current) {
        setLoading(false);
        abortRef.current = null;
        if (window.matchMedia("(min-width: 768px)").matches) {
          inputRef.current?.focus();
        }
      }
    }
  }

  function startNewChat() {
    requestSeqRef.current += 1;
    abortRef.current?.abort();
    abortRef.current = null;
    conversationIdRef.current = createConversationId();

    setMessages([]);
    setFailed(null);
    setInput("");
    setLoading(false);
    setOpen(true);

    window.setTimeout(() => {
      if (window.matchMedia("(min-width: 768px)").matches) {
        inputRef.current?.focus();
      } else {
        panelRef.current?.focus();
      }
    }, 60);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    void sendMessage(input);
  }

  function onInputKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      if (!loading && input.trim()) void sendMessage(input);
    }
  }

  function onLauncherClick() {
    if (open) {
      closeChat(false);
    } else {
      setOpen(true);
    }
  }

  return (
    <>
      <section
        ref={panelRef}
        id="ras-ai-chat-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="ras-ai-chat-title"
        aria-hidden={!open}
        inert={!open}
        tabIndex={-1}
        className={cn(
          "fixed inset-x-3 bottom-3 z-[70] flex h-[min(42rem,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-2xl border border-line bg-surface text-foreground shadow-[0_32px_80px_-24px_rgba(8,13,26,0.5)] outline-none transition-[opacity,transform,visibility] duration-300 ease-out md:inset-x-auto md:bottom-24 md:right-6 md:h-[min(40rem,calc(100dvh-8rem))] md:w-[400px] md:origin-bottom-right lg:w-[420px] dark:shadow-[0_32px_80px_-20px_rgba(0,0,0,0.8)]",
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible pointer-events-none translate-y-4 scale-[0.98] opacity-0",
        )}
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-line bg-surface/95 px-4 py-3 backdrop-blur">
          <span className="relative shrink-0">
            <span className="block h-9 w-9 overflow-hidden rounded-full shadow-sm ring-1 ring-line">
              <BrandLogo className="h-9 w-9" />
            </span>
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-surface bg-emerald-500"
            />
          </span>

          <div className="min-w-0 flex-1">
            <h2
              id="ras-ai-chat-title"
              className="truncate text-sm font-semibold tracking-tight text-foreground"
            >
              The RAS AI Assistant
            </h2>
            <p className="mt-0.5 flex items-center gap-1.5 text-[11px] leading-4 text-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-emerald-500"
              />
              Online — AI assistant
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={startNewChat}
              aria-label="Start a new chat"
              title="New chat"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-2.5 text-[11px] font-medium text-muted transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <SquarePen className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">New chat</span>
            </button>
            <button
              type="button"
              onClick={() => closeChat(true)}
              aria-label="Close chat"
              title="Close"
              className="grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Conversation */}
        <div
          ref={scrollRef}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 [scrollbar-width:thin]"
        >
          <div className="flex gap-2.5">
            <span className="mt-0.5 block h-6 w-6 shrink-0 overflow-hidden rounded-full">
              <BrandLogo className="h-6 w-6" />
            </span>
            <div className="min-w-0 max-w-[88%] rounded-2xl rounded-tl-md border border-line bg-background/70 px-3.5 py-2.5">
              <ChatMarkdown
                content={WELCOME_MESSAGE}
                onNavigate={() => closeChat(false)}
              />
            </div>
          </div>

          {messages.length === 0 && !loading ? (
            <div className="mt-5 space-y-2">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                <Sparkles
                  className="h-3 w-3 text-accent-text"
                  aria-hidden="true"
                />
                Suggested questions
              </p>
              <div className="flex flex-col gap-2">
                {SUGGESTED_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => void sendMessage(question)}
                    disabled={loading}
                    className="w-full rounded-xl border border-line bg-background/50 px-3 py-2.5 text-left text-[12px] font-medium leading-5 text-foreground transition-colors hover:border-accent/50 hover:bg-accent-soft hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div
            aria-live="polite"
            aria-relevant="additions text"
            className="mt-4 space-y-3 empty:mt-0"
          >
            {messages.map((message) =>
              message.role === "user" ? (
                <div key={message.id} className="flex justify-end">
                  <div className="max-w-[88%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-accent px-3.5 py-2.5 text-[13px] leading-6 text-accent-foreground shadow-sm [overflow-wrap:anywhere]">
                    {message.content}
                  </div>
                </div>
              ) : (
                <div key={message.id} className="flex gap-2.5">
                  <span className="mt-0.5 block h-6 w-6 shrink-0 overflow-hidden rounded-full">
                    <BrandLogo className="h-6 w-6" />
                  </span>
                  <div className="min-w-0 max-w-[88%] rounded-2xl rounded-tl-md border border-line bg-background/70 px-3.5 py-2.5 text-foreground">
                    <ChatMarkdown
                      content={message.content}
                      onNavigate={() => closeChat(false)}
                    />
                  </div>
                </div>
              ),
            )}

            {loading ? (
              <div className="flex gap-2.5">
                <span className="mt-0.5 block h-6 w-6 shrink-0 overflow-hidden rounded-full">
                  <BrandLogo className="h-6 w-6" />
                </span>
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-line bg-background/70 px-3.5 py-3"
                >
                  <span className="sr-only">
                    The RAS AI Assistant is thinking…
                  </span>
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      aria-hidden="true"
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent-text"
                      style={{ animationDelay: `${dot * 120}ms` }}
                    />
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {failed ? (
            <div
              role="alert"
              className="mt-3 rounded-xl border border-red-500/25 bg-red-500/[0.06] px-3.5 py-3 text-[12px] leading-5 text-red-700 dark:text-red-300"
            >
              <p>{failed.error}</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (failed) void sendMessage(failed.text, { retry: true });
                  }}
                  disabled={loading}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-red-500/30 bg-surface/80 px-2.5 text-[11px] font-semibold text-red-700 transition-colors hover:border-red-500/60 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-red-300"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Retry
                </button>
                <a
                  href={whatsappMessageHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-[11px] font-semibold text-foreground underline underline-offset-2 hover:text-accent-text"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={emailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-[11px] font-semibold text-foreground underline underline-offset-2 hover:text-accent-text"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email
                </a>
              </div>
            </div>
          ) : null}
        </div>

        {/* Composer */}
        <div className="border-t border-line bg-surface px-3.5 pb-3 pt-3">
          <form onSubmit={onSubmit} className="flex items-end gap-2">
            <label htmlFor="ras-ai-chat-input" className="sr-only">
              Message The RAS AI Assistant
            </label>
            <textarea
              id="ras-ai-chat-input"
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={onInputKeyDown}
              maxLength={MAX_MESSAGE_LENGTH}
              placeholder="Ask about services, projects, or your idea…"
              aria-describedby="ras-ai-chat-input-hint"
              className="max-h-28 min-h-11 min-w-0 flex-1 resize-none rounded-xl border border-line bg-background/70 px-3.5 py-2.5 text-[13px] leading-5 text-foreground transition-colors placeholder:text-muted/65 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <SendHorizontal className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </form>
          <p id="ras-ai-chat-input-hint" className="sr-only">
            Press Enter to send. Press Shift and Enter for a new line.
          </p>
          <div className="mt-2 flex items-center justify-between gap-2 text-[10px] leading-4 text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              Powered by{" "}
              <span className="font-semibold text-foreground">The RAS</span>
            </span>
            <span>
              {input.length > 1800
                ? `${input.length}/${MAX_MESSAGE_LENGTH}`
                : "AI can make mistakes"}
            </span>
          </div>
        </div>
      </section>

      {/* Floating launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={onLauncherClick}
        aria-label={
          open ? "Close The RAS AI Assistant" : "Open The RAS AI Assistant"
        }
        aria-expanded={open}
        aria-controls="ras-ai-chat-panel"
        data-event="chat_click"
        className={cn(
          "group fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-4 z-[60] flex items-center gap-2 rounded-full transition-[opacity,transform] duration-200 focus-visible:outline-none md:bottom-6 md:right-6",
          open &&
            "max-md:pointer-events-none max-md:invisible max-md:translate-y-2 max-md:opacity-0",
        )}
      >
        {!open ? (
          <>
            {/* Rising bubbles — drift up from behind the button like a live chat flow */}
            <span aria-hidden="true" className="chat-fab-bubbles">
              <span className="chat-fab-bubble chat-fab-bubble-1" />
              <span className="chat-fab-bubble chat-fab-bubble-2" />
              <span className="chat-fab-bubble chat-fab-bubble-3" />
            </span>

            <span className="pointer-events-none hidden translate-x-2 rounded-full border border-line bg-surface px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
              Chat with The RAS
            </span>
          </>
        ) : null}

        <span
          aria-hidden="true"
          className="chat-fab-button relative grid h-14 w-14 place-items-center rounded-full group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-background"
        >
          {!open ? (
            <>
              <span className="chat-fab-ping" />
              <span className="chat-fab-ping chat-fab-ping-late" />
            </>
          ) : null}

          <span className="chat-fab-frame relative grid h-14 w-14 place-items-center rounded-full">
            {open ? (
              <X className="relative h-5 w-5 text-foreground" />
            ) : (
              <>
                <BrandLogo className="relative h-[49px] w-[49px]" />
                <span className="chat-fab-sheen" />
              </>
            )}
          </span>
        </span>
      </button>
    </>
  );
}
