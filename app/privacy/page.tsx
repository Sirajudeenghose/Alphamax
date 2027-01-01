import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CONTACT, buildQuickWhatsAppUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy | Alphamax",
  description:
    "How Alphamax handles event enquiry details, WhatsApp communication, cookies, data retention, and deletion requests.",
};

const POLICY_SECTIONS = [
  {
    number: "01",
    title: "Information You Share With Us",
    paragraphs: [
      "When you reach out through our booking form, estimator, or WhatsApp links, you may share details such as your name, phone number, optional email address, event type, preferred date, city or venue, approximate guest count, budget range, selected services, and planning notes.",
      "You are free to share only what you are comfortable providing so we can check date availability and respond with a tailored plan.",
    ],
  },
  {
    number: "02",
    title: "How We Use Enquiry Details",
    paragraphs: [
      "We use the information you send solely for booking coordination — checking calendar availability, preparing quotes, scheduling choreography rehearsals, and communicating logistics for your celebration across Tamil Nadu.",
      "We do not sell, rent, or trade your personal information to third-party marketers or data brokers.",
    ],
  },
  {
    number: "03",
    title: "WhatsApp & Saved Booking Records",
    paragraphs: [
      "Our website prepares a pre-filled message that opens directly in WhatsApp so you can review and send your enquiry to our team. Any message sent via WhatsApp is also governed by WhatsApp's own privacy policy and encryption practices.",
      "Where an enquiry is saved in our booking records, access is restricted to the Alphamax team directly handling your event consultation and execution.",
    ],
  },
  {
    number: "04",
    title: "Cookies & Optional Analytics",
    paragraphs: [
      "Our site uses minimal technical storage required for basic functionality, such as remembering UI preferences or respecting your device's reduced-motion setting.",
      "If privacy-friendly aggregate analytics are enabled to understand which pages help visitors most, they are used only to improve site performance and content — never to build invasive advertising profiles.",
    ],
  },
  {
    number: "05",
    title: "Data Retention",
    paragraphs: [
      "We keep enquiry and booking details only for as long as needed to respond to your request, deliver your confirmed event services, and maintain standard operational records.",
      "When details are no longer required for booking coordination, we remove or archive them responsibly.",
    ],
  },
  {
    number: "06",
    title: "Requesting Access, Updates, or Deletion",
    paragraphs: [
      "You may ask us to review, correct, or delete the enquiry details you shared with Alphamax at any time. To make a request, call or message us directly on WhatsApp using the contact details below.",
    ],
  },
] as const;

export default function PrivacyPage() {
  const deletionWhatsAppUrl = buildQuickWhatsAppUrl(
    "Hi Alphamax, I have a privacy or data deletion request regarding my enquiry details."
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
            Legal · Privacy
          </p>
          <h1 className="text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-5 max-w-2xl text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
            Alphamax respects your privacy. Here is a plain-language summary of
            what information we receive when you enquire about an event, how we
            use it, and how to ask us to delete it.
          </p>
          <p className="mt-6 text-[10px] font-light uppercase tracking-[0.26em] text-neutral-500">
            Last Updated · 2027 · {CONTACT.address}
          </p>
        </header>

        <div className="divide-y divide-white/10">
          {POLICY_SECTIONS.map((section) => (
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
            Privacy Contact
          </p>
          <p className="mb-6 text-sm font-light leading-relaxed text-neutral-300">
            To update or delete your enquiry details, call or send us a WhatsApp
            message directly and our team will take care of it promptly.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={deletionWhatsAppUrl}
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
          <span>Questions about how bookings are confirmed?</span>
          <Link
            href="/terms"
            className="uppercase tracking-[0.22em] text-amber-300/90 transition-colors hover:text-amber-200"
          >
            Read Terms & Booking Policy
          </Link>
        </div>
      </div>
    </main>
  );
}
