"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappMessageHref } from "@/data/site";
import { cn } from "@/lib/utils";

export function MobileCTA() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/contact") return null;

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-background/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl transition-transform duration-300 md:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="flex items-center gap-2.5">
        <Link
          href="/contact"
          data-event="conversation_click_mobile"
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-none bg-accent text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-foreground"
        >
          Start a conversation
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <a
          href={whatsappMessageHref}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Chat on WhatsApp"
          data-event="whatsapp_click_mobile"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-surface text-[#25D366]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
