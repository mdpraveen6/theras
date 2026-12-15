import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export function WhatsAppButton() {
  return (
    <a
      href={site.whatsappUrl}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Chat with The RAS on WhatsApp"
      data-event="whatsapp_click"
      className="group fixed bottom-24 right-5 z-40 hidden items-center gap-2 md:bottom-6 md:right-6 md:flex"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-none border border-line bg-surface px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
      <span className="relative grid h-12 w-12 place-items-center rounded-none bg-[#25D366] text-[#062b16] shadow-[0_10px_30px_-8px_rgba(37,211,102,0.45)] transition-transform duration-200 group-hover:scale-105 md:h-14 md:w-14">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-none bg-[#25D366]/40 motion-safe:animate-ping"
        />
        <MessageCircle className="relative h-5 w-5 md:h-6 md:w-6" aria-hidden="true" />
      </span>
    </a>
  );
}
