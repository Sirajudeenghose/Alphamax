"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Camera,
  Check,
  ClipboardCheck,
  Copy,
  Disc3,
  Film,
  Flower2,
  MapPin,
  Music2,
  Printer,
  RotateCcw,
  Sparkles,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { buildWhatsAppUrl } from "@/lib/contact";
import {
  DEFAULT_ESTIMATOR_STATE,
  ESTIMATOR_ADDONS,
  ESTIMATOR_DAYS,
  ESTIMATOR_EVENTS,
  ESTIMATOR_GUEST_SCALES,
  ESTIMATOR_LOCATIONS,
  computeEstimateRange,
  formatEstimatorWhatsAppMessage,
  formatINR,
  type AddonIconKey,
  type EstimatorState,
} from "@/lib/packages";

const ADDON_ICONS: Record<AddonIconKey, LucideIcon> = {
  sparkles: Sparkles,
  music: Music2,
  flower: Flower2,
  disc: Disc3,
  camera: Camera,
  film: Film,
  users: Users,
  clipboard: ClipboardCheck,
};

function selectCardClass(active: boolean) {
  return [
    "relative flex flex-col items-start border p-4 text-left transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-amber-400/50",
    active
      ? "border-amber-400/65 bg-amber-400/[0.09] text-white shadow-[inset_0_0_0_1px_rgba(251,191,36,0.12)]"
      : "border-white/10 bg-neutral-950/70 text-neutral-300 hover:border-white/25 hover:bg-white/[0.03]",
  ].join(" ");
}

const sectionEyebrowClass =
  "text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/85 sm:text-[11px]";

const inputClass =
  "w-full border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base font-light text-white placeholder:text-neutral-600 transition-colors focus:border-amber-400/60 focus:bg-white/[0.05] focus:outline-none focus:ring-1 focus:ring-amber-400/25 sm:text-sm";

export function PackageEstimator() {
  const reduced = useReducedMotion();
  const [state, setState] = useState<EstimatorState>(DEFAULT_ESTIMATOR_STATE);
  const [copied, setCopied] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);

  const result = useMemo(() => computeEstimateRange(state), [state]);
  const whatsappMessage = useMemo(
    () => formatEstimatorWhatsAppMessage(state, result),
    [state, result]
  );
  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(whatsappMessage),
    [whatsappMessage]
  );

  const minDate = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }, []);

  function toggleAddon(addonId: string) {
    setState((prev) => ({
      ...prev,
      addonIds: prev.addonIds.includes(addonId)
        ? prev.addonIds.filter((id) => id !== addonId)
        : [...prev.addonIds, addonId],
    }));
  }

  function handleReset() {
    setState(DEFAULT_ESTIMATOR_STATE);
    setSentNotice(false);
    setCopied(false);
  }

  async function handleCopyBreakdown() {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function handlePrint() {
    window.print();
  }

  function handleSendWhatsApp() {
    setSentNotice(true);

    // Non-blocking best-effort backup enquiry log
    try {
      const event = ESTIMATOR_EVENTS.find((e) => e.id === state.eventId);
      const location = ESTIMATOR_LOCATIONS.find(
        (l) => l.id === state.locationId
      );
      const guestScale = ESTIMATOR_GUEST_SCALES.find(
        (g) => g.id === state.guestScaleId
      );
      const days = ESTIMATOR_DAYS.find((d) => d.id === state.daysId);
      const selectedAddonLabels = ESTIMATOR_ADDONS.filter((a) =>
        state.addonIds.includes(a.id)
      ).map((a) => a.label);

      void fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "estimator",
          client_name: state.clientName.trim() || undefined,
          event_date: state.eventDate || undefined,
          event_type: event?.label,
          location: location?.label,
          duration: days?.label,
          guest_scale: guestScale?.label,
          recommended_tier: result.tierRecommendation,
          indicative_range: result.label,
          addons: selectedAddonLabels,
          estimator_summary: whatsappMessage,
        }),
      }).catch(() => {
        // Silent best-effort backup; WhatsApp remains the primary channel.
      });
    } catch {
      // Never block WhatsApp handoff.
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  const numberTransition = reduced
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div className="relative pb-24 lg:pb-8">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left interactive controls */}
        <div className="space-y-12 lg:col-span-7 print:hidden">
          {/* Step 01: Event Type */}
          <fieldset>
            <legend className="mb-5 flex w-full items-baseline justify-between border-b border-white/10 pb-3">
              <span className={sectionEyebrowClass}>01 · Event Type</span>
              <span className="text-xs font-light text-neutral-500">
                Choose primary celebration
              </span>
            </legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ESTIMATOR_EVENTS.map((event) => {
                const active = state.eventId === event.id;
                return (
                  <button
                    key={event.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      setState((prev) => ({ ...prev, eventId: event.id }))
                    }
                    className={selectCardClass(active)}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-sm font-light tracking-tight text-white">
                        {event.label}
                      </span>
                      {active && (
                        <Check
                          className="h-4 w-4 shrink-0 text-amber-300"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <span className="mt-1.5 text-xs font-light leading-relaxed text-neutral-400">
                      {event.note}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Step 02: City / Travel Zone */}
          <fieldset>
            <legend className="mb-5 flex w-full items-baseline justify-between border-b border-white/10 pb-3">
              <span className={sectionEyebrowClass}>
                02 · City / Travel Zone
              </span>
              <span className="text-xs font-light text-neutral-500">
                Kanchipuram &amp; all over TN
              </span>
            </legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ESTIMATOR_LOCATIONS.map((loc) => {
                const active = state.locationId === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      setState((prev) => ({ ...prev, locationId: loc.id }))
                    }
                    className={selectCardClass(active)}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-light tracking-tight text-white">
                        <MapPin
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? "text-amber-300" : "text-neutral-500"
                          }`}
                          aria-hidden="true"
                        />
                        {loc.label}
                      </span>
                      {loc.high === 0 ? (
                        <span className="text-[10px] font-light uppercase tracking-[0.2em] text-amber-300/80">
                          Base
                        </span>
                      ) : (
                        <span className="text-[11px] font-light tabular-nums text-neutral-500">
                          +{formatINR(loc.low)}–{formatINR(loc.high)}
                        </span>
                      )}
                    </div>
                    <span className="mt-1.5 text-xs font-light leading-relaxed text-neutral-400">
                      {loc.note}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Step 03: Days & Guest Scale */}
          <div className="space-y-8">
            <fieldset>
              <legend className="mb-5 flex w-full items-baseline justify-between border-b border-white/10 pb-3">
                <span className={sectionEyebrowClass}>03 · Duration</span>
                <span className="text-xs font-light text-neutral-500">
                  Event days covered
                </span>
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {ESTIMATOR_DAYS.map((day) => {
                  const active = state.daysId === day.id;
                  return (
                    <button
                      key={day.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setState((prev) => ({ ...prev, daysId: day.id }))
                      }
                      className={selectCardClass(active)}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-sm font-light tracking-tight text-white">
                          {day.label}
                        </span>
                        {active && (
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-amber-300"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <span className="mt-1 text-xs font-light text-neutral-400">
                        {day.note}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-5 flex w-full items-baseline justify-between border-b border-white/10 pb-3">
                <span className={sectionEyebrowClass}>04 · Guest Scale</span>
                <span className="text-xs font-light text-neutral-500">
                  Approximate crowd size
                </span>
              </legend>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {ESTIMATOR_GUEST_SCALES.map((scale) => {
                  const active = state.guestScaleId === scale.id;
                  return (
                    <button
                      key={scale.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          guestScaleId: scale.id,
                        }))
                      }
                      className={selectCardClass(active)}
                    >
                      <span className="text-sm font-light tabular-nums tracking-tight text-white">
                        {scale.label}
                      </span>
                      <span className="mt-1 text-[11px] font-light text-neutral-400">
                        {scale.note}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Step 05: Toggleable Add-on Cards */}
          <fieldset>
            <legend className="mb-5 flex w-full items-baseline justify-between border-b border-white/10 pb-3">
              <span className={sectionEyebrowClass}>
                05 · Experiences &amp; Add-Ons
              </span>
              <span className="text-xs font-light text-neutral-500">
                {state.addonIds.length} selected
              </span>
            </legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ESTIMATOR_ADDONS.map((addon) => {
                const active = state.addonIds.includes(addon.id);
                const Icon = ADDON_ICONS[addon.iconKey];
                return (
                  <button
                    key={addon.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleAddon(addon.id)}
                    className={`group ${selectCardClass(active)} min-h-[112px] justify-between`}
                  >
                    <div className="flex w-full items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
                            active
                              ? "border-amber-400/50 bg-amber-400/15 text-amber-300"
                              : "border-white/10 bg-white/[0.03] text-neutral-400 group-hover:text-white"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="block text-sm font-light leading-snug tracking-tight text-white">
                            {addon.label}
                          </span>
                          <span className="mt-1 block text-xs font-light leading-relaxed text-neutral-400">
                            {addon.valueNote}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors ${
                          active
                            ? "border-amber-400 bg-amber-400 text-neutral-950"
                            : "border-white/20 text-transparent"
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    </div>

                    <div className="mt-4 flex w-full items-center justify-between border-t border-white/5 pt-2.5 text-[11px] font-light tabular-nums">
                      <span className="text-neutral-500">Indicative add</span>
                      <span
                        className={
                          active ? "text-amber-300/95" : "text-neutral-400"
                        }
                      >
                        +{formatINR(addon.low)} – {formatINR(addon.high)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 text-[11px] font-light uppercase tracking-[0.22em] text-neutral-500 transition-colors hover:text-amber-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Estimator
            </button>
          </div>
        </div>

        {/* Right sticky live summary card */}
        <aside
          id="estimate-summary"
          aria-label="Indicative estimate summary"
          className="scroll-mt-24 lg:sticky lg:top-24 lg:col-span-5 print:col-span-12"
        >
          <div className="relative overflow-hidden border border-white/15 bg-neutral-950 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-7 print:border-neutral-300 print:bg-white print:text-black print:shadow-none">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/80 to-transparent print:hidden"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-amber-500/[0.08] blur-3xl print:hidden"
              aria-hidden="true"
            />

            {/* Header */}
            <div className="relative flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-light uppercase tracking-[0.28em] text-amber-300/90 print:text-neutral-600">
                  Indicative Investment Range
                </p>
                <motion.p
                  key={result.label}
                  initial={reduced ? false : { opacity: 0.45, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={numberTransition}
                  className="mt-2.5 text-3xl font-light tabular-nums tracking-tight text-white sm:text-4xl print:text-black"
                >
                  {result.label}
                </motion.p>
              </div>
            </div>

            <p className="mt-2.5 text-[11px] font-light leading-relaxed text-neutral-400 print:text-neutral-600">
              Indicative estimate — final quote confirmed on WhatsApp after
              venue &amp; date review.
            </p>

            {/* Recommended Tier Badge */}
            <div className="mt-5 flex items-center justify-between gap-3 border border-amber-400/30 bg-amber-400/[0.06] px-4 py-3 print:border-neutral-300 print:bg-neutral-50">
              <div>
                <span className="block text-[10px] font-light uppercase tracking-[0.24em] text-amber-300/80 print:text-neutral-600">
                  Recommended Tier
                </span>
                <span className="mt-0.5 block text-sm font-light tracking-tight text-white print:text-black">
                  {result.tierRecommendation}
                </span>
              </div>
              <Link
                href="/packages"
                className="inline-flex shrink-0 items-center gap-1 text-[10px] font-light uppercase tracking-[0.2em] text-amber-300 transition-colors hover:text-amber-200 print:hidden"
              >
                Compare
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>

            {/* Itemized breakdown */}
            <div className="mt-6 border-t border-white/10 pt-5 print:border-neutral-200">
              <p className="mb-3 text-[10px] font-light uppercase tracking-[0.26em] text-neutral-500">
                Scope Breakdown
              </p>
              <ul className="space-y-2.5 text-xs font-light">
                {result.breakdown.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start justify-between gap-4"
                  >
                    <div>
                      <span className="block text-neutral-200 print:text-neutral-900">
                        {item.label}
                      </span>
                      {item.detail && (
                        <span className="mt-0.5 block text-[11px] text-neutral-500">
                          {item.detail}
                        </span>
                      )}
                    </div>
                    <span className="shrink-0 tabular-nums text-neutral-400 print:text-neutral-700">
                      {formatINR(item.low)} – {formatINR(item.high)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Optional lead details for faster quote */}
            <div className="mt-6 space-y-3 border-t border-white/10 pt-5 print:border-neutral-200">
              <p className="text-[10px] font-light uppercase tracking-[0.26em] text-neutral-500">
                Optional · Speed Up Your Quote
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="estimator-name"
                    className="mb-1.5 flex items-center gap-1.5 text-[10px] font-light uppercase tracking-[0.2em] text-neutral-400 print:text-neutral-600"
                  >
                    <User className="h-3 w-3" aria-hidden="true" />
                    Your Name
                  </label>
                  <input
                    id="estimator-name"
                    type="text"
                    value={state.clientName}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        clientName: e.target.value,
                      }))
                    }
                    placeholder="e.g. Karthik & Sneha"
                    className={`${inputClass} print:border-neutral-300 print:bg-white print:text-black`}
                  />
                </div>
                <div>
                  <label
                    htmlFor="estimator-date"
                    className="mb-1.5 flex items-center gap-1.5 text-[10px] font-light uppercase tracking-[0.2em] text-neutral-400 print:text-neutral-600"
                  >
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    Event Date
                  </label>
                  <input
                    id="estimator-date"
                    type="date"
                    min={minDate}
                    value={state.eventDate}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        eventDate: e.target.value,
                      }))
                    }
                    style={{ colorScheme: "dark" }}
                    className={`${inputClass} print:border-neutral-300 print:bg-white print:text-black`}
                  />
                </div>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 space-y-2.5 print:hidden">
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 bg-amber-400 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-neutral-950 transition-colors hover:bg-amber-300"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Send Estimate to WhatsApp
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyBreakdown}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 border border-white/12 bg-white/[0.02] px-3 py-2 text-[11px] font-light uppercase tracking-[0.16em] text-neutral-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-amber-300"
                        aria-hidden="true"
                      />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Breakdown
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 border border-white/12 bg-white/[0.02] px-3 py-2 text-[11px] font-light uppercase tracking-[0.16em] text-neutral-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  Print / Save PDF
                </button>
              </div>

              {sentNotice && (
                <p className="pt-1 text-center text-[11px] font-light text-amber-300/90">
                  WhatsApp opened with your itemized estimate. Tap send to
                  confirm availability!
                </p>
              )}
            </div>

            <p className="mt-5 border-t border-white/5 pt-4 text-[11px] font-light leading-relaxed text-neutral-500 print:border-neutral-200">
              Ballpark ranges are illustrative planning bands based on typical
              Tamil Nadu event scopes — not a binding invoice. Final pricing
              depends on venue, date, travel, décor volume, and custom
              requirements.
            </p>
          </div>
        </aside>
      </div>

      {/* Mobile sticky summary bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-black/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden print:hidden">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="block text-[9px] font-light uppercase tracking-[0.24em] text-amber-300/90">
              Indicative Range
            </span>
            <span className="block truncate text-base font-light tabular-nums tracking-tight text-white">
              {result.label}
            </span>
          </div>
          <a
            href="#estimate-summary"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 bg-amber-400 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-950"
          >
            View Summary
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
