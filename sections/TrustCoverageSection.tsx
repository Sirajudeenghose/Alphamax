"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CalendarClock,
  Calculator,
  Heart,
  MapPin,
  Package,
  Play,
  Sparkles,
  Users,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CONTACT, buildQuickWhatsAppUrl } from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const SIGNATURE_PRODUCTIONS = [
  {
    index: "01",
    title: "Salcomp Pongal Festival",
    category: "Corporate & Cultural",
    detail: "Large-scale stage production, live choreography, and crowd energy.",
  },
  {
    index: "02",
    title: "Babu Cinemas Flashmob",
    category: "Public Activation",
    detail: "High-impact surprise performance engineered for viral audience recall.",
  },
  {
    index: "03",
    title: "Pondicherry Weddings",
    category: "Destination Celebrations",
    detail: "Grand entries, sangeet choreography, and end-to-end event direction.",
  },
  {
    index: "04",
    title: "Sri Lankan Weddings",
    category: "Cross-Cultural Productions",
    detail: "Refined multi-ceremony styling, stagecraft, and synchronized performances.",
  },
] as const;

const INSTAGRAM_STATS = [
  { value: "3.3K+", label: "Instagram Followers" },
  { value: "98+", label: "Posts & Reels" },
  { value: "39K+", label: "Likes on Top Reel" },
  { value: "All TN", label: "Service Coverage" },
] as const;

const EXPLORE_LINKS = [
  {
    href: "/packages",
    icon: Package,
    eyebrow: "Transparent Tiers",
    title: "Packages & 50K Gold Tier",
    description:
      "Compare curated wedding, reception, and celebration combos built around your scale.",
  },
  {
    href: "/estimator",
    icon: Calculator,
    eyebrow: "Plan Fast",
    title: "Interactive Scope Estimator",
    description:
      "Select your event format, services, and guest band to preview a tailored scope before calling.",
  },
  {
    href: "/about",
    icon: Users,
    eyebrow: "Our Crew",
    title: "Story & Team",
    description:
      "Meet Abdul Subhan and the dancers, coordinators, and stage specialists behind Alphamax.",
  },
  {
    href: "/services/weddings",
    icon: Heart,
    eyebrow: "Signature Vertical",
    title: "A-to-Z Wedding Events",
    description:
      "From grand entries and SFX to décor, sound, and choreography under one direction team.",
  },
] as const;

const COVERAGE_CITIES = [
  "Kanchipuram",
  "Chennai",
  "Pondicherry",
  "Chengalpattu",
  "Vellore",
  "Tambaram",
  "Trichy",
  "Coimbatore",
  "All Over TN",
] as const;

const KANCHIPURAM_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Kanchipuram%2C%20Tamil%20Nadu";

export function TrustCoverageSection() {
  const peakSeasonWhatsAppUrl = buildQuickWhatsAppUrl(
    `Hi ${CONTACT.brandName}! I'd like to check peak season / Muhurtham date availability or schedule a studio call.`
  );

  return (
    <section
      id="proof"
      className="relative bg-neutral-950 px-5 py-24 text-white sm:px-6 sm:py-32"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 900px" }}
    >
      {/* Top & ambient hairlines */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-1/4 top-24 h-72 w-72 rounded-full bg-amber-500/[0.04] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl space-y-24 sm:space-y-28">
        {/* Band 1: Verified Proof & Reel Reviews */}
        <div>
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                Verified Proof · Real Productions
              </p>
              <h2 className="text-3xl font-light tracking-tight text-white sm:text-4xl lg:text-5xl">
                Built on Live Stages,{" "}
                <span className="text-neutral-400">Not Stock Promises.</span>
              </h2>
            </div>

            <Link
              href="/work"
              className="group inline-flex w-fit items-center gap-2 border border-white/15 px-5 py-2.5 text-xs font-light uppercase tracking-[0.2em] text-white transition-colors hover:border-amber-400/60 hover:text-amber-300"
            >
              <span>View Portfolio</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* 4 Signature Productions */}
            <div className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:col-span-7">
              {SIGNATURE_PRODUCTIONS.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col justify-between bg-neutral-950 p-6 transition-colors hover:bg-neutral-900/70 sm:p-7"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <span className="text-[10px] font-light uppercase tracking-[0.28em] text-amber-400/80 sm:text-[11px]">
                        {item.category}
                      </span>
                      <span className="font-mono text-xs font-light text-neutral-600">
                        {item.index}
                      </span>
                    </div>
                    <h3 className="mb-2.5 text-xl font-light tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm font-light leading-relaxed text-neutral-400">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Real Video Reviews on Instagram */}
            <div className="flex flex-col justify-between border border-white/10 bg-black p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/90 sm:text-[11px]">
                    <Play className="h-3 w-3 fill-amber-300/80 text-amber-300" />
                    Reel Reviews
                  </span>
                  <InstagramIcon className="h-4 w-4 text-neutral-500" />
                </div>

                <h3 className="mb-3 text-2xl font-light tracking-tight text-white">
                  Watch real client reactions on {CONTACT.instagramHandle}
                </h3>
                <p className="text-sm font-light leading-relaxed text-neutral-400">
                  We don&apos;t publish scripted text quotes. Browse uncut
                  event recaps, crowd energy, and live client reactions directly
                  on our Instagram reels.
                </p>

                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-white/10 py-6">
                  {INSTAGRAM_STATS.map((stat) => (
                    <div key={stat.label}>
                      <dt className="text-[10px] font-light uppercase tracking-[0.22em] text-neutral-500">
                        {stat.label}
                      </dt>
                      <dd className="mt-1 text-2xl font-light tracking-tight text-amber-300">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("instagram_click", {
                    location: "trust_coverage_section",
                  })
                }
                className="group mt-7 inline-flex items-center justify-between border border-amber-400/35 bg-amber-400/[0.06] px-5 py-3.5 text-xs font-light uppercase tracking-[0.2em] text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-400/15"
              >
                <span className="inline-flex items-center gap-2.5">
                  <InstagramIcon className="h-4 w-4 text-amber-300" />
                  Watch Reels on Instagram
                </span>
                <ArrowUpRight className="h-4 w-4 text-amber-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Band 2: Explore Alphamax */}
        <div>
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
              Explore Alphamax
            </p>
            <h2 className="text-3xl font-light tracking-tight text-white sm:text-4xl">
              Plan every detail before our first call.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORE_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col justify-between border border-white/10 bg-black/60 p-6 transition-colors hover:border-amber-400/45 hover:bg-neutral-900/60"
                >
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <Icon className="h-5 w-5 text-amber-400/85" strokeWidth={1.5} />
                      <ArrowUpRight className="h-4 w-4 text-neutral-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-300" />
                    </div>
                    <p className="mb-2 text-[10px] font-light uppercase tracking-[0.28em] text-neutral-500">
                      {item.eyebrow}
                    </p>
                    <h3 className="mb-2.5 text-lg font-light tracking-tight text-white group-hover:text-amber-100">
                      {item.title}
                    </h3>
                    <p className="text-sm font-light leading-relaxed text-neutral-400">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Band 3: Service Coverage & Peak Season Note */}
        <div className="grid grid-cols-1 gap-6 border border-white/10 bg-black p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
          {/* Left: HQ + City Chips */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 border border-amber-400/30 bg-amber-400/[0.06] px-3 py-1 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300 sm:text-[11px]">
                <MapPin className="h-3 w-3" />
                Kanchipuram HQ
              </span>
              <a
                href={KANCHIPURAM_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-[11px] font-light text-neutral-400 underline-offset-4 transition-colors hover:text-amber-300 hover:underline"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <h2 className="mb-3 text-2xl font-light tracking-tight text-white sm:text-3xl">
              Across Kanchipuram, Chennai, Pondicherry &amp; all of Tamil Nadu.
            </h2>
            <p className="mb-6 max-w-xl text-sm font-light leading-relaxed text-neutral-400">
              Our production and dance crew travels wherever your celebration
              takes place — from intimate halls to full destination stages.
            </p>

            <ul className="flex flex-wrap gap-2" aria-label="Service coverage areas">
              {COVERAGE_CITIES.map((city) => (
                <li
                  key={city}
                  className={
                    city === "All Over TN"
                      ? "border border-amber-400/40 bg-amber-400/[0.08] px-3.5 py-1.5 text-xs font-light tracking-wide text-amber-200"
                      : "border border-white/10 bg-neutral-950 px-3.5 py-1.5 text-xs font-light tracking-wide text-neutral-300"
                  }
                >
                  {city}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Muhurtham / Peak Season Callout */}
          <div className="border-t border-white/10 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="mb-3 inline-flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/90 sm:text-[11px]">
              <CalendarClock className="h-3.5 w-3.5" />
              Muhurtham &amp; Peak Season
            </div>
            <p className="mb-2 text-lg font-light tracking-tight text-white">
              Prime wedding &amp; festival weekends fill up months ahead.
            </p>
            <p className="mb-6 text-sm font-light leading-relaxed text-neutral-400">
              Check availability early or schedule a studio call to lock your
              date with Abdul Subhan and our crew.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={peakSeasonWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    location: "peak_season_callout",
                  })
                }
                className="inline-flex items-center gap-2.5 border border-amber-400/50 bg-amber-400 px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-black transition-colors hover:bg-amber-300"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Check Availability</span>
              </a>

              <a
                href={CONTACT.phoneHref}
                onClick={() =>
                  trackEvent("phone_click", {
                    location: "peak_season_callout",
                  })
                }
                className="inline-flex items-center gap-2 border border-white/15 px-4 py-3 text-xs font-light tracking-wide text-neutral-200 transition-colors hover:border-white/35 hover:text-white"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>{CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
