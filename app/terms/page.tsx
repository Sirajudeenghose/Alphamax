import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CONTACT, buildQuickWhatsAppUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Terms & Booking Policy | Alphamax",
  description:
    "Booking terms for Alphamax events, including enquiries, advance date-lock, outstation travel across Tamil Nadu, choreography scheduling, media consent, and cancellations.",
};

const TERMS_SECTIONS = [
  {
    number: "01",
    title: "Enquiries vs. Confirmed Bookings",
    paragraphs: [
      "Submitting an enquiry through our website, using the estimator, or messaging us on WhatsApp starts a conversation about availability and concepts — it does not automatically reserve your event date.",
      "A booking is considered confirmed only after both sides agree on the final written quote and the specified advance payment has been received.",
    ],
  },
  {
    number: "02",
    title: "Advance Payment & Date Lock",
    paragraphs: [
      "Because peak wedding and festival dates fill quickly, dates remain open to other enquiries until the agreed advance payment is completed. The exact advance percentage, payment schedule, and balance due dates are confirmed in your final written quote.",
      "Custom estimates and package tiers shown on the website serve as starting guides; final pricing reflects your event scope, venue requirements, guest count, equipment, and production customizations.",
    ],
  },
  {
    number: "03",
    title: "Outstation Travel Across Tamil Nadu",
    paragraphs: [
      "Alphamax is headquartered in Kanchipuram and regularly produces events across Chennai, Pondicherry, Chengalpattu, Vellore, Trichy, Coimbatore, and other locations throughout Tamil Nadu.",
      "For outstation celebrations, any applicable travel, crew transport, equipment freight, or overnight stay requirements will be discussed upfront and itemized clearly in your final written quote.",
    ],
  },
  {
    number: "04",
    title: "Choreography & Rehearsal Scheduling",
    paragraphs: [
      "Dance choreography sessions are scheduled collaboratively based on your event date, song selections, and performer availability. The number of rehearsals, session durations, and location arrangements are outlined before practice begins.",
      "To keep stage readiness smooth, we kindly ask families and performers to share finalized music tracks early and notify us in advance if a rehearsal needs to be shifted.",
    ],
  },
  {
    number: "05",
    title: "Media Usage & Portfolio Consent",
    paragraphs: [
      "With your comfort in mind, Alphamax may capture or request select behind-the-scenes clips and highlight photographs from performances and event productions to showcase our work on Instagram and this website.",
      "If you prefer private coverage with no public posting of your event or family members, simply let us know before the event and we will honor that preference.",
    ],
  },
  {
    number: "06",
    title: "Cancellation & Rescheduling",
    paragraphs: [
      "Plans can change due to family schedules, venue shifts, or unforeseen circumstances. Because crew, performers, and third-party vendors are reserved exclusively for your date, cancellation, postponement, and rescheduling terms are confirmed directly in your final written quote.",
      "If you need to adjust a booked date, reach out as early as possible so we can review crew availability and work toward the smoothest possible alternative.",
    ],
  },
] as const;

export default function TermsPage() {
  const bookingWhatsAppUrl = buildQuickWhatsAppUrl(
    "Hi Alphamax, I have a question about your booking terms and written quote process."
  );

  return (
    <main className="relative min-h-dvh bg-black px-5 pb-24 pt-28 text-white sm:px-6 sm:pb-32 sm:pt-36">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[34rem] -translate-x-1/2 rounded-full bg-amber-500/[0.04] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.28em] text-neutral-400 transition-colors hover:text-amber-300 sm:text-[11px]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <header className="border-b border-white/10 pb-10 sm:pb-12">
          <p className="mb-4 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
            Legal · Bookings
          </p>
          <h1 className="text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl">
            Terms & Booking Policy
          </h1>
          <p className="mt-5 max-w-2xl text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
            Clear expectations make for stress-free celebrations. Below is an
            overview of how Alphamax handles enquiries, date locks, travel,
            rehearsals, media consent, and schedule changes. Specific project
            terms are always finalized in your written quote.
          </p>
          <p className="mt-6 text-[10px] font-light uppercase tracking-[0.26em] text-neutral-500">
            Last Updated · 2027 · {CONTACT.address}
          </p>
        </header>

        <div className="divide-y divide-white/10">
          {TERMS_SECTIONS.map((section) => (
            <section key={section.number} className="py-9 sm:py-11">
              <div className="mb-4 flex items-baseline gap-4">
                <span className="text-[11px] font-light tracking-[0.24em] text-amber-300/80">
                  {section.number}
                </span>
                <h2 className="text-xl font-light tracking-tight text-white sm:text-2xl">
                  {section.title}
                </h2>
              </div>
              <div className="space-y-4 pl-0 text-sm font-light leading-relaxed text-neutral-300 sm:pl-9 sm:text-[15px]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Direct contact card */}
        <section className="mt-6 rounded-2xl border border-white/10 bg-neutral-950 p-6 sm:p-8">
          <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
            Questions Before Booking?
          </p>
          <p className="mb-6 text-sm font-light leading-relaxed text-neutral-300">
            Speak directly with our team to discuss your event timeline, travel
            logistics, or custom package scope before locking your date.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={bookingWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-400/50 bg-amber-400/10 px-5 py-3 text-[11px] font-light uppercase tracking-[0.22em] text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-400/20 hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp {CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-[11px] font-light uppercase tracking-[0.22em] text-white transition-colors hover:border-amber-400/45 hover:text-amber-200"
            >
              <Phone className="h-3.5 w-3.5 text-amber-300/80" />
              <span>Call {CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </section>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs font-light text-neutral-500">
          <span>Looking to see how we handle your enquiry data?</span>
          <Link
            href="/privacy"
            className="uppercase tracking-[0.22em] text-amber-300/90 transition-colors hover:text-amber-200"
          >
            Read Privacy Policy
          </Link>
        </div>
      </div>
    </main>
  );
}
