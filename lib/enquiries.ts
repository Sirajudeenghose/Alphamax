import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type EnquiryStatus =
  | "new"
  | "contacted"
  | "quoted"
  | "booked"
  | "archived";

export interface EnquiryStatusMeta {
  value: EnquiryStatus;
  label: string;
  badgeClassName: string;
  dotClassName: string;
}

export const ENQUIRY_STATUSES: readonly EnquiryStatusMeta[] = [
  {
    value: "new",
    label: "New",
    badgeClassName:
      "border-amber-400/40 bg-amber-400/10 text-amber-300",
    dotClassName: "bg-amber-400",
  },
  {
    value: "contacted",
    label: "Contacted",
    badgeClassName:
      "border-sky-400/35 bg-sky-400/10 text-sky-300",
    dotClassName: "bg-sky-400",
  },
  {
    value: "quoted",
    label: "Quoted",
    badgeClassName:
      "border-violet-400/35 bg-violet-400/10 text-violet-300",
    dotClassName: "bg-violet-400",
  },
  {
    value: "booked",
    label: "Booked",
    badgeClassName:
      "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
    dotClassName: "bg-emerald-400",
  },
  {
    value: "archived",
    label: "Archived",
    badgeClassName:
      "border-white/15 bg-white/5 text-neutral-400",
    dotClassName: "bg-neutral-500",
  },
] as const;

export const ENQUIRY_STATUS_VALUES: readonly EnquiryStatus[] =
  ENQUIRY_STATUSES.map((s) => s.value);

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };

export interface EnquiryRecord {
  id: string;
  created_at: string;
  status: EnquiryStatus;
  client_name: string;
  phone: string;
  email: string | null;
  event_type: string;
  services: string[];
  package_tier: string | null;
  event_date: string | null;
  date_flexible: boolean;
  city: string | null;
  custom_city: string | null;
  venue_name: string | null;
  guest_count: string | null;
  budget: string | null;
  source: string | null;
  notes: string | null;
  internal_notes: string;
  estimator_summary: Record<string, JsonValue> | null;
}

export interface CreateEnquiryInput {
  client_name: string;
  phone: string;
  email: string | null;
  event_type: string;
  services: string[];
  package_tier: string | null;
  event_date: string | null;
  date_flexible: boolean;
  city: string | null;
  custom_city: string | null;
  venue_name: string | null;
  guest_count: string | null;
  budget: string | null;
  source: string | null;
  notes: string | null;
  estimator_summary: Record<string, JsonValue> | null;
}

export type ValidationResult<T> = { data: T } | { error: string };

export function isEnquiryStatus(value: unknown): value is EnquiryStatus {
  return (
    typeof value === "string" &&
    (ENQUIRY_STATUS_VALUES as readonly string[]).includes(value)
  );
}

export function getStatusMeta(status: EnquiryStatus): EnquiryStatusMeta {
  return (
    ENQUIRY_STATUSES.find((entry) => entry.value === status) ??
    ENQUIRY_STATUSES[0]
  );
}

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  return Boolean(url && anonKey);
}

export function hasServiceRoleKey(): boolean {
  return Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY?.trim());
}

export function getAdminSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !key) {
    return null;
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return null;
  }
  return value as Record<string, unknown>;
}

function readOptionalString(
  obj: Record<string, unknown>,
  snakeKey: string,
  camelKey: string,
  maxLength: number
): string | null {
  const raw = obj[snakeKey] !== undefined ? obj[snakeKey] : obj[camelKey];
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, maxLength);
}

function readBoolean(
  obj: Record<string, unknown>,
  snakeKey: string,
  camelKey: string
): boolean {
  const raw = obj[snakeKey] !== undefined ? obj[snakeKey] : obj[camelKey];
  return raw === true;
}

function isJsonValue(value: unknown): value is JsonValue {
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return typeof value !== "number" || Number.isFinite(value);
  }
  if (Array.isArray(value)) {
    return value.every(isJsonValue);
  }
  if (typeof value === "object") {
    return Object.values(value as Record<string, unknown>).every(isJsonValue);
  }
  return false;
}

function sanitizeEstimatorSummary(
  raw: unknown
): Record<string, JsonValue> | null {
  const record = asRecord(raw);
  if (!record) return null;
  const result: Record<string, JsonValue> = {};
  for (const [key, value] of Object.entries(record).slice(0, 40)) {
    if (isJsonValue(value)) {
      result[key.slice(0, 80)] = value;
    }
  }
  return Object.keys(result).length > 0 ? result : null;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiryPayload(
  raw: unknown
): ValidationResult<CreateEnquiryInput> {
  const obj = asRecord(raw);
  if (!obj) {
    return { error: "Request body must be a JSON object." };
  }

  const clientName = readOptionalString(obj, "client_name", "clientName", 120);
  if (!clientName || clientName.length < 2) {
    return { error: "Please provide a valid client name." };
  }

  const phone = readOptionalString(obj, "phone", "phone", 32);
  const phoneDigits = phone ? phone.replace(/\D/g, "") : "";
  if (!phone || phoneDigits.length < 7 || phoneDigits.length > 15) {
    return { error: "Please provide a valid phone number." };
  }

  const email = readOptionalString(obj, "email", "email", 160);
  if (email && !EMAIL_PATTERN.test(email)) {
    return { error: "Please provide a valid email address." };
  }

  const eventType = readOptionalString(obj, "event_type", "eventType", 120);
  if (!eventType) {
    return { error: "Please select an event type." };
  }

  const rawServices = obj.services;
  let services: string[] = [];
  if (rawServices !== undefined) {
    if (!Array.isArray(rawServices)) {
      return { error: "Services must be an array of strings." };
    }
    services = rawServices
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim().slice(0, 120))
      .filter((item) => item.length > 0)
      .slice(0, 20);
  }

  const estimatorSummaryRaw =
    obj.estimator_summary !== undefined
      ? obj.estimator_summary
      : obj.estimatorSummary;

  return {
    data: {
      client_name: clientName,
      phone,
      email,
      event_type: eventType,
      services,
      package_tier: readOptionalString(obj, "package_tier", "packageTier", 80),
      event_date: readOptionalString(obj, "event_date", "eventDate", 60),
      date_flexible: readBoolean(obj, "date_flexible", "dateFlexible"),
      city: readOptionalString(obj, "city", "city", 100),
      custom_city: readOptionalString(obj, "custom_city", "customCity", 100),
      venue_name: readOptionalString(obj, "venue_name", "venueName", 160),
      guest_count: readOptionalString(obj, "guest_count", "guestCount", 60),
      budget: readOptionalString(obj, "budget", "budget", 60),
      source: readOptionalString(obj, "source", "source", 80),
      notes: readOptionalString(obj, "notes", "notes", 3000),
      estimator_summary: sanitizeEstimatorSummary(estimatorSummaryRaw),
    },
  };
}
