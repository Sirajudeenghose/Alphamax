"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Film } from "lucide-react";
import { ClientVideoCards } from "@/components/ui/ClientVideoCards";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { ClientStory } from "@/lib/clients";
import { CONTACT, buildQuickWhatsAppUrl } from "@/lib/contact";
import { FEATURED_PRODUCTIONS } from "@/lib/services-data";

type FilterCategory =
  | "All"
  | "Weddings"
  | "Pre-Wedding"
  | "Choreography"
  | "Upcoming Slots";

const FILTER_ORDER: readonly FilterCategory[] = [
  "All",
  "Weddings",
  "Pre-Wedding",
  "Choreography",
  "Upcoming Slots",
];

function getStoryCategory(story: ClientStory): Exclude<FilterCategory, "All"> {
  const detail = story.detail.toLowerCase();
  if (detail.includes("pre-wedding") || detail.includes("prewedding")) {
    return "Pre-Wedding";
  }
  if (detail.includes("choreography") || detail.includes("dance")) {
    return "Choreography";
  }
  if (detail.includes("wedding")) {
    return "Weddings";
  }
  return "Upcoming Slots";
}

interface WorkShowcaseProps {
  featured: ClientStory[];
  more: ClientStory[];
}

export function WorkShowcase({ featured, more }: WorkShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");

  const counts = useMemo(() => {
    const map: Record<FilterCategory, number> = {
      All: featured.length + more.length,
      Weddings: 0,
      "Pre-Wedding": 0,
      Choreography: 0,
      "Upcoming Slots": 0,
    };

    for (const story of [...featured, ...more]) {
      map[getStoryCategory(story)] += 1;
    }

    return map;
  }, [featured, more]);

  const filteredFeatured = useMemo(() => {
    if (activeFilter === "All") return featured;
    if (activeFilter === "Upcoming Slots") return [];
    return featured.filter((story) => getStoryCategory(story) === activeFilter);
  }, [activeFilter, featured]);

  const showUpcomingSlots =
    activeFilter === "All" || activeFilter === "Upcoming Slots";

  const whatsappUrl = buildQuickWhatsAppUrl(
    "Hi Alphamax! I just saw your portfolio reels and would like to check availability for my event."
  );

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter client stories by category"
        className="flex flex-wrap gap-2 border-y border-white/10 py-4"
      >
        {FILTER_ORDER.map((category) => {
          const isActive = activeFilter === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(category)}
              className={`inline-flex items-center gap-2 border px-3.5 py-2 text-[10px] font-light uppercase tracking-[0.22em] transition-colors sm:px-4 sm:text-[11px] ${
                isActive
                  ? "border-amber-400/60 bg-amber-400/10 text-amber-200"
                  : "border-white/10 bg-neutral-950/60 text-neutral-400 hover:border-white/30 hover:text-white"
              }`}
            >
              <span>{category}</span>
              <span
                className={`text-[10px] tabular-nums ${
                  isActive ? "text-amber-300/90" : "text-neutral-500"
                }`}
              >
                {counts[category]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Featured Client Stories */}
      {filteredFeatured.length > 0 && (
        <section aria-labelledby="featured-stories-heading">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                Featured Client Stories
              </p>
              <h2
                id="featured-stories-heading"
                className="text-2xl font-light tracking-tight text-white sm:text-3xl md:text-4xl"
              >
                Playable Event Reels
              </h2>
            </div>
            <p className="max-w-sm text-xs font-light leading-relaxed text-neutral-400 sm:text-right sm:text-sm">
              Tap any card to open the interactive frame-accurate reel preview.
            </p>
          </div>

          <ClientVideoCards
            stories={filteredFeatured}
            className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start md:gap-8"
            itemClassNames={
              filteredFeatured.length >= 3
                ? [
                    "w-full md:col-span-7",
                    "w-full sm:w-5/6 sm:justify-self-end md:col-span-5 md:mt-16 md:w-full",
                    "w-full md:col-span-8 md:col-start-3 md:mt-4 md:w-full",
                  ]
                : filteredFeatured.length === 2
                  ? ["w-full md:col-span-6", "w-full md:col-span-6"]
                  : ["w-full md:col-span-8"]
            }
          />
        </section>
      )}

      {/* Honest Upcoming Portfolio Slots Band */}
      {showUpcomingSlots && more.length > 0 && (
        <section
          aria-labelledby="more-slots-heading"
          className="border-t border-white/10 pt-16 sm:pt-20"
        >
          <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 lg:flex-row lg:items-end">
            <div>
              <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-neutral-400 sm:text-[11px]">
                More Portfolio Slots
              </p>
              <h2
                id="more-slots-heading"
                className="text-2xl font-light tracking-tight text-white sm:text-3xl md:text-4xl"
              >
                Next Reels Loading In
              </h2>
              <p className="mt-3 max-w-xl text-xs font-light leading-relaxed text-neutral-300 sm:text-sm">
                Live reel uploads coming soon — watch our latest 98+ reels on{" "}
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-300/90 underline underline-offset-4 transition-colors hover:text-amber-200"
                >
                  {CONTACT.instagramHandle}
                </a>
                .
              </p>
            </div>
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-2 border border-white/20 px-5 py-3 text-[11px] font-light uppercase tracking-[0.24em] text-white transition-colors hover:border-amber-400/50 hover:text-amber-200"
            >
              Watch on Instagram
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
            {more.map((slot, index) => (
              <a
                key={slot.id}
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border border-white/10 bg-neutral-950/60 transition-colors hover:border-amber-400/40"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">
                  <Image
                    src={slot.poster}
                    alt={`Upcoming reel preview ${index + 1}`}
                    fill
                    sizes="(min-width: 640px) 33vw, 92vw"
                    className="object-cover opacity-50 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-75"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 p-4 text-center">
                    <Film
                      className="mb-2 h-5 w-5 text-amber-300/80"
                      aria-hidden="true"
                    />
                    <span className="text-[10px] font-light uppercase tracking-[0.28em] text-white/90">
                      Coming Soon
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 px-4 py-3.5">
                  <div>
                    <p className="text-xs font-light tracking-wide text-white sm:text-sm">
                      Reel Slot {String(featured.length + index + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-0.5 text-[10px] font-light uppercase tracking-[0.2em] text-neutral-500">
                      Full reel on {CONTACT.instagramHandle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-neutral-500 transition-colors group-hover:text-amber-300"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Signature Productions Strip */}
      <section
        aria-labelledby="signature-productions-heading"
        className="border-t border-white/10 pt-16 sm:pt-20"
      >
        <div className="mb-8 sm:mb-10">
          <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
            Signature Productions
          </p>
          <h2
            id="signature-productions-heading"
            className="text-2xl font-light tracking-tight text-white sm:text-3xl md:text-4xl"
          >
            Moments Across Tamil Nadu & Beyond
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_PRODUCTIONS.map((production) => (
            <Link
              key={production.id}
              href={`/services/${production.serviceSlug}`}
              className="group flex flex-col justify-between bg-neutral-950 p-6 transition-colors hover:bg-neutral-900/90"
            >
              <div>
                <p className="text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/80">
                  {production.category}
                </p>
                <h3 className="mt-3 text-lg font-light tracking-tight text-white transition-colors group-hover:text-amber-200">
                  {production.title}
                </h3>
                <p className="mt-1 text-[11px] font-light text-neutral-500">
                  {production.location}
                </p>
                <p className="mt-4 text-xs font-light leading-relaxed text-neutral-400">
                  {production.description}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[10px] font-light uppercase tracking-[0.24em] text-neutral-300 transition-colors group-hover:text-amber-300">
                Explore service
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Direct Instagram & WhatsApp CTA Band */}
      <section className="relative overflow-hidden border border-white/10 bg-neutral-950 px-6 py-10 sm:px-10 sm:py-12">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-500/[0.06] blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
              3.3K+ Followers · 98+ Reels · 39K+ Likes on Top Reel
            </p>
            <h2 className="mt-3 text-2xl font-light tracking-tight text-white sm:text-3xl">
              Want to see your celebration on this wall?
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-white px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.24em] text-neutral-950 transition-colors hover:bg-amber-200"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Book on WhatsApp
            </a>
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/20 px-6 py-3.5 text-[11px] font-light uppercase tracking-[0.24em] text-white transition-colors hover:border-amber-400/50 hover:text-amber-200"
            >
              {CONTACT.instagramHandle}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
