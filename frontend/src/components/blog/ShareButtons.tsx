"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Link2, MessageCircle } from "lucide-react";
import { LinkedInIcon, XIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

const base =
  "grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/60 text-muted transition-colors hover:border-accent/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function share(url: string) {
    window.open(url, "_blank", "noopener,noreferrer,width=640,height=560");
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={copyLink}
        aria-label={copied ? "Link copied" : "Copy article link"}
        className={cn(base, copied && "border-emerald-400/40 text-emerald-500")}
      >
        {copied ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Link2 className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
      <button
        type="button"
        aria-label="Share on LinkedIn"
        onClick={() =>
          share(
            `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`,
          )
        }
        className={base}
      >
        <LinkedInIcon className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Share on X"
        onClick={() =>
          share(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(window.location.href)}`,
          )
        }
        className={base}
      >
        <XIcon className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Share on WhatsApp"
        onClick={() =>
          share(
            `https://wa.me/?text=${encodeURIComponent(`${title} — ${window.location.href}`)}`,
          )
        }
        className={base}
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
