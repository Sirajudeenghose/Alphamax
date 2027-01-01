import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { WorkShowcase } from "@/components/ui/WorkShowcase";
import { FEATURED_CLIENTS, MORE_CLIENTS } from "@/lib/clients";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Work & Reels | Alphamax — Dance & Event Management",
  description:
    "Explore featured wedding, pre-wedding, and choreography reels from Alphamax (@alphamax_company) in Kanchipuram and across Tamil Nadu.",
  openGraph: {
    title: "Work & Reels | Alphamax",
    description:
      "Playable event stories and signature productions across Kanchipuram, Pondicherry, and Tamil Nadu.",
    type: "website",
  },
};

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-24 sm:px-6 sm:pb-20 sm:pt-28">
        {/* Ambient amber wash */}
        <div
          className="pointer-events-none absolute left-1/3 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-500/[0.04] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.28em] text-neutral-400 transition-colors hover:text-amber-300 sm:text-[11px]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Home
          </Link>

          <header className="mb-12 mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8">
              <p className="mb-4 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                Portfolio & Reels · {CONTACT.address}
              </p>
              <h1 className="text-4xl font-light tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                Celebrations on Stage &amp; Film
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
                Real client moments across Kanchipuram, Pondicherry, and Tamil
                Nadu — from beach pre-wedding shoots to fog-lit reception
                choreography.
              </p>
            </div>
          </header>

          <WorkShowcase featured={FEATURED_CLIENTS} more={MORE_CLIENTS} />

          {/* Bottom Navigation Band */}
          <div className="mt-20 grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
            <Link
              href="/packages"
              className="group flex items-center justify-between bg-neutral-950 p-7 transition-colors hover:bg-neutral-900 sm:p-8"
            >
              <div>
                <p className="text-[10px] font-light uppercase tracking-[0.28em] text-neutral-500 sm:text-[11px]">
                  Compare Tiers
                </p>
                <p className="mt-2 text-xl font-light tracking-tight text-white transition-colors group-hover:text-amber-200 sm:text-2xl">
                  View Event Packages
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 text-neutral-500 transition-transform group-hover:translate-x-1 group-hover:text-amber-300"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/#contact"
              className="group flex items-center justify-between bg-neutral-950 p-7 transition-colors hover:bg-neutral-900 sm:p-8"
            >
              <div>
                <p className="text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/80 sm:text-[11px]">
                  Lock Your Date
                </p>
                <p className="mt-2 text-xl font-light tracking-tight text-white transition-colors group-hover:text-amber-200 sm:text-2xl">
                  Start Your Enquiry
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 text-amber-300/70 transition-transform group-hover:translate-x-1 group-hover:text-amber-300"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
