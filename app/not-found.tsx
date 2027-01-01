import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildQuickWhatsAppUrl } from "@/lib/contact";

export default function NotFound() {
  const quickWhatsAppUrl = buildQuickWhatsAppUrl(
    "Hi Alphamax! I couldn't find the page I was looking for on your website and would like help with event bookings."
  );

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-black px-5 py-28 text-white sm:px-6">
      {/* Ambient editorial glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/[0.06] blur-3xl sm:h-[34rem] sm:w-[34rem]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-3xl text-center">
        <p className="mb-6 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
          Page Not Found · Lost Cue
        </p>

        <h1 className="select-none text-[6.5rem] font-light leading-none tracking-tight text-white/95 sm:text-[10rem] lg:text-[12.5rem]">
          4<span className="text-amber-300/90">0</span>4
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
          This stage appears to be empty. The page you requested may have moved,
          been renamed, or never existed.
        </p>

        <div className="mx-auto mt-10 flex max-w-md flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-400/55 bg-amber-400/15 px-6 py-3.5 text-[11px] font-light uppercase tracking-[0.24em] text-amber-200 transition-all duration-300 hover:border-amber-300 hover:bg-amber-400/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back Home</span>
          </Link>

          <Link
            href="/work"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-[11px] font-light uppercase tracking-[0.24em] text-white transition-all duration-300 hover:border-amber-400/45 hover:text-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
          >
            <span>Explore Work</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <Link
            href="/packages"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-[11px] font-light uppercase tracking-[0.24em] text-white transition-all duration-300 hover:border-amber-400/45 hover:text-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
          >
            <span>Packages</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-transparent px-6 py-3.5 text-[11px] font-light uppercase tracking-[0.24em] text-neutral-300 transition-all duration-300 hover:border-amber-400/45 hover:text-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
          >
            <WhatsAppIcon className="h-4 w-4 text-amber-300" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </main>
  );
}
