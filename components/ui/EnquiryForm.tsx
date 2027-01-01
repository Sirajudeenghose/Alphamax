"use client";

import { useState, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Copy,
  Eye,
  EyeOff,
  MapPin,
  Phone,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { trackEvent } from "@/lib/analytics";
import {
  BUDGET_BANDS,
  CITY_OPTIONS,
  CONTACT,
  EVENT_TYPES,
  GUEST_BANDS,
  PACKAGE_TIERS,
  REFERRAL_SOURCES,
  SERVICE_OPTIONS,
  buildWhatsAppUrl,
  formatEnquiryMessage,
  type EnquiryFormValues,
} from "@/lib/contact";

const STEPS = [
  { id: 0, label: "Event", caption: "Tell us what you are celebrating" },
  { id: 1, label: "Details", caption: "Date, city & scale" },
  { id: 2, label: "Connect", caption: "Send straight to WhatsApp" },
] as const;

const DEFAULT_VALUES: EnquiryFormValues = {
  eventType: EVENT_TYPES[0],
  services: ["Grand Entry & SFX"],
  packageTier: "custom",
  eventDate: "",
  dateFlexible: false,
  city: "Kanchipuram",
  customCity: "",
  venueName: "",
  guestCount: "150 – 300",
  budget: "Decide on Call",
  clientName: "",
  phone: "",
  email: "",
  source: "Instagram",
  notes: "",
};

const labelClass =
  "mb-2.5 block text-[10px] font-light uppercase tracking-[0.26em] text-neutral-400";

const inputClass =
  "w-full border border-white/12 bg-white/[0.03] px-4 py-3 text-base font-light text-white placeholder:text-neutral-600 transition-colors duration-200 focus:border-amber-400/60 focus:bg-white/[0.05] focus:outline-none focus:ring-1 focus:ring-amber-400/25 sm:text-sm";

function chipClass(active: boolean) {
  return [
    "min-h-[42px] border px-3.5 py-2 text-left text-xs font-light tracking-wide transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-amber-400/40",
    active
      ? "border-amber-400/65 bg-amber-400/12 text-amber-200 shadow-[inset_0_0_0_1px_rgba(251,191,36,0.12)]"
      : "border-white/10 bg-white/[0.02] text-neutral-300 hover:border-white/25 hover:bg-white/[0.04] hover:text-white",
  ].join(" ");
}

export function EnquiryForm() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [showPreview, setShowPreview] = useState(false);
  const [submitted, setSubmitted] = useState<{
    name: string;
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    reset,
    control,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    defaultValues: DEFAULT_VALUES,
    mode: "onTouched",
  });

  const values = useWatch({ control }) as EnquiryFormValues;
  const selectedEventType = values.eventType ?? DEFAULT_VALUES.eventType;
  const selectedServices = values.services ?? DEFAULT_VALUES.services;
  const selectedPackage = values.packageTier ?? DEFAULT_VALUES.packageTier;
  const dateFlexible = values.dateFlexible ?? false;
  const selectedCity = values.city ?? DEFAULT_VALUES.city;
  const selectedGuests = values.guestCount ?? DEFAULT_VALUES.guestCount;
  const selectedBudget = values.budget ?? DEFAULT_VALUES.budget;
  const selectedSource = values.source ?? DEFAULT_VALUES.source;

  const minDate = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }, []);

  const previewMessage = useMemo(
    () =>
      formatEnquiryMessage({
        ...DEFAULT_VALUES,
        ...values,
        clientName: values.clientName?.trim() || "Your Name",
        phone: values.phone?.trim() || "+91 XXXXX XXXXX",
      }),
    [values]
  );

  function toggleService(service: string) {
    const next = selectedServices.includes(service)
      ? selectedServices.filter((s) => s !== service)
      : [...selectedServices, service];
    setValue("services", next, { shouldDirty: true });
  }

  async function goNext() {
    if (step === 1) {
      const fieldsToValidate: (keyof EnquiryFormValues)[] = [];
      if (!dateFlexible) fieldsToValidate.push("eventDate");
      if (selectedCity === "Other (All TN)") fieldsToValidate.push("customCity");
      if (fieldsToValidate.length > 0) {
        const ok = await trigger(fieldsToValidate);
        if (!ok) return;
      }
    }
    setDirection(1);
    const nextStep = Math.min(step + 1, STEPS.length - 1);
    trackEvent("enquiry_step", { step: nextStep + 1 });
    setStep(nextStep);
  }

  function goBack() {
    setDirection(-1);
    setStep((prev) => Math.max(prev - 1, 0));
  }

  function onSubmit(data: EnquiryFormValues) {
    const message = formatEnquiryMessage(data);
    const whatsappUrl = buildWhatsAppUrl(message);

    // Non-blocking backup to Supabase (when configured); never delays WhatsApp.
    void fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch(() => {});

    trackEvent("enquiry_submit", {
      event_type: data.eventType,
      package_tier: data.packageTier,
      city: data.city,
    });

    setSubmitted({
      name: data.clientName.trim(),
      message,
      whatsappUrl,
    });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  async function handleCopySummary() {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function handleReset() {
    reset(DEFAULT_VALUES);
    setSubmitted(null);
    setShowPreview(false);
    setCopied(false);
    setDirection(-1);
    setStep(0);
  }

  const transition = reduced
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const };

  const slideVariants = reduced
    ? {
        enter: { opacity: 1, x: 0 },
        center: { opacity: 1, x: 0 },
        exit: { opacity: 1, x: 0 },
      }
    : {
        enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 18 : -18 }),
        center: { opacity: 1, x: 0 },
        exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -18 : 18 }),
      };

  const progressPct = submitted ? 100 : ((step + 1) / STEPS.length) * 100;

  return (
    <div className="relative overflow-hidden border border-white/12 bg-neutral-950/75 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-8 lg:p-10">
      {/* Subtle amber crown hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent"
        aria-hidden="true"
      />
      {/* Corner vignette glow */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-amber-500/[0.06] blur-3xl"
        aria-hidden="true"
      />

      {/* Progress header */}
      <div className="relative mb-7">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-5">
            {STEPS.map((s) => {
              const isCurrent = !submitted && step === s.id;
              const isDone = submitted !== null || step > s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  disabled={submitted !== null || s.id > step}
                  onClick={() => {
                    if (submitted || s.id >= step) return;
                    setDirection(-1);
                    setStep(s.id);
                  }}
                  aria-current={isCurrent ? "step" : undefined}
                  className={[
                    "flex items-center gap-2 text-left transition-colors",
                    isCurrent
                      ? "text-white"
                      : isDone
                        ? "text-amber-300/90 hover:text-amber-200"
                        : "cursor-default text-neutral-600",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "flex h-6 w-6 items-center justify-center border text-[10px] font-light tabular-nums transition-colors",
                      isCurrent
                        ? "border-amber-400/70 bg-amber-400/12 text-amber-200"
                        : isDone
                          ? "border-amber-400/40 bg-amber-400/10 text-amber-300"
                          : "border-white/10 text-neutral-600",
                    ].join(" ")}
                  >
                    {isDone && !isCurrent ? (
                      <Check className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      `0${s.id + 1}`
                    )}
                  </span>
                  <span className="hidden text-[11px] font-light uppercase tracking-[0.22em] sm:inline">
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
          <span className="text-[10px] font-light uppercase tracking-[0.24em] text-neutral-500">
            {submitted ? "Ready" : `Step ${step + 1} / ${STEPS.length}`}
          </span>
        </div>

        <div className="h-px w-full bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-amber-500/70 to-amber-300 transition-[width] duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {!submitted && (
          <p className="mt-4 text-xs font-light tracking-wide text-neutral-400">
            {STEPS[step].caption}
          </p>
        )}
      </div>

      <AnimatePresence mode="wait" custom={direction}>
        {submitted ? (
          <motion.div
            key="submitted"
            initial={reduced ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -12 }}
            transition={transition}
            className="py-4 text-center sm:py-6"
          >
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-amber-400/40 bg-amber-400/10 text-amber-300">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="mb-2 text-[10px] font-light uppercase tracking-[0.3em] text-amber-300/90">
              Enquiry Ready on WhatsApp
            </p>
            <h3 className="mb-3 text-2xl font-light tracking-tight text-white sm:text-3xl">
              Thank you, {submitted.name}
            </h3>
            <p className="mx-auto mb-7 max-w-md text-sm font-light leading-relaxed text-neutral-400">
              We opened WhatsApp with your event details pre-filled. Tap send in
              WhatsApp so our team can confirm your date and share packages
              directly.
            </p>

            <div className="mx-auto flex max-w-sm flex-col gap-3">
              <a
                href={submitted.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-amber-400 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-neutral-950 transition-colors hover:bg-amber-300"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Open WhatsApp Chat
              </a>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/15 bg-white/[0.03] px-4 py-2.5 text-[11px] font-light uppercase tracking-[0.18em] text-neutral-200 transition-colors hover:border-white/35 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Text
                    </>
                  )}
                </button>
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/15 bg-white/[0.03] px-4 py-2.5 text-[11px] font-light uppercase tracking-[0.18em] text-neutral-200 transition-colors hover:border-white/35 hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Call Now
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="mt-7 inline-flex items-center gap-2 text-[11px] font-light uppercase tracking-[0.22em] text-neutral-500 transition-colors hover:text-amber-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Edit or start another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key={`step-${step}`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={transition}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            {step === 0 && (
              <div className="space-y-6">
                <div>
                  <span className={labelClass}>Type of Celebration</span>
                  <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
                    {EVENT_TYPES.map((type) => {
                      const active = selectedEventType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setValue("eventType", type, { shouldDirty: true })
                          }
                          className={`flex items-center justify-between gap-2 ${chipClass(active)}`}
                        >
                          <span>{type}</span>
                          {active && (
                            <Check
                              className="h-3.5 w-3.5 shrink-0 text-amber-300"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="mb-2.5 flex items-baseline justify-between gap-2">
                    <span className="text-[10px] font-light uppercase tracking-[0.26em] text-neutral-400">
                      Services Needed
                    </span>
                    <span className="text-[10px] font-light tracking-wide text-neutral-500">
                      Select any
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((service) => {
                      const active = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleService(service)}
                          className={`inline-flex items-center gap-1.5 ${chipClass(active)}`}
                        >
                          {active && (
                            <Check
                              className="h-3 w-3 shrink-0 text-amber-300"
                              aria-hidden="true"
                            />
                          )}
                          <span>{service}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className={labelClass}>Package Interest</span>
                  <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
                    {PACKAGE_TIERS.map((tier) => {
                      const active = selectedPackage === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setValue("packageTier", tier.id, {
                              shouldDirty: true,
                            })
                          }
                          className={`${chipClass(active)} py-2.5`}
                        >
                          <span className="block text-xs font-light tracking-wide">
                            {tier.label}
                          </span>
                          <span
                            className={`mt-0.5 block text-[11px] font-light ${
                              active ? "text-amber-200/70" : "text-neutral-500"
                            }`}
                          >
                            {tier.note}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <div className="mb-2.5 flex items-center justify-between gap-3">
                    <label
                      htmlFor="enquiry-date"
                      className="text-[10px] font-light uppercase tracking-[0.26em] text-neutral-400"
                    >
                      Event Date
                    </label>
                    <button
                      type="button"
                      aria-pressed={dateFlexible}
                      onClick={() => {
                        const next = !dateFlexible;
                        setValue("dateFlexible", next, { shouldDirty: true });
                        if (next) setValue("eventDate", "");
                      }}
                      className={`text-[10px] font-light uppercase tracking-[0.2em] transition-colors ${
                        dateFlexible
                          ? "text-amber-300"
                          : "text-neutral-500 hover:text-neutral-300"
                      }`}
                    >
                      {dateFlexible ? "✓ Date flexible" : "Not fixed yet?"}
                    </button>
                  </div>

                  {dateFlexible ? (
                    <div className="flex min-h-[46px] items-center gap-2.5 border border-amber-400/35 bg-amber-400/[0.06] px-4 py-3 text-xs font-light text-amber-200/90">
                      <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Flexible date — we&apos;ll help check open slots together.
                    </div>
                  ) : (
                    <>
                      <input
                        id="enquiry-date"
                        type="date"
                        min={minDate}
                        style={{ colorScheme: "dark" }}
                        className={inputClass}
                        {...register("eventDate", {
                          validate: (val) =>
                            dateFlexible ||
                            Boolean(val) ||
                            "Pick a date or tap 'Not fixed yet?' above.",
                        })}
                      />
                      {errors.eventDate && (
                        <p className="mt-1.5 text-xs font-light text-amber-300">
                          {errors.eventDate.message}
                        </p>
                      )}
                    </>
                  )}
                </div>

                <div>
                  <span className={labelClass}>City / Region</span>
                  <div className="flex flex-wrap gap-2">
                    {CITY_OPTIONS.map((city) => {
                      const active = selectedCity === city;
                      return (
                        <button
                          key={city}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setValue("city", city, { shouldDirty: true })
                          }
                          className={`inline-flex items-center gap-1.5 ${chipClass(active)}`}
                        >
                          {active && (
                            <MapPin
                              className="h-3 w-3 shrink-0 text-amber-300"
                              aria-hidden="true"
                            />
                          )}
                          <span>{city}</span>
                        </button>
                      );
                    })}
                  </div>

                  {selectedCity === "Other (All TN)" && (
                    <div className="mt-3">
                      <input
                        type="text"
                        placeholder="Enter city or town in Tamil Nadu"
                        aria-label="Custom city or town"
                        className={inputClass}
                        {...register("customCity", {
                          validate: (val) =>
                            selectedCity !== "Other (All TN)" ||
                            Boolean(val?.trim()) ||
                            "Please enter your city or town.",
                        })}
                      />
                      {errors.customCity && (
                        <p className="mt-1.5 text-xs font-light text-amber-300">
                          {errors.customCity.message}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="enquiry-venue" className={labelClass}>
                    Venue / Mandapam{" "}
                    <span className="normal-case tracking-normal text-neutral-600">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="enquiry-venue"
                    type="text"
                    placeholder="Venue name or 'Still shortlisting'"
                    className={inputClass}
                    {...register("venueName")}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <span className={labelClass}>Expected Guests</span>
                    <div className="grid grid-cols-2 gap-2">
                      {GUEST_BANDS.map((band) => (
                        <button
                          key={band}
                          type="button"
                          aria-pressed={selectedGuests === band}
                          onClick={() =>
                            setValue("guestCount", band, { shouldDirty: true })
                          }
                          className={`text-center ${chipClass(selectedGuests === band)}`}
                        >
                          {band}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className={labelClass}>Estimated Budget</span>
                    <div className="flex flex-wrap gap-2">
                      {BUDGET_BANDS.map((band) => (
                        <button
                          key={band}
                          type="button"
                          aria-pressed={selectedBudget === band}
                          onClick={() =>
                            setValue("budget", band, { shouldDirty: true })
                          }
                          className={chipClass(selectedBudget === band)}
                        >
                          {band}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enquiry-name" className={labelClass}>
                      Your Name / Couple Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Karthik & Sneha"
                      className={inputClass}
                      {...register("clientName", {
                        required: "Please share your name.",
                        minLength: {
                          value: 2,
                          message: "Please enter at least 2 characters.",
                        },
                      })}
                    />
                    {errors.clientName && (
                      <p className="mt-1.5 text-xs font-light text-amber-300">
                        {errors.clientName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enquiry-phone" className={labelClass}>
                      WhatsApp Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="+91 98400 XXXXX"
                      className={inputClass}
                      {...register("phone", {
                        required: "Please share your WhatsApp number.",
                        validate: (val) => {
                          const digits = val.replace(/\D/g, "");
                          return (
                            digits.length >= 10 ||
                            "Enter a valid 10-digit phone number."
                          );
                        },
                      })}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-light text-amber-300">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="enquiry-email" className={labelClass}>
                    Email Address{" "}
                    <span className="normal-case tracking-normal text-neutral-600">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={inputClass}
                    {...register("email", {
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Please enter a valid email address.",
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-light text-amber-300">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <span className={labelClass}>How did you find Alphamax?</span>
                  <div className="flex flex-wrap gap-2">
                    {REFERRAL_SOURCES.map((source) => (
                      <button
                        key={source}
                        type="button"
                        aria-pressed={selectedSource === source}
                        onClick={() =>
                          setValue("source", source, { shouldDirty: true })
                        }
                        className={chipClass(selectedSource === source)}
                      >
                        {source}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="enquiry-notes" className={labelClass}>
                    Your Vision / Special Requests{" "}
                    <span className="normal-case tracking-normal text-neutral-600">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    placeholder="Song ideas, grand entry theme, multi-day rituals, or questions..."
                    className={`${inputClass} resize-none`}
                    {...register("notes")}
                  />
                </div>

                <div className="border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowPreview((p) => !p)}
                    className="inline-flex items-center gap-2 text-[11px] font-light uppercase tracking-[0.2em] text-neutral-400 transition-colors hover:text-amber-300"
                  >
                    {showPreview ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        Hide WhatsApp message preview
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Preview WhatsApp message
                      </>
                    )}
                  </button>

                  {showPreview && (
                    <pre className="mt-3 max-h-48 overflow-y-auto whitespace-pre-wrap border border-white/10 bg-black/60 p-3.5 font-sans text-xs font-light leading-relaxed text-neutral-300">
                      {previewMessage}
                    </pre>
                  )}
                </div>
              </div>
            )}

            {/* Navigation controls */}
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/10 pt-6">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={goBack}
                  className="inline-flex min-h-[46px] items-center gap-2 border border-white/12 px-4 py-2.5 text-[11px] font-light uppercase tracking-[0.2em] text-neutral-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back
                </button>
              ) : (
                <p className="text-[11px] font-light text-neutral-500">
                  Takes under 60 seconds
                </p>
              )}

              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="group inline-flex min-h-[46px] items-center gap-2.5 bg-white px-6 py-2.5 text-xs font-medium uppercase tracking-[0.24em] text-neutral-950 transition-colors hover:bg-amber-300 sm:px-8"
                >
                  Continue
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              ) : (
                <button
                  type="submit"
                  className="group inline-flex min-h-[48px] items-center gap-2.5 bg-amber-400 px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-neutral-950 transition-colors hover:bg-amber-300 sm:px-8"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Send on WhatsApp
                </button>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
