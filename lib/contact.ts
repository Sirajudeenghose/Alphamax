export const CONTACT = {
  phoneDisplay: "+91 90251 61757",
  phoneHref: "tel:+919025161757",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ||
    "919025161757",
  instagramHandle: "@alphamax_company",
  instagramUrl: "https://www.instagram.com/alphamax_company/",
  address: "Kanchipuram, Tamil Nadu · All Over TN",
  brandName: "Alphamax",
} as const;

export const EVENT_TYPES = [
  "Wedding (A-to-Z)",
  "Reception / Sangeet",
  "Dance & Choreography",
  "Pre-Wedding Shoot",
  "Corporate / Festival",
  "Other Celebration",
] as const;

export const SERVICE_OPTIONS = [
  "Grand Entry & SFX",
  "Welcome & Couple Dance",
  "Décor & Styling",
  "Elite DJ & Sound",
  "Candid Photo & Film",
  "Full A-to-Z Planning",
] as const;

export const PACKAGE_TIERS = [
  { id: "custom", label: "Custom Quote", note: "Tailored to your event" },
  { id: "gold-50k", label: "50K Gold Package", note: "Popular combo tier" },
  { id: "budget", label: "Combo / Budget", note: "Essential highlights" },
  { id: "grand", label: "Grand / Luxury", note: "Multi-day production" },
] as const;

export const CITY_OPTIONS = [
  "Kanchipuram",
  "Chennai",
  "Pondicherry",
  "Chengalpattu / Tambaram",
  "Other (All TN)",
] as const;

export const GUEST_BANDS = [
  "Under 150",
  "150 – 300",
  "300 – 600",
  "600+",
] as const;

export const BUDGET_BANDS = [
  "Under ₹50K",
  "₹50K – ₹1.5L",
  "₹1.5L – ₹3L",
  "₹3L+",
  "Decide on Call",
] as const;

export const REFERRAL_SOURCES = [
  "Instagram",
  "Friend / Family",
  "Live Show",
  "Google Search",
] as const;

export interface EnquiryFormValues {
  eventType: string;
  services: string[];
  packageTier: string;
  eventDate: string;
  dateFlexible: boolean;
  city: string;
  customCity: string;
  venueName: string;
  guestCount: string;
  budget: string;
  clientName: string;
  phone: string;
  email: string;
  source: string;
  notes: string;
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

export function formatEnquiryMessage(values: EnquiryFormValues): string {
  const location =
    values.city === "Other (All TN)" && values.customCity.trim()
      ? `${values.customCity.trim()}, Tamil Nadu`
      : values.city || "Not specified";

  const dateLine = values.dateFlexible
    ? "Flexible / To be decided"
    : values.eventDate
      ? formatReadableDate(values.eventDate)
      : "Not specified";

  const packageLabel =
    PACKAGE_TIERS.find((tier) => tier.id === values.packageTier)?.label ??
    values.packageTier;

  const lines: string[] = [
    `*New Event Enquiry — ${CONTACT.brandName}*`,
    `────────────────────`,
    `*Name:* ${values.clientName.trim()}`,
    `*Phone:* ${values.phone.trim()}`,
  ];

  if (values.email.trim()) {
    lines.push(`*Email:* ${values.email.trim()}`);
  }

  lines.push(
    ``,
    `*Event Type:* ${values.eventType}`,
    `*Package:* ${packageLabel}`
  );

  if (values.services.length > 0) {
    lines.push(`*Services:* ${values.services.join(", ")}`);
  }

  lines.push(`*Event Date:* ${dateLine}`, `*Location:* ${location}`);

  if (values.venueName.trim()) {
    lines.push(`*Venue:* ${values.venueName.trim()}`);
  }

  if (values.guestCount) {
    lines.push(`*Guests:* ${values.guestCount}`);
  }

  if (values.budget) {
    lines.push(`*Est. Budget:* ${values.budget}`);
  }

  if (values.source) {
    lines.push(`*Found via:* ${values.source}`);
  }

  if (values.notes.trim()) {
    lines.push(``, `*Vision / Notes:*`, values.notes.trim());
  }

  lines.push(
    ``,
    `Sent via alphamax website — please share availability & package details.`
  );

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildQuickWhatsAppUrl(contextText?: string): string {
  const message =
    contextText ??
    `Hi ${CONTACT.brandName}! I'd like to check date availability and packages for an upcoming event.`;
  return buildWhatsAppUrl(message);
}
