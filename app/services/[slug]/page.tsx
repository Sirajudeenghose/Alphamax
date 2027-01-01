import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  CalendarCheck,
  Camera,
  ChevronDown,
  Disc3,
  Flame,
  Heart,
  Music,
  ShieldCheck,
  Sparkles,
  Users,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CONTACT, buildQuickWhatsAppUrl } from "@/lib/contact";
import {
  SERVICES_DATA,
  SERVICE_SLUGS,
  getServiceBySlug,
  type ServiceIconKey,
} from "@/lib/services-data";

const ICON_MAP: Record<ServiceIconKey, LucideIcon> = {
  sparkles: Sparkles,
  music: Music,
  camera: Camera,
  building: Building2,
  flame: Flame,
  heart: Heart,
  users: Users,
  disc: Disc3,
  calendar: CalendarCheck,
  wand: WandSparkles,
  shield: ShieldCheck,
  award: Award,
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | Alphamax",
    };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const whatsappUrl = buildQuickWhatsAppUrl(service.whatsappPrompt);
  const relatedServices = service.relatedSlugs.map((rel) => SERVICES_DATA[rel]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.eyebrow,
    description: service.seoDescription,
    provider: {
      "@type": "LocalBusiness",
      name: CONTACT.brandName,
      telephone: CONTACT.phoneDisplay,
      sameAs: [CONTACT.instagramUrl],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kanchipuram",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "State",
      name: "Tamil Nadu",
    },
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-24 sm:px-6 sm:pb-20 sm:pt-28">
        {/* Ambient amber glow */}
        <div
          className="pointer-events-none absolute left-1/3 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-500/[0.04] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative space-y-20 sm:space-y-24">
          {/* Breadcrumb + Monumental Hero */}
          <section>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-[10px] font-light uppercase tracking-[0.26em] text-neutral-500 sm:text-[11px]"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/packages"
                className="transition-colors hover:text-white"
              >
                Services
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-amber-300/90">{service.navLabel}</span>
            </nav>

            <div className="mt-10 max-w-4xl">
              <p className="mb-4 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                {service.eyebrow}
              </p>
              <h1 className="text-4xl font-light tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                {service.title}
              </h1>
              <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-neutral-200 sm:text-lg">
                {service.subtitle}
              </p>
              <p className="mt-4 max-w-2xl text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
                {service.heroDescription}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-white px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-neutral-950 transition-colors hover:bg-amber-200"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Get Quote on WhatsApp
                </a>
                <Link
                  href="/estimator"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 px-7 py-4 text-[11px] font-light uppercase tracking-[0.24em] text-white transition-colors hover:border-amber-400/50 hover:text-amber-200"
                >
                  Estimate Scope
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Key Highlights Strip */}
            <div className="mt-14 grid grid-cols-2 gap-px border border-white/10 bg-white/10 md:grid-cols-4">
              {service.highlights.map((item) => (
                <div key={item.label} className="bg-neutral-950 px-5 py-6 sm:px-6">
                  <p className="text-[10px] font-light uppercase tracking-[0.24em] text-neutral-500">
                    {item.label}
                  </p>
                  <p className="mt-2 text-base font-light tracking-tight text-white sm:text-lg">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Deliverables Hairline Grid */}
          <section aria-labelledby="deliverables-heading">
            <div className="mb-10">
              <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                What&apos;s Included
              </p>
              <h2
                id="deliverables-heading"
                className="text-2xl font-light tracking-tight text-white sm:text-4xl"
              >
                Deliverables &amp; Capabilities
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {service.deliverables.map((item) => {
                const Icon = ICON_MAP[item.icon];
                return (
                  <div
                    key={item.title}
                    className="bg-neutral-950 p-6 transition-colors hover:bg-neutral-900/90 sm:p-8"
                  >
                    <div className="mb-5 flex h-10 w-10 items-center justify-center border border-white/10 text-amber-400/90">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-light tracking-tight text-white sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-xs font-light leading-relaxed text-neutral-400 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 4-Step Workflow Strip */}
          <section aria-labelledby="workflow-heading">
            <div className="mb-10">
              <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                How It Runs
              </p>
              <h2
                id="workflow-heading"
                className="text-2xl font-light tracking-tight text-white sm:text-4xl"
              >
                Four Steps From Brief to Showtime
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {service.processSteps.map((step) => (
                <div key={step.step} className="bg-neutral-950 p-6 sm:p-7">
                  <p className="text-[10px] font-light uppercase tracking-[0.3em] text-amber-300/85 sm:text-[11px]">
                    Step {step.step}
                  </p>
                  <h3 className="mt-4 text-lg font-light tracking-tight text-white sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-xs font-light leading-relaxed text-neutral-400 sm:text-sm">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Tailored FAQ Accordion */}
          <section aria-labelledby="faq-heading" className="max-w-3xl">
            <div className="mb-8">
              <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                Questions, Answered
              </p>
              <h2
                id="faq-heading"
                className="text-2xl font-light tracking-tight text-white sm:text-4xl"
              >
                Common Enquiries
              </h2>
            </div>

            <div className="border-t border-white/10">
              {service.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group border-b border-white/10 bg-neutral-950/60"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5">
                    <span className="text-sm font-light tracking-wide text-white transition-colors group-hover:text-amber-300 sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-300 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="px-5 pb-5 text-xs font-light leading-relaxed text-neutral-300 sm:px-6 sm:pb-6 sm:text-sm">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Sibling Services & Packages */}
          <section aria-labelledby="more-services-heading">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-[10px] font-light uppercase tracking-[0.28em] text-neutral-400 sm:text-[11px]">
                  Explore More
                </p>
                <h2
                  id="more-services-heading"
                  className="text-2xl font-light tracking-tight text-white sm:text-3xl"
                >
                  Other Alphamax Disciplines
                </h2>
              </div>
              <Link
                href="/packages"
                className="inline-flex w-fit items-center gap-2 text-[10px] font-light uppercase tracking-[0.26em] text-amber-300/90 transition-colors hover:text-amber-200 sm:text-[11px]"
              >
                Compare all packages
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 md:grid-cols-2">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group flex flex-col justify-between bg-neutral-950 p-7 transition-colors hover:bg-neutral-900 sm:p-8"
                >
                  <div>
                    <p className="text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/80">
                      {rel.eyebrow}
                    </p>
                    <h3 className="mt-3 text-2xl font-light tracking-tight text-white transition-colors group-hover:text-amber-200">
                      {rel.title}
                    </h3>
                    <p className="mt-3 text-xs font-light leading-relaxed text-neutral-400 sm:text-sm">
                      {rel.subtitle}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.24em] text-neutral-300 transition-colors group-hover:text-amber-300">
                    Explore {rel.navLabel}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Final CTA Band */}
          <section className="relative overflow-hidden border border-white/10 bg-neutral-950 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-amber-500/[0.06] blur-3xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]">
                Bookings Open · {CONTACT.address}
              </p>
              <h2 className="mt-4 text-3xl font-light tracking-tight text-white sm:text-4xl md:text-5xl">
                Lock Your Date With {CONTACT.brandName}
              </h2>
              <p className="mt-4 text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
                Send your event details directly through our enquiry form or
                chat on WhatsApp for quick availability and custom quotes.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/#contact"
                  className="inline-flex w-full items-center justify-center gap-2 bg-white px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-neutral-950 transition-colors hover:bg-amber-200 sm:w-auto"
                >
                  Book Your Slot
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 border border-white/20 px-7 py-4 text-[11px] font-light uppercase tracking-[0.24em] text-white transition-colors hover:border-amber-400/50 hover:text-amber-200 sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
