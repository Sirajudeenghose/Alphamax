"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CONTACT, buildQuickWhatsAppUrl } from "@/lib/contact";

const NAV_LINKS = [
  { label: "Services", href: "/#services", matchPrefix: "/services" },
  { label: "Work", href: "/work", matchPrefix: "/work" },
  { label: "Packages", href: "/packages", matchPrefix: "/packages" },
  { label: "Estimator", href: "/estimator", matchPrefix: "/estimator" },
  { label: "About", href: "/about", matchPrefix: "/about" },
] as const;

const MOBILE_SUB_SERVICES = [
  { label: "Weddings & Receptions", href: "/services/weddings" },
  { label: "Dance & Choreography", href: "/services/choreography" },
  { label: "Corporate & Festivals", href: "/services/corporate" },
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

function isLinkActive(pathname: string, matchPrefix: string): boolean {
  if (matchPrefix === "/") return pathname === "/";
  return pathname === matchPrefix || pathname.startsWith(`${matchPrefix}/`);
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  // Store the pathname the menu was opened on so route changes close it without an effect setState.
  const [menuState, setMenuState] = useState<{ open: boolean; path: string }>({
    open: false,
    path: pathname,
  });

  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  const menuOpen = menuState.open && menuState.path === pathname;
  const quickWhatsAppUrl = buildQuickWhatsAppUrl();

  const closeMenu = () => setMenuState((prev) => ({ ...prev, open: false }));
  const toggleMenu = () =>
    setMenuState((prev) => {
      const currentlyOpen = prev.open && prev.path === pathname;
      return { open: !currentlyOpen, path: pathname };
    });

  useEffect(() => {
    if (isAdmin) return;
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isAdmin]);

  useEffect(() => {
    if (!menuOpen || isAdmin) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuState((prev) => ({ ...prev, open: false }));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, isAdmin]);

  if (isAdmin) return null;

  const headerChrome = scrolled
    ? "border-b border-white/10 bg-neutral-950/85 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
    : "border-b border-transparent bg-gradient-to-b from-black/70 via-black/25 to-transparent";

  const overlayContent = (
    <div className="flex h-full flex-col justify-between overflow-y-auto px-5 pb-10 pt-5 sm:px-8 sm:pb-12">
      {/* Overlay top bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-5">
        <Link
          href="/"
          onClick={closeMenu}
          className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
        >
          <span className="relative h-9 w-9 overflow-hidden rounded-full border border-white/15 bg-neutral-900">
            <Image
              src="/images/alphamax-logo.jpg"
              alt="Alphamax logo"
              width={36}
              height={36}
              className="h-full w-full object-cover"
              priority
            />
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-light uppercase tracking-[0.28em] text-white transition-colors group-hover:text-amber-300">
              {CONTACT.brandName}
            </span>
            <span className="text-[10px] font-light uppercase tracking-[0.22em] text-neutral-500">
              Kanchipuram · All TN
            </span>
          </span>
        </Link>

        <button
          type="button"
          onClick={closeMenu}
          aria-label="Close navigation menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white transition-colors hover:border-amber-400/50 hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Primary theatrical nav links */}
      <nav
        aria-label="Mobile navigation"
        className="my-auto py-8 sm:py-10"
      >
        <p className="mb-5 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/80 sm:text-[11px]">
          Navigation
        </p>
        <ul className="space-y-1 border-b border-white/10 pb-8">
          <li>
            <Link
              href="/"
              onClick={closeMenu}
              className={`group flex items-baseline justify-between py-2.5 text-3xl font-light tracking-tight transition-colors sm:text-5xl ${
                pathname === "/"
                  ? "text-amber-300"
                  : "text-white hover:text-amber-200"
              }`}
            >
              <span>Home</span>
              <span className="text-[10px] uppercase tracking-[0.28em] text-neutral-500 transition-colors group-hover:text-amber-300/80">
                01
              </span>
            </Link>
          </li>
          {NAV_LINKS.map((item, idx) => {
            const active = isLinkActive(pathname, item.matchPrefix);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  className={`group flex items-baseline justify-between py-2.5 text-3xl font-light tracking-tight transition-colors sm:text-5xl ${
                    active
                      ? "text-amber-300"
                      : "text-white hover:text-amber-200"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-neutral-500 transition-colors group-hover:text-amber-300/80">
                    0{idx + 2}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Signature services quick links */}
        <div className="pt-6">
          <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-neutral-500">
            Specialties
          </p>
          <div className="flex flex-wrap gap-2">
            {MOBILE_SUB_SERVICES.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                onClick={closeMenu}
                className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-xs font-light tracking-wide text-neutral-300 transition-colors hover:border-amber-400/40 hover:text-amber-200"
              >
                {service.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Bottom contact actions */}
      <div className="space-y-4 border-t border-white/10 pt-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href="/#contact"
            onClick={closeMenu}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-400/50 bg-amber-400/15 px-5 py-3.5 text-[11px] font-light uppercase tracking-[0.24em] text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-400/25 hover:text-white"
          >
            <span>Book Your Date</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-[11px] font-light uppercase tracking-[0.24em] text-white transition-colors hover:border-amber-400/50 hover:text-amber-200"
          >
            <WhatsAppIcon className="h-4 w-4 text-amber-300" />
            <span>WhatsApp</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs font-light text-neutral-400">
          <a
            href={CONTACT.phoneHref}
            className="inline-flex items-center gap-2 transition-colors hover:text-amber-200"
          >
            <Phone className="h-3.5 w-3.5 text-amber-300/80" />
            <span>{CONTACT.phoneDisplay}</span>
          </a>
          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-amber-200"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-amber-300/80" />
            <span>{CONTACT.instagramHandle}</span>
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${headerChrome}`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
          {/* Left: Brand mark */}
          <Link
            href="/"
            className="group inline-flex shrink-0 items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 sm:gap-3"
          >
            <span className="relative h-8 w-8 overflow-hidden rounded-full border border-white/15 bg-neutral-900 transition-colors group-hover:border-amber-400/50">
              <Image
                src="/images/alphamax-logo.jpg"
                alt="Alphamax logo"
                width={32}
                height={32}
                className="h-full w-full object-cover"
                priority
              />
            </span>
            <span className="text-xs font-light uppercase tracking-[0.28em] text-white transition-colors group-hover:text-amber-300 sm:text-sm">
              {CONTACT.brandName}
            </span>
          </Link>

          {/* Center / Right: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_LINKS.map((item) => {
              const active = isLinkActive(pathname, item.matchPrefix);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-[11px] font-light uppercase tracking-[0.24em] transition-colors ${
                    active
                      ? "text-amber-300"
                      : "text-neutral-300 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px transition-all duration-300 ${
                      active
                        ? "bg-amber-400 opacity-100"
                        : "bg-amber-300/60 opacity-0"
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/45 bg-amber-400/10 px-3.5 py-2 text-[10px] font-light uppercase tracking-[0.22em] text-amber-200 backdrop-blur-sm transition-all duration-300 hover:border-amber-300 hover:bg-amber-400/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 sm:px-5 sm:py-2.5 sm:text-[11px]"
            >
              <span>Book Date</span>
              <ArrowUpRight className="hidden h-3.5 w-3.5 sm:inline" />
            </Link>

            <button
              type="button"
              onClick={toggleMenu}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-overlay"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-neutral-950/60 text-white backdrop-blur-sm transition-colors hover:border-amber-400/50 hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 lg:hidden"
            >
              {menuOpen ? (
                <X className="h-4.5 w-4.5" />
              ) : (
                <Menu className="h-4.5 w-4.5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Theatrical Overlay */}
      {reduced ? (
        menuOpen ? (
          <div
            id="mobile-navigation-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-50 bg-neutral-950 lg:hidden"
            onClick={(event) => {
              if (event.target === event.currentTarget) closeMenu();
            }}
          >
            {overlayContent}
          </div>
        ) : null
      ) : (
        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              id="mobile-navigation-overlay"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-50 bg-neutral-950/98 backdrop-blur-xl lg:hidden"
              onClick={(event) => {
                if (event.target === event.currentTarget) closeMenu();
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <div
                  className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-amber-500/[0.06] blur-3xl"
                  aria-hidden="true"
                />
                <div className="relative h-full w-full">{overlayContent}</div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      )}
    </>
  );
}
