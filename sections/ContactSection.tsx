"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, MapPin, ArrowUpRight, Clock, ShieldCheck } from "lucide-react";
import { TextReveal } from "@/components/ui/TextReveal";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { easing } from "@/lib/helpers/animations";
import { CONTACT, buildQuickWhatsAppUrl } from "@/lib/contact";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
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

const PROMISES = [
  {
    icon: WhatsAppIcon,
    text: "Instant pre-filled enquiry sent directly to our WhatsApp",
  },
  {
    icon: Clock,
    text: "Fast reply on date availability & custom package pricing",
  },
  {
    icon: ShieldCheck,
    text: "Handled personally by Abdul Subhan & the Alphamax crew",
  },
] as const;

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const formWrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const quickWhatsAppUrl = buildQuickWhatsAppUrl();

  useEffect(() => {
    const section = sectionRef.current;
    const formWrap = formWrapRef.current;
    if (reduced || !section || !formWrap) return;

    gsap.fromTo(
      formWrap,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.0,
        ease: easing.premium,
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === section) st.kill();
      });
    };
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative flex min-h-screen items-center bg-gradient-to-b from-neutral-950 via-black to-black px-5 py-24 sm:px-6 sm:py-32"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 1000px" }}
    >
      {/* Subtle ambient amber backdrop */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/4 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-500/[0.04] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial column */}
          <div className="lg:col-span-5 lg:pt-4">
            <p className="mb-4 text-[11px] font-light uppercase tracking-[0.3em] text-amber-300/85 sm:text-xs">
              Direct Concierge · Bookings Open
            </p>
            <TextReveal
              text="Book Your Event"
              as="h2"
              className="mb-5 text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl"
            />
            <p className="mb-8 max-w-md text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
              Share your event details in under a minute. Your enquiry lands
              straight in our WhatsApp so we can lock your date and craft your
              plan without back-and-forth delays.
            </p>

            <ul className="mb-10 space-y-3.5 border-y border-white/10 py-6">
              {PROMISES.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.text}
                    className="flex items-start gap-3 text-xs font-light leading-relaxed text-neutral-300 sm:text-sm"
                  >
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-400/90"
                      aria-hidden="true"
                    />
                    <span>{item.text}</span>
                  </li>
                );
              })}
            </ul>

            {/* Direct contact links */}
            <div className="space-y-3">
              <p className="mb-3 text-[10px] font-light uppercase tracking-[0.26em] text-neutral-500">
                Or Reach Us Directly
              </p>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-amber-400/25 bg-amber-400/[0.04] px-4 py-3 text-sm font-light text-amber-200 transition-colors hover:border-amber-400/55 hover:bg-amber-400/[0.09]"
              >
                <span className="inline-flex items-center gap-3">
                  <WhatsAppIcon className="h-4 w-4 text-amber-400" />
                  Chat on WhatsApp
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-amber-400/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-x-7 sm:gap-y-3">
                <a
                  href={CONTACT.phoneHref}
                  className="group inline-flex items-center gap-2.5 text-sm font-light text-neutral-400 transition-colors hover:text-amber-300/90"
                >
                  <Phone
                    className="h-4 w-4 text-neutral-500 transition-colors group-hover:text-amber-300/90"
                    aria-hidden="true"
                  />
                  {CONTACT.phoneDisplay}
                </a>
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-sm font-light text-neutral-400 transition-colors hover:text-amber-300/90"
                >
                  <InstagramIcon className="h-4 w-4 text-neutral-500 transition-colors group-hover:text-amber-300/90" />
                  {CONTACT.instagramHandle}
                </a>
                <span className="inline-flex items-center gap-2.5 text-sm font-light text-neutral-400">
                  <MapPin
                    className="h-4 w-4 text-neutral-500"
                    aria-hidden="true"
                  />
                  {CONTACT.address}
                </span>
              </div>
            </div>
          </div>

          {/* Right interactive enquiry form */}
          <div ref={formWrapRef} className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
