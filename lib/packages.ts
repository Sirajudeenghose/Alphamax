import { CONTACT } from "@/lib/contact";

export type PackageTierId =
  | "combo-budget"
  | "gold-50k"
  | "full-wedding"
  | "corporate-festival";

export interface PackageTier {
  id: PackageTierId;
  indexLabel: string;
  name: string;
  shortName: string;
  tagline: string;
  badge?: string;
  featured?: boolean;
  priceLabel: string;
  priceNote: string;
  idealFor: string;
  unlocksHeadline: string;
  highlights: readonly string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export type ComparisonValue = boolean | string;

export interface ComparisonRow {
  category: string;
  label: string;
  values: Record<PackageTierId, ComparisonValue>;
}

export interface EstimatorOption {
  id: string;
  label: string;
  note: string;
  low: number;
  high: number;
}

export interface EstimatorMultiplierOption {
  id: string;
  label: string;
  note: string;
  multiplier: number;
}

export type AddonIconKey =
  | "sparkles"
  | "music"
  | "flower"
  | "disc"
  | "camera"
  | "film"
  | "users"
  | "clipboard";

export interface EstimatorAddon {
  id: string;
  label: string;
  valueNote: string;
  low: number;
  high: number;
  iconKey: AddonIconKey;
  scaleSensitive?: boolean;
  daySensitive?: boolean;
}

export interface EstimatorState {
  eventId: string;
  locationId: string;
  guestScaleId: string;
  daysId: string;
  addonIds: string[];
  clientName: string;
  eventDate: string;
}

export interface EstimateBreakdownItem {
  label: string;
  detail?: string;
  low: number;
  high: number;
}

export interface EstimateResult {
  low: number;
  high: number;
  label: string;
  tierId: PackageTierId;
  tierRecommendation: string;
  breakdown: EstimateBreakdownItem[];
}

export const PACKAGES: readonly PackageTier[] = [
  {
    id: "combo-budget",
    indexLabel: "01",
    name: "Combo / Essential",
    shortName: "Essential",
    tagline:
      "A focused celebration edit crafted for intimate functions and standout moments.",
    priceLabel: "Custom quote · focused scope",
    priceNote: "Tailored to selected highlights & venue",
    idealFor: "Engagements, intimate receptions & focused single-day celebrations",
    unlocksHeadline: "What this tier unlocks",
    highlights: [
      "Curated grand entry concept or welcome dance segment",
      "Essential SFX cueing (cold pyro / fog / snow options)",
      "Dedicated on-ground crew for your key show moments",
      "Direct coordination with venue & sound operator",
      "Modular upgrades for décor, DJ, or candid coverage",
    ],
    ctaLabel: "Request Essential Details on WhatsApp",
    whatsappMessage: `Hi ${CONTACT.brandName}! I'd like details and current availability for the *Combo / Essential* package. Could you share the inclusions brochure and indicative pricing for my event?`,
  },
  {
    id: "gold-50k",
    indexLabel: "02",
    name: "50K Gold Package",
    shortName: "50K Gold",
    tagline:
      "Our most talked-about reel tier — bringing signature stage energy, choreography, and SFX together.",
    badge: "Most Enquired",
    featured: true,
    priceLabel: "₹50,000 starting tier",
    priceNote: "Featured starting tier · inclusions customized per event",
    idealFor: "Weddings, receptions & sangeets wanting cinematic impact on a smart budget",
    unlocksHeadline: "What this tier unlocks",
    highlights: [
      "Featured reel package starting around the ₹50,000 tier",
      "Grand Entry & SFX sequence (sparklers, low fog, or snow effects)",
      "Welcome & couple dance choreography with rehearsal guidance",
      "Coordinated sound, lighting cueing & stage flow management",
      "Personal direction from Abdul Subhan & the Alphamax crew",
    ],
    ctaLabel: "Request 50K Gold Details on WhatsApp",
    whatsappMessage: `Hi ${CONTACT.brandName}! I saw the *50K Gold Package* featured on your site and reels. Could you share the latest inclusions, brochure, and availability for my upcoming celebration?`,
  },
  {
    id: "full-wedding",
    indexLabel: "03",
    name: "Signature A-to-Z Wedding",
    shortName: "A-to-Z Wedding",
    tagline:
      "End-to-end wedding direction across multi-day rituals — from first design sketch to final dance floor cue.",
    priceLabel: "Custom production quote",
    priceNote: "Quoted per wedding scale, days & Tamil Nadu venue",
    idealFor: "Full weddings & multi-day family celebrations across Kanchipuram & all over TN",
    unlocksHeadline: "What this tier unlocks",
    highlights: [
      "Complete A-to-Z planning, vendor alignment & run-of-show management",
      "Bespoke floral décor, stage styling & themed entry architecture",
      "Grand Entry & SFX paired with couple, family & welcome choreography",
      "Elite DJ system, curated lighting rig & high-energy reception flow",
      "Candid wedding photography & outdoor pre-wedding film options",
    ],
    ctaLabel: "Request A-to-Z Wedding Details on WhatsApp",
    whatsappMessage: `Hi ${CONTACT.brandName}! I'm interested in the *Signature A-to-Z Wedding* package. Please share your complete wedding brochure and let's discuss dates, venue, and scope.`,
  },
  {
    id: "corporate-festival",
    indexLabel: "04",
    name: "Corporate & Festival Production",
    shortName: "Corporate / Fest",
    tagline:
      "High-energy stage production, flashmobs, and cultural spectacles engineered for large crowds.",
    priceLabel: "Custom production quote",
    priceNote: "Built around crowd size, stage footprint & run-time",
    idealFor: "Corporate galas, college fests, Pongal festivals & public cultural shows",
    unlocksHeadline: "What this tier unlocks",
    highlights: [
      "Flashmobs, themed troupe performances & custom stage choreography",
      "Event production planning for cultural & Pongal festival showcases",
      "Pro-grade DJ sound, lighting direction & show-calling crew",
      "Special effects moments for launches, reveals & finale acts",
      "End-to-end artist, rehearsal & timeline management across TN",
    ],
    ctaLabel: "Request Corporate Details on WhatsApp",
    whatsappMessage: `Hi ${CONTACT.brandName}! I'd like to enquire about *Corporate & Festival Production* (stage, sound, flashmobs / cultural show). Could you share your profile and availability?`,
  },
] as const;

export const COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    category: "Event Direction",
    label: "Dedicated show-day crew & coordination",
    values: {
      "combo-budget": true,
      "gold-50k": true,
      "full-wedding": true,
      "corporate-festival": true,
    },
  },
  {
    category: "Event Direction",
    label: "Full A-to-Z planning & vendor management",
    values: {
      "combo-budget": false,
      "gold-50k": "Core cues",
      "full-wedding": true,
      "corporate-festival": true,
    },
  },
  {
    category: "Event Direction",
    label: "Multi-day run-of-show & timeline",
    values: {
      "combo-budget": false,
      "gold-50k": "Add-on",
      "full-wedding": true,
      "corporate-festival": "Per brief",
    },
  },
  {
    category: "Entertainment & Entry",
    label: "Grand Entries & SFX (sparkler / fog / snow)",
    values: {
      "combo-budget": "Focused",
      "gold-50k": true,
      "full-wedding": "Full suite",
      "corporate-festival": "Stage SFX",
    },
  },
  {
    category: "Entertainment & Entry",
    label: "Welcome & Couple Dance Choreography",
    values: {
      "combo-budget": "1 segment",
      "gold-50k": true,
      "full-wedding": "Full cast",
      "corporate-festival": "Add-on",
    },
  },
  {
    category: "Entertainment & Entry",
    label: "Flashmobs & Stage Performers",
    values: {
      "combo-budget": "Add-on",
      "gold-50k": "Add-on",
      "full-wedding": "Add-on",
      "corporate-festival": true,
    },
  },
  {
    category: "Atmosphere & Visuals",
    label: "Floral Décor & Stage Styling",
    values: {
      "combo-budget": "Add-on",
      "gold-50k": "Customizable",
      "full-wedding": true,
      "corporate-festival": "Stage theme",
    },
  },
  {
    category: "Atmosphere & Visuals",
    label: "Elite DJ Systems & Lighting Cueing",
    values: {
      "combo-budget": "Add-on",
      "gold-50k": "Customizable",
      "full-wedding": true,
      "corporate-festival": true,
    },
  },
  {
    category: "Atmosphere & Visuals",
    label: "Candid Photo & Outdoor Pre-Wedding Films",
    values: {
      "combo-budget": "Add-on",
      "gold-50k": "Add-on",
      "full-wedding": true,
      "corporate-festival": "Event coverage",
    },
  },
  {
    category: "Coverage & Support",
    label: "Travel across Tamil Nadu (outstation ready)",
    values: {
      "combo-budget": true,
      "gold-50k": true,
      "full-wedding": true,
      "corporate-festival": true,
    },
  },
  {
    category: "Coverage & Support",
    label: "Custom quotation after venue & date review",
    values: {
      "combo-budget": true,
      "gold-50k": true,
      "full-wedding": true,
      "corporate-festival": true,
    },
  },
] as const;

export const CUSTOM_SERVICES_LIST = [
  "A-to-Z Wedding Events",
  "Grand Entries & SFX (Sparkler, Fog, Snow)",
  "Welcome & Couple Dance Choreography",
  "Flashmobs & Stage Performers",
  "Floral Décor & Styling",
  "Elite DJ Systems",
  "Candid Wedding Photography & Outdoor Pre-Wedding Films",
  "Corporate & Festival Events (Pongal & Cultural Shows)",
] as const;

export const ESTIMATOR_EVENTS: readonly EstimatorOption[] = [
  {
    id: "wedding",
    label: "Wedding (A-to-Z)",
    note: "Ceremony, reception & key show direction",
    low: 35000,
    high: 55000,
  },
  {
    id: "reception",
    label: "Reception / Sangeet",
    note: "Evening stage flow, entry & celebration energy",
    low: 22000,
    high: 36000,
  },
  {
    id: "intimate",
    label: "Engagement / Intimate",
    note: "Focused single-function styling & highlights",
    low: 18000,
    high: 28000,
  },
  {
    id: "pre-wedding",
    label: "Pre-Wedding Film & Shoot",
    note: "Concept, direction & outdoor shoot coordination",
    low: 20000,
    high: 32000,
  },
  {
    id: "corporate",
    label: "Corporate / Festival",
    note: "Pongal festivals, cultural shows & stage productions",
    low: 40000,
    high: 65000,
  },
] as const;

export const ESTIMATOR_LOCATIONS: readonly EstimatorOption[] = [
  {
    id: "kanchipuram",
    label: "Kanchipuram Local",
    note: "Home base — no outstation travel surcharge",
    low: 0,
    high: 0,
  },
  {
    id: "chennai",
    label: "Chennai / Chengalpattu",
    note: "Crew & equipment transport across corridor",
    low: 5000,
    high: 10000,
  },
  {
    id: "pondicherry",
    label: "Pondicherry",
    note: "Outstation logistics & crew travel",
    low: 8000,
    high: 16000,
  },
  {
    id: "outstation-tn",
    label: "Outstation Tamil Nadu",
    note: "All over TN — travel & stay reviewed per date",
    low: 12000,
    high: 25000,
  },
] as const;

export const ESTIMATOR_GUEST_SCALES: readonly EstimatorMultiplierOption[] = [
  {
    id: "under-150",
    label: "Under 150",
    note: "Intimate gathering",
    multiplier: 1,
  },
  {
    id: "150-300",
    label: "150 – 300",
    note: "Classic celebration",
    multiplier: 1.12,
  },
  {
    id: "300-600",
    label: "300 – 600",
    note: "Large mandapam / hall",
    multiplier: 1.28,
  },
  {
    id: "600-plus",
    label: "600+",
    note: "Grand production scale",
    multiplier: 1.48,
  },
] as const;

export const ESTIMATOR_DAYS: readonly EstimatorMultiplierOption[] = [
  {
    id: "1-day",
    label: "1 Day",
    note: "Single main event",
    multiplier: 1,
  },
  {
    id: "2-days",
    label: "2 Days",
    note: "e.g. Muhurtham + Reception",
    multiplier: 1.55,
  },
  {
    id: "multi-day",
    label: "Multi-day (3+)",
    note: "Extended wedding / festival",
    multiplier: 2.1,
  },
] as const;

export const ESTIMATOR_ADDONS: readonly EstimatorAddon[] = [
  {
    id: "grand-entry-sfx",
    label: "Grand Entry & Cold Pyro/SFX",
    valueNote: "Sparkler fountains, low fog, snow & timed dramatic reveals",
    low: 12000,
    high: 24000,
    iconKey: "sparkles",
    daySensitive: true,
  },
  {
    id: "choreography",
    label: "Welcome & Couple Dance Choreography",
    valueNote: "Custom song mix, rehearsal guidance & performance direction",
    low: 10000,
    high: 22000,
    iconKey: "music",
  },
  {
    id: "decor-floral",
    label: "Stage Décor & Floral Styling",
    valueNote: "Themed backdrop framing, fresh florals & aisle accents",
    low: 25000,
    high: 65000,
    iconKey: "flower",
    scaleSensitive: true,
    daySensitive: true,
  },
  {
    id: "elite-dj",
    label: "Elite DJ & Lighting Rig",
    valueNote: "Console setup, concert-grade audio & synchronized lights",
    low: 18000,
    high: 38000,
    iconKey: "disc",
    scaleSensitive: true,
    daySensitive: true,
  },
  {
    id: "candid-photo-film",
    label: "Candid Photo & Highlight Film",
    valueNote: "Story-first coverage & cinematic wedding highlight edit",
    low: 30000,
    high: 60000,
    iconKey: "camera",
    daySensitive: true,
  },
  {
    id: "pre-wedding-shoot",
    label: "Outdoor Pre-Wedding Shoot",
    valueNote: "Location planning, direction & styled teaser film",
    low: 18000,
    high: 35000,
    iconKey: "film",
  },
  {
    id: "flashmob-performers",
    label: "Flashmob / Stage Performers",
    valueNote: "High-energy trained crew for surprise drops & cultural sets",
    low: 15000,
    high: 35000,
    iconKey: "users",
    scaleSensitive: true,
  },
  {
    id: "full-coordination",
    label: "Full A-to-Z Coordination",
    valueNote: "Vendor management, run-of-show calling & end-to-end supervision",
    low: 22000,
    high: 45000,
    iconKey: "clipboard",
    scaleSensitive: true,
    daySensitive: true,
  },
] as const;

export const DEFAULT_ESTIMATOR_STATE: EstimatorState = {
  eventId: "wedding",
  locationId: "kanchipuram",
  guestScaleId: "150-300",
  daysId: "1-day",
  addonIds: ["grand-entry-sfx", "choreography"],
  clientName: "",
  eventDate: "",
};

const inrFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  return `₹${inrFormatter.format(amount)}`;
}

function roundToNearest(value: number, step: number): number {
  return Math.round(value / step) * step;
}

export function computeEstimateRange(state: EstimatorState): EstimateResult {
  const event =
    ESTIMATOR_EVENTS.find((e) => e.id === state.eventId) ?? ESTIMATOR_EVENTS[0];
  const location =
    ESTIMATOR_LOCATIONS.find((l) => l.id === state.locationId) ??
    ESTIMATOR_LOCATIONS[0];
  const guestScale =
    ESTIMATOR_GUEST_SCALES.find((g) => g.id === state.guestScaleId) ??
    ESTIMATOR_GUEST_SCALES[0];
  const days =
    ESTIMATOR_DAYS.find((d) => d.id === state.daysId) ?? ESTIMATOR_DAYS[0];
  const selectedAddons = ESTIMATOR_ADDONS.filter((a) =>
    state.addonIds.includes(a.id)
  );

  // Base event direction adjusted for days and guest scale gently
  const baseScaleFactor = 1 + (guestScale.multiplier - 1) * 0.55;
  const baseDayFactor = 1 + (days.multiplier - 1) * 0.65;
  const baseLow = roundToNearest(event.low * baseScaleFactor * baseDayFactor, 1000);
  const baseHigh = roundToNearest(
    event.high * baseScaleFactor * baseDayFactor,
    1000
  );

  const breakdown: EstimateBreakdownItem[] = [
    {
      label: event.label,
      detail: `${days.label} · ${guestScale.label} guests`,
      low: baseLow,
      high: baseHigh,
    },
  ];

  let totalLow = baseLow;
  let totalHigh = baseHigh;

  for (const addon of selectedAddons) {
    const scaleFactor = addon.scaleSensitive ? guestScale.multiplier : 1;
    const dayFactor = addon.daySensitive ? 1 + (days.multiplier - 1) * 0.55 : 1;
    const addonLow = roundToNearest(addon.low * scaleFactor * dayFactor, 1000);
    const addonHigh = roundToNearest(addon.high * scaleFactor * dayFactor, 1000);

    totalLow += addonLow;
    totalHigh += addonHigh;

    breakdown.push({
      label: addon.label,
      low: addonLow,
      high: addonHigh,
    });
  }

  if (location.high > 0) {
    totalLow += location.low;
    totalHigh += location.high;
    breakdown.push({
      label: `Travel & Logistics (${location.label})`,
      low: location.low,
      high: location.high,
    });
  }

  const low = roundToNearest(totalLow, 5000);
  const high = Math.max(low + 10000, roundToNearest(totalHigh, 5000));

  let tierId: PackageTierId;
  let tierRecommendation: string;

  if (event.id === "corporate") {
    tierId = "corporate-festival";
    tierRecommendation = "Corporate & Festival Production";
  } else if (
    high >= 165000 ||
    days.id === "multi-day" ||
    (state.addonIds.includes("full-coordination") && selectedAddons.length >= 4)
  ) {
    tierId = "full-wedding";
    tierRecommendation = "Signature A-to-Z Wedding";
  } else if (low <= 45000 && high <= 65000 && selectedAddons.length <= 1) {
    tierId = "combo-budget";
    tierRecommendation = "Combo / Essential";
  } else {
    tierId = "gold-50k";
    tierRecommendation = "50K Gold Package";
  }

  return {
    low,
    high,
    label: `${formatINR(low)} – ${formatINR(high)}`,
    tierId,
    tierRecommendation,
    breakdown,
  };
}

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return "";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatEstimatorWhatsAppMessage(
  state: EstimatorState,
  result: EstimateResult
): string {
  const event =
    ESTIMATOR_EVENTS.find((e) => e.id === state.eventId) ?? ESTIMATOR_EVENTS[0];
  const location =
    ESTIMATOR_LOCATIONS.find((l) => l.id === state.locationId) ??
    ESTIMATOR_LOCATIONS[0];
  const guestScale =
    ESTIMATOR_GUEST_SCALES.find((g) => g.id === state.guestScaleId) ??
    ESTIMATOR_GUEST_SCALES[0];
  const days =
    ESTIMATOR_DAYS.find((d) => d.id === state.daysId) ?? ESTIMATOR_DAYS[0];
  const selectedAddons = ESTIMATOR_ADDONS.filter((a) =>
    state.addonIds.includes(a.id)
  );

  const lines: string[] = [
    `*Event Scope Estimate — ${CONTACT.brandName}*`,
    `────────────────────`,
  ];

  if (state.clientName.trim()) {
    lines.push(`*Name:* ${state.clientName.trim()}`);
  }
  if (state.eventDate) {
    lines.push(`*Event Date:* ${formatReadableDate(state.eventDate)}`);
  }

  lines.push(
    `*Event Type:* ${event.label}`,
    `*Location:* ${location.label}`,
    `*Duration:* ${days.label}`,
    `*Expected Guests:* ${guestScale.label}`
  );

  if (selectedAddons.length > 0) {
    lines.push(``, `*Selected Add-Ons:*`);
    for (const addon of selectedAddons) {
      lines.push(`• ${addon.label}`);
    }
  } else {
    lines.push(`*Selected Add-Ons:* Core event direction only`);
  }

  lines.push(
    ``,
    `*Recommended Tier:* ${result.tierRecommendation}`,
    `*Indicative Estimate:* ${result.label}`,
    ``,
    `_Indicative ballpark from alphamax website — please review my venue & date and share a confirmed quote._`
  );

  return lines.join("\n");
}
