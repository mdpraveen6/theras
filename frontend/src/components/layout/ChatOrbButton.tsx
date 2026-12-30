import Link from "next/link";

export function ChatOrbButton() {
  return (
    <Link
      href="/contact"
      aria-label="Chat with The RAS"
      data-event="chat_click"
      className="group fixed bottom-6 right-6 z-40 hidden items-center gap-2 md:flex"
    >
      {/* Rising bubbles — drift up from behind the button like a live chat flow */}
      <span aria-hidden="true" className="chat-fab-bubbles">
        <span className="chat-fab-bubble chat-fab-bubble-1" />
        <span className="chat-fab-bubble chat-fab-bubble-2" />
        <span className="chat-fab-bubble chat-fab-bubble-3" />
      </span>

      <span className="pointer-events-none hidden translate-x-2 rounded-full border border-line bg-surface px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        Chat with The RAS
      </span>

      <span
        aria-hidden="true"
        className="chat-fab-button relative grid h-14 w-14 place-items-center rounded-full group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-background"
      >
        {/* WhatsApp-style expanding bubble pings */}
        <span className="chat-fab-ping" />
        <span className="chat-fab-ping chat-fab-ping-late" />

        {/* The RAS brand mark inside a circular badge */}
        <span className="chat-fab-frame relative grid h-14 w-14 place-items-center rounded-full">
          <svg
            viewBox="0 0 40 40"
            className="relative h-[49px] w-[49px]"
            focusable="false"
          >
            <defs>
              <linearGradient
                id="chat-fab-logo-gradient"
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
                id="chat-fab-logo-gloss"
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
            <circle cx="20" cy="20" r="20" fill="url(#chat-fab-logo-gradient)" />
            <circle cx="20" cy="20" r="19" fill="url(#chat-fab-logo-gloss)" />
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
          <span className="chat-fab-sheen" />
        </span>
      </span>
    </Link>
  );
}
