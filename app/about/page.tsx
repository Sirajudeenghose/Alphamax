import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CONTACT, buildQuickWhatsAppUrl } from "@/lib/contact";
import {
  BRAND_STATS,
  FEATURED_PRODUCTIONS,
  LEADER_PROFILE,
  SERVICES_DATA,
  SERVICE_SLUGS,
  TN_COVERAGE_CITIES,
} from "@/lib/services-data";

export const metadata: Metadata = {
  title: "About Alphamax | Abdul Subhan & Event Management Crew",
  description:
    "Meet Alphamax (@alphamax_company) — Dance & Event Management in Kanchipuram led by C.E.O and choreographer Abdul Subhan (@subhan_iam_), serving weddings and corporate shows across Tamil Nadu.",
  openGraph: {
    title: "About Alphamax | Kanchipuram, Tamil Nadu",
    description:
      "A-to-Z wedding events, dance choreography, elite DJ systems, and corporate festivals led by Abdul Subhan.",
    type: "website",
  },
};

export default function AboutPage() {
  const whatsappUrl = buildQuickWhatsAppUrl(
    "Hi Alphamax! I'd love to speak with Abdul Subhan and the team about an upcoming event."
  );

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-24 sm:px-6 sm:pb-20 sm:pt-28">
        {/* Ambient amber glow */}
        <div
          className="pointer-events-none absolute left-1/4 top-12 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-500/[0.04] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative space-y-20 sm:space-y-28">
          {/* Editorial Hero & Brand Story */}
          <section>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.28em] text-neutral-400 transition-colors hover:text-amber-300 sm:text-[11px]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Home
            </Link>

            <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
              <div className="lg:col-span-7">
                <p className="mb-4 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                  Our Story · {CONTACT.address}
                </p>
                <h1 className="text-4xl font-light tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                  Built on Movement, Stagecraft &amp; Trust
                </h1>
                <div className="mt-8 space-y-5 text-sm font-light leading-relaxed text-neutral-300 sm:text-base">
                  <p>
                    Alphamax is a dance and event management crew rooted in
                    Kanchipuram, Tamil Nadu. What drives every celebration we
                    take on is simple: a room should feel alive — timed like
                    cinema, backed by dependable production, and deeply personal
                    to the people on stage.
                  </p>
                  <p>
                    Led by C.E.O and choreographer{" "}
                    <span className="text-white">{LEADER_PROFILE.name}</span>{" "}
                    alongside our dedicated dance, DJ, SFX, and camera teams, we
                    handle celebrations A to Z — from traditional Tamil weddings
                    and Pondicherry pre-wedding shoots to high-energy corporate
                    festivals and public flashmobs.
                  </p>
                </div>
              </div>

              {/* Leadership & Logo Card */}
              <aside className="border border-white/10 bg-neutral-950 p-7 sm:p-8 lg:col-span-5">
                <div className="flex items-center gap-5 border-b border-white/10 pb-6">
                  <Image
                    src="/images/alphamax-logo.jpg"
                    alt="Alphamax official emblem"
                    width={84}
                    height={84}
                    className="h-20 w-20 shrink-0 rounded-full border border-white/15 object-cover"
                  />
                  <div>
                    <p className="text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85">
                      Leadership
                    </p>
                    <h2 className="mt-1.5 text-2xl font-light tracking-tight text-white">
                      {LEADER_PROFILE.name}
                    </h2>
                    <p className="mt-0.5 text-xs font-light text-neutral-400">
                      {LEADER_PROFILE.role}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 space-y-4 text-xs font-light sm:text-sm">
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3.5">
                    <dt className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">
                      Choreographer
                    </dt>
                    <dd>
                      <a
                        href={LEADER_PROFILE.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-amber-300/90 transition-colors hover:text-amber-200"
                      >
                        {LEADER_PROFILE.handle}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3.5">
                    <dt className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">
                      Company
                    </dt>
                    <dd>
                      <a
                        href={CONTACT.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-white transition-colors hover:text-amber-200"
                      >
                        {CONTACT.instagramHandle}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3.5">
                    <dt className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">
                      Direct Line
                    </dt>
                    <dd>
                      <a
                        href={CONTACT.phoneHref}
                        className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-amber-200"
                      >
                        <Phone className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
                        {CONTACT.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">
                      Home Base
                    </dt>
                    <dd className="inline-flex items-center gap-1.5 text-right text-neutral-300">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400/80" aria-hidden="true" />
                      Kanchipuram, TN
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </section>

          {/* Verified Stats Strip */}
          <section
            aria-label="Alphamax verified highlights"
            className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 md:grid-cols-4"
          >
            {BRAND_STATS.map((stat) => (
              <div key={stat.label} className="bg-neutral-950 px-6 py-8 text-center">
                <p className="text-3xl font-light tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-[10px] font-light uppercase tracking-[0.24em] text-neutral-400 sm:text-[11px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </section>

          {/* Core Disciplines */}
          <section aria-labelledby="disciplines-heading">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                  Core Disciplines
                </p>
                <h2
                  id="disciplines-heading"
                  className="text-2xl font-light tracking-tight text-white sm:text-4xl"
                >
                  Three Pillars, One Production Crew
                </h2>
              </div>
              <Link
                href="/packages"
                className="inline-flex w-fit items-center gap-2 text-[10px] font-light uppercase tracking-[0.26em] text-neutral-300 transition-colors hover:text-amber-300 sm:text-[11px]"
              >
                Explore packages
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 md:grid-cols-3">
              {SERVICE_SLUGS.map((slug, index) => {
                const service = SERVICES_DATA[slug];
                return (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group flex flex-col justify-between bg-neutral-950 p-7 transition-colors hover:bg-neutral-900 sm:p-8"
                  >
                    <div>
                      <p className="text-[10px] font-light uppercase tracking-[0.28em] text-neutral-500">
                        {String(index + 1).padStart(2, "0")} · {service.navLabel}
                      </p>
                      <h3 className="mt-4 text-2xl font-light tracking-tight text-white transition-colors group-hover:text-amber-200">
                        {service.title}
                      </h3>
                      <p className="mt-4 text-xs font-light leading-relaxed text-neutral-400 sm:text-sm">
                        {service.subtitle}
                      </p>
                    </div>
                    <span className="mt-8 inline-flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.24em] text-amber-300/85">
                      View details
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Featured Productions Case-Study Cards */}
          <section aria-labelledby="productions-heading">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                  Featured Productions
                </p>
                <h2
                  id="productions-heading"
                  className="text-2xl font-light tracking-tight text-white sm:text-4xl"
                >
                  Selected Event Highlights
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex w-fit items-center gap-2 text-[10px] font-light uppercase tracking-[0.26em] text-neutral-300 transition-colors hover:text-amber-300 sm:text-[11px]"
              >
                Watch client reels
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FEATURED_PRODUCTIONS.map((production) => (
                <article
                  key={production.id}
                  className="flex flex-col justify-between border border-white/10 bg-neutral-950 p-7 transition-colors hover:border-amber-400/35 sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85">
                        {production.category}
                      </p>
                      <span className="text-[10px] font-light uppercase tracking-[0.2em] text-neutral-500">
                        {production.location}
                      </span>
                    </div>
                    <h3 className="mt-4 text-2xl font-light tracking-tight text-white">
                      {production.title}
                    </h3>
                    <p className="mt-3 text-sm font-light leading-relaxed text-neutral-400">
                      {production.description}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <Link
                      href={`/services/${production.serviceSlug}`}
                      className="inline-flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.24em] text-neutral-300 transition-colors hover:text-amber-300"
                    >
                      Related service
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Tamil Nadu Service Coverage Grid */}
          <section aria-labelledby="coverage-heading">
            <div className="mb-10">
              <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                Service Coverage
              </p>
              <h2
                id="coverage-heading"
                className="text-2xl font-light tracking-tight text-white sm:text-4xl"
              >
                Based in Kanchipuram, Travelling Across Tamil Nadu
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-4">
              {TN_COVERAGE_CITIES.map((city) => (
                <div key={city.name} className="bg-neutral-950 p-5 sm:p-6">
                  <p className="text-base font-light tracking-tight text-white sm:text-lg">
                    {city.name}
                  </p>
                  <p className="mt-1 text-[10px] font-light uppercase tracking-[0.2em] text-neutral-500">
                    {city.note}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Direct Booking CTA */}
          <section className="relative overflow-hidden border border-white/10 bg-neutral-950 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-amber-500/[0.06] blur-3xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                Direct Booking · {CONTACT.brandName}
              </p>
              <h2 className="mt-4 text-3xl font-light tracking-tight text-white sm:text-4xl md:text-5xl">
                Ready to Plan Your Celebration?
              </h2>
              <p className="mt-4 text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
                Reach out directly on WhatsApp or send your enquiry online to
                check date availability with Abdul Subhan and our crew.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 bg-white px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-neutral-950 transition-colors hover:bg-amber-200 sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <Link
                  href="/#contact"
                  className="inline-flex w-full items-center justify-center gap-2 border border-white/20 px-7 py-4 text-[11px] font-light uppercase tracking-[0.24em] text-white transition-colors hover:border-amber-400/50 hover:text-amber-200 sm:w-auto"
                >
                  Open Enquiry Form
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
