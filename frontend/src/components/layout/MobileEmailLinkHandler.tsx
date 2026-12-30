"use client";

import { useEffect } from "react";
import { site } from "@/data/site";

function isMobileDevice() {
  const ua = navigator.userAgent || "";
  if (/Android|iPhone|iPad|iPod|IEMobile|Opera Mini|Mobile/i.test(ua)) {
    return true;
  }
  return (
    window.matchMedia("(pointer: coarse)").matches && window.innerWidth < 1024
  );
}

/**
 * Email links point to Gmail web compose so desktop visitors always have a
 * working compose window. On phones, sending the tap to `mailto:` hands off
 * to the native mail app (Gmail where it is the default handler) instead of
 * opening Gmail inside the mobile browser.
 */
export function MobileEmailLinkHandler() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>(
        'a[href^="https://mail.google.com/mail/"]',
      );
      if (!anchor || !isMobileDevice()) return;

      let to: string = site.email;
      let subject = "Enquiry - The RAS";

      try {
        const url = new URL(anchor.href);
        to = url.searchParams.get("to") || to;
        subject = url.searchParams.get("su") || subject;
      } catch {
        // Fall back to the site defaults if the href cannot be parsed.
      }

      event.preventDefault();
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(
        subject,
      )}`;
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
