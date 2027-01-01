import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CONTACT, buildWhatsAppUrl } from "@/lib/contact";
import {
  COMPARISON_ROWS,
  CUSTOM_SERVICES_LIST,
  PACKAGES,
  type ComparisonValue,
} from "@/lib/packages";

export const metadata: Metadata = {
  title: "Packages & Scope | Alphamax",
  description:
    "Compare Alphamax event management and dance choreography packages in Kanchipuram and across Tamil Nadu — including the featured 50K Gold Package and Signature A-to-Z Weddings.",
};

function renderComparisonCell(value: ComparisonValue, featured?: boolean) {
  if (value === true) {
    return (
      <span
        className={`inline-flex h-6 w-6 items-center justify-center rounded-full border ${
          featured
            ? "border-amber-400/50 bg-amber-400/15 text-amber-300"
            : "border-white/15 bg-white/[0.04] text-neutral-200"
        }`}
        aria-label="Included"
      >
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span
        className="inline-flex h-6 w-6 items-center justify-center text-neutral-700"
        aria-label="Not included by default"
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    );
  }
  return (
    <span
      className={`text-xs font-light tracking-wide ${
        featured ? "text-amber-200/95" : "text-neutral-300"
      }`}
    >
      {value}
    </span>
  );
}

const GUIDE_WHATSAPP_URL = buildWhatsAppUrl(
  `Hi ${CONTACT.brandName}! Could you send me your full package guide / brochure on WhatsApp? I'd love to explore options and current availability for my event.`
);

export default function PackagesPage() {
  const categories = Array.from(new Set(COMPARISON_ROWS.map((r) => r.category)));

  return (
    <main className="relative min-h-screen bg-black text-white">
      {/* Subtle ambient background accents */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.08),transparent_68%)]"
        aria-hidden="true"
      />

      {/* Hero intro */}
      <section className="relative px-5 pb-14 pt-28 sm:px-8 sm:pb-20 sm:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/90 sm:text-[11px]">
            Packages &amp; Scope
          </p>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="max-w-3xl text-4xl font-light leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Curated for Every Scale of Celebration
            </h1>
            <p className="max-w-md text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
              Think of each tier as a creative starting point — not a rigid
              checklist. Every celebration is shaped around your venue, date,
              and energy across Kanchipuram and Tamil Nadu.
            </p>
          </div>
        </div>
      </section>

      {/* Tier cards */}
      <section className="relative px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {PACKAGES.map((pkg) => {
              const whatsappUrl = buildWhatsAppUrl(pkg.whatsappMessage);
              const isFeatured = Boolean(pkg.featured);

              return (
                <article
                  key={pkg.id}
                  className={`group relative flex flex-col justify-between border p-6 transition-colors duration-300 sm:p-7 ${
                    isFeatured
                      ? "border-amber-400/50 bg-gradient-to-b from-amber-500/[0.08] via-neutral-950 to-neutral-950 shadow-[0_0_50px_-15px_rgba(245,158,11,0.22)]"
                      : "border-white/10 bg-neutral-950/90 hover:border-white/25"
                  }`}
                >
                  {isFeatured && (
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent"
                      aria-hidden="true"
                    />
                  )}

                  <div>
                    {/* Index + badge */}
                    <div className="mb-6 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-light tracking-[0.2em] text-neutral-500">
                        {pkg.indexLabel}
                      </span>
                      {pkg.badge && (
                        <span className="inline-flex items-center gap-1.5 border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 text-[10px] font-light uppercase tracking-[0.22em] text-amber-300">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          {pkg.badge}
                        </span>
                      )}
                    </div>

                    <h2 className="text-2xl font-light tracking-tight text-white">
                      {pkg.name}
                    </h2>
                    <p className="mt-3 text-sm font-light leading-relaxed text-neutral-400">
                      {pkg.tagline}
                    </p>

                    {/* Starting tier / quote framing */}
                    <div className="my-6 border-y border-white/10 py-4">
                      <p
                        className={`text-base font-light tracking-tight ${
                          isFeatured ? "text-amber-300" : "text-white"
                        }`}
                      >
                        {pkg.priceLabel}
                      </p>
                      <p className="mt-1 text-[11px] font-light leading-relaxed text-neutral-500">
                        {pkg.priceNote}
                      </p>
                    </div>

                    <p className="mb-3 text-[10px] font-light uppercase tracking-[0.26em] text-neutral-500">
                      {pkg.unlocksHeadline}
                    </p>
                    <ul className="space-y-2.5">
                      {pkg.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs font-light leading-relaxed text-neutral-300 sm:text-[13px]"
                        >
                          <Check
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              isFeatured
                                ? "text-amber-400"
                                : "text-amber-400/75"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 text-[11px] font-light leading-relaxed text-neutral-500">
                      <span className="text-neutral-400">Ideal for:</span>{" "}
                      {pkg.idealFor}
                    </p>
                  </div>

                  <div className="mt-8 pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-4 py-3 text-center text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                        isFeatured
                          ? "bg-amber-400 text-neutral-950 hover:bg-amber-300"
                          : "border border-white/15 bg-white/[0.03] text-neutral-100 hover:border-amber-400/50 hover:bg-amber-400/[0.08] hover:text-amber-200"
                      }`}
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>{pkg.ctaLabel}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Estimator bridge banner */}
      <section className="relative px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="relative flex flex-col items-start justify-between gap-6 border border-white/10 bg-neutral-950 p-7 sm:flex-row sm:items-center sm:p-10">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-amber-400/70 to-transparent"
              aria-hidden="true"
            />
            <div>
              <p className="mb-2 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/90 sm:text-[11px]">
                Interactive Concierge Tool
              </p>
              <h2 className="text-2xl font-light tracking-tight text-white sm:text-3xl">
                Want to shape your own event scope?
              </h2>
              <p className="mt-2 max-w-xl text-sm font-light leading-relaxed text-neutral-400">
                Select your city, event scale, days, and add-ons to see an
                indicative ballpark range — then send it straight to WhatsApp.
              </p>
            </div>
            <Link
              href="/estimator"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 border border-amber-400/55 bg-amber-400/10 px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-amber-200 transition-colors hover:bg-amber-400 hover:text-neutral-950"
            >
              Open Scope Estimator
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="relative border-t border-white/10 bg-neutral-950/60 px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                Side-by-Side Comparison
              </p>
              <h2 className="text-3xl font-light tracking-tight text-white sm:text-4xl">
                Deliverables Across Tiers
              </h2>
            </div>
            <p className="text-xs font-light text-neutral-500">
              Swipe horizontally on mobile to compare all four tiers.
            </p>
          </div>

          <div className="overflow-x-auto border border-white/10 bg-black">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/10 bg-neutral-950">
                  <th
                    scope="col"
                    className="sticky left-0 z-10 w-[34%] bg-neutral-950 px-5 py-5 text-[10px] font-light uppercase tracking-[0.26em] text-neutral-500"
                  >
                    Capability
                  </th>
                  {PACKAGES.map((pkg) => (
                    <th
                      key={pkg.id}
                      scope="col"
                      className={`px-4 py-5 text-center ${
                        pkg.featured
                          ? "bg-amber-500/[0.06] text-amber-300"
                          : "text-white"
                      }`}
                    >
                      <span className="block text-sm font-light tracking-tight">
                        {pkg.shortName}
                      </span>
                      {pkg.featured && (
                        <span className="mt-1 inline-block text-[9px] font-light uppercase tracking-[0.24em] text-amber-400/80">
                          Most Enquired
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              {categories.map((category) => {
                const rows = COMPARISON_ROWS.filter(
                  (row) => row.category === category
                );
                return (
                  <tbody key={category}>
                    <tr className="border-b border-white/10 bg-white/[0.02]">
                      <th
                        colSpan={PACKAGES.length + 1}
                        scope="colgroup"
                        className="sticky left-0 px-5 py-3 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/80"
                      >
                        {category}
                      </th>
                    </tr>
                    {rows.map((row) => (
                      <tr
                        key={row.label}
                        className="border-b border-white/5 transition-colors hover:bg-white/[0.02]"
                      >
                        <th
                          scope="row"
                          className="sticky left-0 z-10 bg-black px-5 py-4 text-xs font-light leading-relaxed text-neutral-300 sm:text-sm"
                        >
                          {row.label}
                        </th>
                        {PACKAGES.map((pkg) => (
                          <td
                            key={pkg.id}
                            className={`px-4 py-4 text-center ${
                              pkg.featured ? "bg-amber-500/[0.03]" : ""
                            }`}
                          >
                            {renderComparisonCell(
                              row.values[pkg.id],
                              pkg.featured
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                );
              })}
            </table>
          </div>
        </div>
      </section>

      {/* Customization & Add-ons note */}
      <section className="relative border-t border-white/10 px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                Mix &amp; Customize
              </p>
              <h2 className="text-3xl font-light tracking-tight text-white sm:text-4xl">
                Add-Ons Built Around Your Vision
              </h2>
              <p className="mt-4 text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
                No two weddings, receptions, or cultural showcases share the
                same rhythm. Every Alphamax service can be paired with any tier
                once we review your venue and date.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
                {CUSTOM_SERVICES_LIST.map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-3 bg-neutral-950 px-5 py-4 text-xs font-light leading-relaxed text-neutral-200 sm:text-sm"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                      aria-hidden="true"
                    />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs font-light leading-relaxed text-neutral-500">
                Note: Our reels have featured tiers including the 50K Gold
                Package. Final inclusions and pricing depend on venue, travel
                distance, event duration, and custom requirements — contact us
                on WhatsApp for current details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Lead Magnet Band */}
      <section className="relative border-t border-white/10 bg-gradient-to-b from-neutral-950 to-black px-5 py-20 sm:px-8 sm:py-28">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/[0.06] blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/90 sm:text-[11px]">
            Direct Concierge · Brochure on Demand
          </p>
          <h2 className="text-3xl font-light tracking-tight text-white sm:text-5xl">
            Get Our Full Package Guide on WhatsApp
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
            Receive current tier inclusions, sample formats, and date
            availability directly from Abdul Subhan &amp; the Alphamax crew — no
            forms, no waiting.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={GUIDE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 bg-amber-400 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-neutral-950 transition-colors hover:bg-amber-300 sm:w-auto"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Send Guide on WhatsApp
            </a>
            <Link
              href="/estimator"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 border border-white/15 bg-white/[0.03] px-6 py-3.5 text-xs font-light uppercase tracking-[0.22em] text-neutral-200 transition-colors hover:border-amber-400/50 hover:text-amber-200 sm:w-auto"
            >
              Try Scope Estimator
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-6 text-xs font-light text-neutral-500">
            Prefer a detailed brief?{" "}
            <Link
              href="/#contact"
              className="text-neutral-300 underline decoration-white/25 underline-offset-4 transition-colors hover:text-amber-300 hover:decoration-amber-400/60"
            >
              Use our event enquiry form
            </Link>{" "}
            or call{" "}
            <a
              href={CONTACT.phoneHref}
              className="text-neutral-300 transition-colors hover:text-amber-300"
            >
              {CONTACT.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
