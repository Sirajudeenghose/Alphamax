"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CONTACT, buildQuickWhatsAppUrl } from "@/lib/contact";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Work", href: "/work" },
  { label: "Packages", href: "/packages" },
  { label: "Estimator", href: "/estimator" },
  { label: "About", href: "/about" },
] as const;

const SERVICE_LINKS = [
  { label: "Weddings & Receptions", href: "/services/weddings" },
  { label: "Dance & Choreography", href: "/services/choreography" },
  { label: "Corporate & Festivals", href: "/services/corporate" },
  { label: "Book Your Event", href: "/#contact" },
] as const;

const COVERAGE_LOCATIONS = [
  "Kanchipuram HQ",
  "Chennai",
  "Pondicherry",
  "Chengalpattu",
  "Vellore",
  "Trichy",
  "Coimbatore & All TN",
] as const;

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

export function SiteFooter() {
  const pathname = usePathname() ?? "/";
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  if (isAdmin) return null;

  const quickWhatsAppUrl = buildQuickWhatsAppUrl();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-neutral-950 text-white">
      {/* Subtle ambient amber light */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/[0.06] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Grand finale CTA band */}
        <div className="border-b border-white/10 py-16 sm:py-24 lg:py-28">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="mb-4 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                Bookings Open Across Tamil Nadu
              </p>
              <h2 className="text-3xl font-light leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Let’s craft an unforgettable celebration
              </h2>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-400/60 bg-amber-400/15 px-7 py-3.5 text-[11px] font-light uppercase tracking-[0.24em] text-amber-200 transition-all duration-300 hover:border-amber-300 hover:bg-amber-400/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
              >
                <span>Book Your Date</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-[11px] font-light uppercase tracking-[0.24em] text-white transition-all duration-300 hover:border-amber-400/50 hover:bg-white/[0.06] hover:text-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
              >
                <WhatsAppIcon className="h-4 w-4 text-amber-300" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>
          </div>
        </div>

        {/* Multi-column editorial grid */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-16">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="group mb-5 inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
            >
              <span className="relative h-10 w-10 overflow-hidden rounded-full border border-white/15 bg-neutral-900 transition-colors group-hover:border-amber-400/50">
                <Image
                  src="/images/alphamax-logo.jpg"
                  alt="Alphamax logo"
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="text-sm font-light uppercase tracking-[0.28em] text-white transition-colors group-hover:text-amber-300">
                {CONTACT.brandName}
              </span>
            </Link>

            <p className="mb-6 max-w-sm text-sm font-light leading-relaxed text-neutral-400">
              Dance choreography, grand entries, décor, sound, and A-to-Z event
              management crafted in Kanchipuram for celebrations across Tamil
              Nadu.
            </p>

            <ul className="space-y-3 text-sm font-light text-neutral-300">
              <li>
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-amber-200"
                >
                  <Phone className="h-4 w-4 text-amber-300/80" />
                  <span>{CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-amber-200"
                >
                  <WhatsAppIcon className="h-4 w-4 text-amber-300/80" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-amber-200"
                >
                  <InstagramIcon className="h-4 w-4 text-amber-300/80" />
                  <span>{CONTACT.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Explore column */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="mb-5 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/80 sm:text-[11px]">
              Explore
            </h3>
            <ul className="space-y-3">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-light text-neutral-300 transition-colors hover:text-amber-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/80 sm:text-[11px]">
              Services
            </h3>
            <ul className="space-y-3">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-light text-neutral-300 transition-colors hover:text-amber-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coverage column */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/80 sm:text-[11px]">
              Coverage
            </h3>
            <ul className="space-y-2.5">
              {COVERAGE_LOCATIONS.map((location, index) => (
                <li
                  key={location}
                  className="flex items-center gap-2 text-sm font-light text-neutral-400"
                >
                  {index === 0 ? (
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-300/80" />
                  ) : (
                    <span
                      className="h-1 w-1 shrink-0 rounded-full bg-amber-400/50"
                      aria-hidden="true"
                    />
                  )}
                  <span className={index === 0 ? "text-neutral-200" : ""}>
                    {location}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pb-24 pt-7 text-xs font-light text-neutral-500 sm:flex-row sm:items-center sm:pb-7">
          <p>
            ©{" "}
            <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
            {CONTACT.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="transition-colors hover:text-amber-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-amber-200"
            >
              Terms & Booking Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
