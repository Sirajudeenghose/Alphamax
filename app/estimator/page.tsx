import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PackageEstimator } from "@/components/ui/PackageEstimator";

export const metadata: Metadata = {
  title: "Event Scope Estimator | Alphamax",
  description:
    "Explore an indicative event scope and ballpark INR range for your wedding, reception, dance choreography, or corporate production in Kanchipuram and across Tamil Nadu.",
};

export default function EstimatorPage() {
  return (
    <main className="relative min-h-screen bg-black text-white print:bg-white print:text-black">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.08),transparent_68%)] print:hidden"
        aria-hidden="true"
      />

      {/* Page Intro */}
      <section className="relative px-5 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-32 print:pb-6 print:pt-4">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/90 sm:text-[11px] print:text-neutral-600">
            Interactive Concierge Tool
          </p>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="max-w-3xl text-4xl font-light leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl print:text-black">
              Estimate Your Event Scope
            </h1>
            <p className="max-w-md text-sm font-light leading-relaxed text-neutral-400 sm:text-base print:text-neutral-700">
              Select your celebration style, Tamil Nadu location, scale, and
              experiences to generate an indicative ballpark — ready to send
              straight to WhatsApp for a confirmed quote.
            </p>
          </div>
        </div>
      </section>

      {/* Estimator Canvas */}
      <section className="relative px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-7xl">
          <PackageEstimator />
        </div>
      </section>

      {/* Bottom cross-link to curated packages */}
      <section className="relative border-t border-white/10 bg-neutral-950/60 px-5 py-16 sm:px-8 sm:py-20 print:hidden">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-[10px] font-light uppercase tracking-[0.28em] text-neutral-500">
              Prefer Curated Tiers?
            </p>
            <h2 className="text-2xl font-light tracking-tight text-white sm:text-3xl">
              Compare packages side by side
            </h2>
          </div>
          <Link
            href="/packages"
            className="inline-flex min-h-[46px] shrink-0 items-center gap-2 border border-white/15 bg-white/[0.03] px-6 py-3 text-xs font-light uppercase tracking-[0.22em] text-neutral-200 transition-colors hover:border-amber-400/50 hover:text-amber-200"
          >
            View Packages
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
