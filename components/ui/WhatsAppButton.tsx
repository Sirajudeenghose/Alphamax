"use client";

import { usePathname } from "next/navigation";
import { buildQuickWhatsAppUrl } from "@/lib/contact";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  const isEstimator = pathname?.startsWith("/estimator") ?? false;

  const href = buildQuickWhatsAppUrl();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Alphamax on WhatsApp"
      onClick={() =>
        trackEvent("whatsapp_click", { location: "floating_button" })
      }
      className={`group fixed bottom-5 right-5 z-40 items-center gap-2.5 rounded-full border border-amber-400/35 bg-neutral-950/85 p-3.5 text-amber-300 shadow-[0_8px_32px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-300 hover:border-amber-400/70 hover:bg-amber-400/15 hover:text-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-400/50 sm:bottom-7 sm:right-7 sm:px-5 sm:py-3 ${
        isEstimator ? "hidden lg:inline-flex" : "inline-flex"
      }`}
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span
          className="absolute inset-0 rounded-full bg-amber-400/30 motion-safe:animate-ping"
          style={{ animationDuration: "3.2s" }}
          aria-hidden="true"
        />
        <WhatsAppIcon className="relative h-5 w-5" />
      </span>
      <span className="hidden text-[11px] font-light uppercase tracking-[0.22em] text-white/90 transition-colors group-hover:text-amber-200 sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
