import {
  Sparkles,
  Music,
  Camera,
  Building2,
  MessageCircle,
  Users,
  CalendarCheck,
  WandSparkles,
  ShieldCheck,
  Film,
  ArrowRight,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";

export type TimelineSlideType =
  | "services"
  | "process"
  | "testimonials"
  | "faq"
  | "cta";

const STATS = [
  { value: "3.3K+", label: "Instagram Followers" },
  { value: "98+", label: "Posts & Reels" },
  { value: "39K+", label: "Likes on Top Reel" },
  { value: "All TN", label: "Service Coverage" },
];

const SERVICES: {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Sparkles,
    title: "A-to-Z Wedding Events",
    description:
      "Complete wedding planning, décor, bride & groom grand entries, and sparkler, fog & snow effects.",
  },
  {
    icon: Music,
    title: "Dance & Choreography",
    description:
      "Welcome dances, couple choreography, stage performances, and crowd-stopping flashmobs.",
  },
  {
    icon: Camera,
    title: "Photo & Cinematography",
    description:
      "Candid wedding coverage and cinematic outdoor pre-wedding films directed by Abdul Subhan.",
  },
  {
    icon: Building2,
    title: "Corporate & DJ Events",
    description:
      "Elite DJ systems, corporate celebrations, Pongal festivals, and cultural shows across Tamil Nadu.",
  },
];

const STEPS: {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: MessageCircle,
    title: "Enquiry",
    description: "Call 9025161757 or DM @alphamax_company with your date and event.",
  },
  {
    icon: Users,
    title: "Consultation",
    description: "Plan your wedding, corporate show, or package directly with our team.",
  },
  {
    icon: CalendarCheck,
    title: "Planning",
    description: "Entries, décor, DJ, photography, and timelines mapped out end to end.",
  },
  {
    icon: WandSparkles,
    title: "Rehearsals",
    description: "Custom couple and welcome dance choreography built around your style.",
  },
  {
    icon: ShieldCheck,
    title: "Show Day",
    description: "On-ground execution across Kanchipuram and anywhere in Tamil Nadu.",
  },
];

const HIGHLIGHTS = [
  "Salcomp Pongal Festival",
  "Babu Cinemas Flashmob",
  "Pondicherry Weddings",
  "Sri Lankan Weddings",
];

const FEATURED_WORK = [
  {
    summary:
      "Candid wedding moments and a cinematic beach pre-wedding shoot crafted by Team Alphamax.",
    name: "Iyyanar & Kamali",
    detail: "Pondicherry · Pre-Wedding & Candid",
  },
  {
    summary:
      "A love tale — outdoor pre-wedding film directed by Abdul Subhan (@subhan_iam_) with @world_of_jcr.",
    name: "Arun & Keerthana",
    detail: "Kanchipuram · Pre-Wedding Film",
  },
  {
    summary:
      "Full candid wedding photography and videography coverage captured by Team Alphamax.",
    name: "Revathi & Manoj",
    detail: "Tamil Nadu · Wedding Coverage",
  },
];

const FAQS = [
  {
    question: "Where does Alphamax operate?",
    answer:
      "We are based in Kanchipuram, Tamil Nadu, and take bookings across all of Tamil Nadu as well as nearby destinations like Pondicherry.",
  },
  {
    question: "What services do you provide?",
    answer:
      "A-to-Z wedding and corporate event management — welcome & couple dance choreography, grand entries, elite DJ systems, special effects, décor, and candid & pre-wedding shoots.",
  },
  {
    question: "Do you offer wedding packages?",
    answer:
      "Yes, we offer combo and budget-friendly wedding packages (our reels have featured tiers including the 50K Gold Package). Contact us for current inclusions and pricing.",
  },
  {
    question: "Do you handle corporate & festival events?",
    answer:
      "Yes — from corporate festival celebrations like Salcomp's Pongal event to flashmobs at Babu Cinemas and cultural stage shows.",
  },
  {
    question: "Who leads the team?",
    answer:
      "Alphamax is led by C.E.O and choreographer Abdul Subhan (@subhan_iam_) alongside our dedicated dance, DJ, and production crew.",
  },
  {
    question: "How do we book a date?",
    answer:
      "Call +91 90251 61757 or send a DM to @alphamax_company on Instagram to check date availability and confirm your slot.",
  },
];

const eyebrowClass =
  "mb-3 text-[11px] font-light uppercase tracking-[0.3em] text-white/70 sm:mb-4 sm:text-xs";

const cardClass =
  "border border-white/10 bg-neutral-950/50";

const cardDesktopClass =
  "border border-white/10 bg-neutral-950/50 backdrop-blur-sm";

function Headline({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8 text-center sm:mb-10">
      <p className={eyebrowClass}>{eyebrow}</p>
      <h3 className="text-2xl font-light tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
        {title}
      </h3>
    </div>
  );
}

export function ServicesSlide({ isMobile }: { isMobile?: boolean }) {
  const card = isMobile ? cardClass : cardDesktopClass;
  return (
    <div className="mx-auto max-w-5xl">
      <Headline eyebrow="What We Do" title="Corporate & Wedding Events, A to Z" />
      <div className="mx-auto mb-8 grid max-w-3xl grid-cols-2 gap-y-4 border-y border-white/10 py-4 sm:gap-y-6 sm:py-6 md:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-2xl font-light tracking-tight text-white sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1 text-[10px] font-light uppercase tracking-[0.2em] text-neutral-400 sm:text-[11px]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3 min-[430px]:grid-cols-2 sm:gap-4">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          return (
            <div key={service.title} className={`flex gap-4 p-4 sm:p-6 ${card}`}>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 text-amber-400/90 sm:h-11 sm:w-11">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="mb-1.5 text-base font-light tracking-tight text-white sm:text-lg">
                  {service.title}
                </h4>
                <p className="text-xs font-light leading-relaxed text-neutral-300 sm:text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProcessSlide() {
  return (
    <div className="mx-auto max-w-5xl">
      <Headline eyebrow="How We Work" title="From First Call to Grand Entry" />
      <div className="grid gap-6 sm:gap-8 md:grid-cols-5 md:gap-4">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              className="relative flex gap-4 sm:gap-5 md:block md:text-center"
            >
              {i < STEPS.length - 1 && (
                <div
                  className="absolute left-5 top-12 h-[calc(100%+0.5rem)] w-px bg-white/10 sm:left-[22px] md:left-auto md:right-0 md:top-6 md:h-px md:w-full"
                  aria-hidden="true"
                />
              )}
              <div className="mb-3 flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 text-amber-400/90 sm:h-11 sm:w-11 md:mx-auto md:mb-4">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="mb-1 text-[10px] font-light uppercase tracking-[0.3em] text-neutral-400 sm:text-[11px]">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h4 className="mb-1.5 text-base font-light tracking-tight text-white sm:text-lg">
                  {step.title}
                </h4>
                <p className="text-xs font-light leading-relaxed text-neutral-300">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function TestimonialsSlide({ isMobile }: { isMobile?: boolean }) {
  const card = isMobile ? cardClass : cardDesktopClass;
  return (
    <div className="mx-auto max-w-5xl">
      <Headline eyebrow="Recent Work & Reels" title="Moments Across Tamil Nadu" />
      <div className="mx-auto mb-8 max-w-3xl border-y border-white/10 py-4 text-center sm:mb-10 sm:py-5">
        <p className="mb-3 text-[10px] font-light uppercase tracking-[0.3em] text-neutral-400 sm:text-[11px]">
          Featured Events
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-8 sm:gap-y-3">
          {HIGHLIGHTS.map((name) => (
            <span
              key={name}
              className="text-[10px] font-light uppercase tracking-[0.2em] text-white/40 sm:text-xs"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
        {FEATURED_WORK.map((item) => (
          <figure key={item.name} className={`${card} flex flex-col p-5 sm:p-6`}>
            <Film className="mb-4 h-4 w-4 text-amber-400/70" aria-hidden="true" />
            <p className="flex-1 text-xs font-light leading-relaxed text-neutral-200 sm:text-sm">
              {item.summary}
            </p>
            <figcaption className="mt-5 sm:mt-6">
              <p className="text-sm font-light tracking-wide text-white">
                {item.name}
              </p>
              <p className="mt-1 text-[10px] font-light uppercase tracking-[0.2em] text-neutral-400 sm:text-[11px]">
                {item.detail}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-5 text-center text-[11px] font-light tracking-wide text-neutral-300 sm:text-xs">
        Watch video client reviews on{" "}
        <a
          href="https://www.instagram.com/alphamax_company/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-300/90 underline underline-offset-4 transition-colors hover:text-amber-200"
        >
          @alphamax_company
        </a>
      </p>
    </div>
  );
}

export function FaqSlide({ isMobile }: { isMobile?: boolean }) {
  return (
    <div className="mx-auto max-w-3xl">
      <Headline eyebrow="Questions, Answered" title="Before You Ask" />
      <div>
        {FAQS.map((faq) => (
          <details
            key={faq.question}
            className={`group border-b border-white/10 bg-neutral-950/40${isMobile ? "" : " backdrop-blur-sm"}`}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 text-left sm:gap-6 sm:px-5 sm:py-4">
              <span className="text-sm font-light tracking-wide text-white transition-colors duration-300 group-hover:text-amber-300/90">
                {faq.question}
              </span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-300 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="px-4 pb-4 text-xs font-light leading-relaxed text-neutral-300 sm:px-5 sm:pb-5 sm:text-sm">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}

export function CtaSlide() {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className={eyebrowClass}>Bookings Open All Over Tamil Nadu</p>
      <h3 className="mb-5 text-2xl font-light tracking-tight text-white sm:mb-6 sm:text-3xl md:text-4xl lg:text-5xl">
        Let&apos;s Make Your Event Unforgettable
      </h3>
      <p className="mb-8 text-sm font-light text-neutral-200 sm:mb-10 sm:text-lg">
        Weddings, grand entries, choreography, DJ, or corporate shows — reach
        out to lock in your date.
      </p>
      <a
        href="#contact"
        className="group inline-flex items-center gap-3 bg-white px-8 py-4 text-xs font-medium uppercase tracking-[0.3em] text-neutral-950 transition-colors duration-300 hover:bg-white/85 sm:px-10"
      >
        Book Your Slot
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}

export function TimelineSlideContent({ type, isMobile }: { type: TimelineSlideType; isMobile?: boolean }) {
  switch (type) {
    case "services":
      return <ServicesSlide isMobile={isMobile} />;
    case "process":
      return <ProcessSlide />;
    case "testimonials":
      return <TestimonialsSlide isMobile={isMobile} />;
    case "faq":
      return <FaqSlide isMobile={isMobile} />;
    case "cta":
      return <CtaSlide />;
  }
}
