"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextReveal } from "@/components/ui/TextReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { easing } from "@/lib/helpers/animations";
import { ArrowRight, Phone, MapPin } from "lucide-react";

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

const CONTACT_PHONE = "+91 90251 61757";
const INSTAGRAM_HANDLE = "@alphamax_company";
const INSTAGRAM_URL = "https://www.instagram.com/alphamax_company/";
const CONTACT_ADDRESS = "Kanchipuram, Tamil Nadu · All Over TN";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const btn = btnRef.current;
    if (reduced || !section || !btn) return;

    gsap.fromTo(
      btn,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: easing.premium,
        delay: 0.3,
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
      className="relative flex min-h-screen items-center justify-center bg-gradient-to-b from-neutral-950 to-black px-6 py-32"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 1000px" }}
    >
      <div className="mx-auto max-w-3xl text-center">
        <TextReveal
          text="Book Your Event"
          as="h2"
          className="mb-6 text-4xl font-light tracking-tight text-white sm:text-5xl md:text-6xl"
        />
        <p className="mb-12 text-lg text-neutral-500 sm:text-xl">
          Corporate &amp; wedding events A to Z — based in Kanchipuram and
          available across Tamil Nadu.
        </p>
        <a
          ref={btnRef}
          href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
          className="group inline-flex items-center gap-3 border border-white/20 px-8 py-4 text-sm font-light tracking-[0.15em] uppercase text-white transition-all hover:border-amber-500/50 hover:text-amber-400"
        >
          Call for Bookings
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
        <p className="mt-5 text-xs font-light tracking-wide text-neutral-500">
          DM {INSTAGRAM_HANDLE} on Instagram for packages &amp; availability.
        </p>

        <div className="mt-16 flex flex-col items-center justify-center gap-6 border-t border-white/10 pt-12 sm:flex-row sm:gap-12">
          <a
            href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
            className="group inline-flex items-center gap-3 text-sm font-light text-neutral-400 transition-colors hover:text-amber-300/90"
          >
            <Phone
              className="h-4 w-4 text-neutral-500 transition-colors group-hover:text-amber-300/90"
              aria-hidden="true"
            />
            {CONTACT_PHONE}
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 text-sm font-light text-neutral-400 transition-colors hover:text-amber-300/90"
          >
            <InstagramIcon className="h-4 w-4 text-neutral-500 transition-colors group-hover:text-amber-300/90" />
            {INSTAGRAM_HANDLE}
          </a>
          <span className="inline-flex items-center gap-3 text-sm font-light text-neutral-400">
            <MapPin
              className="h-4 w-4 text-neutral-500"
              aria-hidden="true"
            />
            {CONTACT_ADDRESS}
          </span>
        </div>
      </div>
    </section>
  );
}
