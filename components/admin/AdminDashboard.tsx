"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  Check,
  Copy,
  Eye,
  EyeOff,
  Inbox,
  KeyRound,
  LogOut,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  Sparkles,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { CONTACT } from "@/lib/contact";
import {
  ENQUIRY_STATUSES,
  type EnquiryRecord,
  type EnquiryStatus,
  type JsonValue,
  getStatusMeta,
} from "@/lib/enquiries";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const SESSION_SECRET_KEY = "alphamax_admin_secret";

const emptySubscribe = () => () => {};

type StatusFilter = "all" | EnquiryStatus;

interface EnquiriesResponse {
  configured?: boolean;
  supabaseConfigured?: boolean;
  usingServiceRole?: boolean;
  enquiries?: EnquiryRecord[];
  error?: string;
}

interface PatchResponse {
  ok?: boolean;
  enquiry?: EnquiryRecord;
  error?: string;
}

function formatDateTime(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatEventDate(record: EnquiryRecord): string {
  if (record.date_flexible) return "Flexible / TBD";
  if (!record.event_date) return "Not specified";
  const parsed = new Date(`${record.event_date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return record.event_date;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatLocation(record: EnquiryRecord): string {
  if (record.city === "Other (All TN)" && record.custom_city?.trim()) {
    return `${record.custom_city.trim()}, TN`;
  }
  return record.city || record.custom_city || "Not specified";
}

function normalizePhoneDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function buildLeadWhatsAppHref(record: EnquiryRecord): string {
  const digits = normalizePhoneDigits(record.phone);
  const message = `Hi ${record.client_name}, this is ${CONTACT.brandName} following up on your ${record.event_type} enquiry. When is a good time to share availability and tailored package details?`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

function buildLeadCallHref(phone: string): string {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("+")) return `tel:+${digits}`;
  if (digits.length === 10) return `tel:+91${digits}`;
  return `tel:${digits}`;
}

function formatJsonSummaryValue(value: JsonValue): string {
  if (value === null) return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }
  if (Array.isArray(value)) {
    return value.map((item) => formatJsonSummaryValue(item)).join(", ");
  }
  return Object.entries(value)
    .map(([k, v]) => `${k}: ${formatJsonSummaryValue(v)}`)
    .join(" · ");
}

function formatSummaryLabel(key: string): string {
  return key
    .replace(/[_-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .trim();
}

export function AdminDashboard() {
  const [secretInput, setSecretInput] = useState("");
  const [showSecret, setShowSecret] = useState(false);
  const [activeSecret, setActiveSecret] = useState<string | null>(null);
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [supabaseConfigured, setSupabaseConfigured] = useState(true);
  const [usingServiceRole, setUsingServiceRole] = useState(true);
  const [setupRequired, setSetupRequired] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [dataError, setDataError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingIds, setUpdatingIds] = useState<Record<string, boolean>>({});
  const [toast, setToast] = useState<{
    kind: "success" | "error";
    message: string;
  } | null>(null);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<EnquiryStatus>("new");
  const [draftNotes, setDraftNotes] = useState("");
  const [savingDetail, setSavingDetail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const selectedEnquiry = useMemo(
    () => enquiries.find((item) => item.id === selectedId) ?? null,
    [enquiries, selectedId]
  );

  const showToast = useCallback(
    (kind: "success" | "error", message: string) => {
      setToast({ kind, message });
    },
    []
  );

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const fetchEnquiries = useCallback(async (secret: string) => {
    setLoading(true);
    setAuthError(null);
    setDataError(null);
    setSetupRequired(false);

    try {
      const response = await fetch("/api/admin/enquiries", {
        method: "GET",
        headers: {
          "x-admin-secret": secret,
        },
        cache: "no-store",
      });

      const payload = (await response.json()) as EnquiriesResponse;

      if (response.status === 503 || payload.configured === false) {
        setSetupRequired(true);
        setActiveSecret(null);
        setAuthError(
          payload.error ||
            "ADMIN_DASHBOARD_SECRET is not configured on the server."
        );
        return false;
      }

      if (response.status === 401) {
        window.sessionStorage.removeItem(SESSION_SECRET_KEY);
        setActiveSecret(null);
        setAuthError("Invalid admin secret. Please check and try again.");
        return false;
      }

      setActiveSecret(secret);
      setSupabaseConfigured(payload.supabaseConfigured !== false);
      setUsingServiceRole(payload.usingServiceRole !== false);
      window.sessionStorage.setItem(SESSION_SECRET_KEY, secret);

      if (!response.ok) {
        setEnquiries([]);
        setDataError(payload.error || "Unable to fetch enquiries.");
        return true;
      }

      setEnquiries(Array.isArray(payload.enquiries) ? payload.enquiries : []);
      return true;
    } catch (error) {
      setDataError(
        error instanceof Error
          ? error.message
          : "Network error while loading enquiries."
      );
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const stored = window.sessionStorage.getItem(SESSION_SECRET_KEY);
    if (!stored) return;
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      setSecretInput(stored);
      void fetchEnquiries(stored);
    });
    return () => {
      cancelled = true;
    };
  }, [fetchEnquiries]);

  useEffect(() => {
    if (!selectedEnquiry) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedEnquiry]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = secretInput.trim();
    if (!trimmed) {
      setAuthError("Enter the admin secret to continue.");
      return;
    }
    await fetchEnquiries(trimmed);
  };

  const handleSignOut = () => {
    window.sessionStorage.removeItem(SESSION_SECRET_KEY);
    setActiveSecret(null);
    setSecretInput("");
    setEnquiries([]);
    setSelectedId(null);
    setAuthError(null);
    setDataError(null);
    setSetupRequired(false);
  };

  const openDetail = (record: EnquiryRecord) => {
    setSelectedId(record.id);
    setDraftStatus(record.status);
    setDraftNotes(record.internal_notes ?? "");
    setCopiedPhone(false);
  };

  const patchEnquiry = useCallback(
    async (
      id: string,
      updates: { status?: EnquiryStatus; internal_notes?: string }
    ): Promise<EnquiryRecord | null> => {
      if (!activeSecret) return null;

      setUpdatingIds((prev) => ({ ...prev, [id]: true }));
      try {
        const response = await fetch("/api/admin/enquiries", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            "x-admin-secret": activeSecret,
          },
          body: JSON.stringify({ id, ...updates }),
        });

        const payload = (await response.json()) as PatchResponse;

        if (response.status === 401) {
          handleSignOut();
          setAuthError("Session expired or secret changed. Sign in again.");
          return null;
        }

        if (!response.ok || !payload.enquiry) {
          showToast("error", payload.error || "Failed to update enquiry.");
          return null;
        }

        const updated = payload.enquiry;
        setEnquiries((prev) =>
          prev.map((item) => (item.id === updated.id ? updated : item))
        );
        showToast("success", "Enquiry updated.");
        return updated;
      } catch (error) {
        showToast(
          "error",
          error instanceof Error ? error.message : "Network error."
        );
        return null;
      } finally {
        setUpdatingIds((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }
    },
    [activeSecret, showToast]
  );

  const handleQuickStatusChange = async (
    id: string,
    nextStatus: EnquiryStatus
  ) => {
    const updated = await patchEnquiry(id, { status: nextStatus });
    if (updated && selectedId === id) {
      setDraftStatus(updated.status);
    }
  };

  const handleSaveDetail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedEnquiry) return;
    setSavingDetail(true);
    const updated = await patchEnquiry(selectedEnquiry.id, {
      status: draftStatus,
      internal_notes: draftNotes,
    });
    setSavingDetail(false);
    if (updated) {
      setDraftStatus(updated.status);
      setDraftNotes(updated.internal_notes ?? "");
    }
  };

  const handleCopyPhone = async (phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      showToast("error", "Could not copy phone number.");
    }
  };

  const statusCounts = useMemo(() => {
    const counts: Record<StatusFilter, number> = {
      all: enquiries.length,
      new: 0,
      contacted: 0,
      quoted: 0,
      booked: 0,
      archived: 0,
    };
    for (const item of enquiries) {
      counts[item.status] = (counts[item.status] ?? 0) + 1;
    }
    return counts;
  }, [enquiries]);

  const filteredEnquiries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }
      if (!query) return true;
      const haystack = [
        item.client_name,
        item.phone,
        item.email ?? "",
        item.city ?? "",
        item.custom_city ?? "",
        item.venue_name ?? "",
        item.event_type,
        item.package_tier ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [enquiries, searchQuery, statusFilter]);

  if (!hydrated) {
    return (
      <main className="min-h-screen bg-black text-neutral-100 flex items-center justify-center">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
          Loading workspace…
        </p>
      </main>
    );
  }

  if (!activeSecret) {
    return (
      <main className="min-h-screen bg-black text-neutral-100 flex flex-col justify-center px-6 py-16">
        <div className="mx-auto w-full max-w-md">
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-neutral-500 transition-colors hover:text-amber-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {CONTACT.brandName}
          </Link>

          <div className="border border-white/10 bg-neutral-950 p-8 sm:p-10">
            <p className="text-[11px] uppercase tracking-[0.25em] text-amber-400">
              Private CRM
            </p>
            <h1 className="mt-3 text-3xl font-light tracking-tight text-white">
              Leads Admin
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-neutral-400">
              Enter the server admin secret to review, filter, and follow up on{" "}
              {CONTACT.brandName} event enquiries.
            </p>

            {setupRequired ? (
              <div className="mt-6 border border-amber-400/30 bg-amber-400/5 p-4 text-xs leading-relaxed text-neutral-300">
                <div className="flex items-center gap-2 text-amber-300 uppercase tracking-[0.2em] text-[10px] mb-2">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  Setup Required (503)
                </div>
                <p className="text-neutral-300">
                  Add these environment variables to{" "}
                  <code className="font-mono text-amber-200">.env.local</code>{" "}
                  and restart the server:
                </p>
                <ul className="mt-3 space-y-1.5 font-mono text-[11px] text-neutral-400">
                  <li>ADMIN_DASHBOARD_SECRET=your-long-secret</li>
                  <li>NEXT_PUBLIC_SUPABASE_URL=...</li>
                  <li>NEXT_PUBLIC_SUPABASE_ANON_KEY=...</li>
                  <li>SUPABASE_SERVICE_ROLE_KEY=... (preferred)</li>
                </ul>
                <p className="mt-3 text-neutral-400">
                  Then run{" "}
                  <code className="font-mono text-amber-200">
                    supabase/schema.sql
                  </code>{" "}
                  in your Supabase SQL Editor.
                </p>
              </div>
            ) : authError ? (
              <div className="mt-6 border border-red-400/30 bg-red-400/5 px-4 py-3 text-xs text-red-300">
                {authError}
              </div>
            ) : null}

            <form onSubmit={handleLogin} className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="admin-secret-input"
                  className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-neutral-400"
                >
                  Admin Secret
                </label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
                  <input
                    id="admin-secret-input"
                    type={showSecret ? "text" : "password"}
                    value={secretInput}
                    onChange={(event) => setSecretInput(event.target.value)}
                    placeholder="Enter ADMIN_DASHBOARD_SECRET"
                    autoComplete="current-password"
                    className="w-full border border-white/15 bg-black py-3 pl-10 pr-11 text-base text-white placeholder:text-neutral-600 focus:border-amber-400/60 focus:outline-none sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowSecret((prev) => !prev)}
                    aria-label={showSecret ? "Hide secret" : "Show secret"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 transition-colors hover:text-neutral-200"
                  >
                    {showSecret ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 border border-amber-400/60 bg-amber-400 px-5 py-3 text-xs font-medium uppercase tracking-[0.25em] text-black transition-colors hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Verifying…" : "Unlock Dashboard"}
              </button>
            </form>

            <p className="mt-6 text-[11px] text-neutral-500">
              Stored only in this browser tab via{" "}
              <code className="font-mono text-neutral-400">sessionStorage</code>
              . Closing the tab clears your session automatically.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-neutral-100 pb-24">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-xs uppercase tracking-[0.25em] text-neutral-500 transition-colors hover:text-amber-300"
            >
              {CONTACT.brandName}
            </Link>
            <span className="h-4 w-px bg-white/10" aria-hidden="true" />
            <div>
              <h1 className="text-lg font-light tracking-tight text-white">
                Leads Admin
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchEnquiries(activeSecret)}
              disabled={loading}
              className="inline-flex items-center gap-2 border border-white/15 bg-neutral-950 px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-neutral-200 transition-colors hover:border-amber-400/50 hover:text-amber-300 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 border border-white/15 bg-neutral-950 px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-neutral-400 transition-colors hover:border-white/30 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
        {!supabaseConfigured ? (
          <div className="mb-8 border border-amber-400/30 bg-amber-400/5 p-5 text-sm text-neutral-200">
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-amber-300">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              Supabase Not Configured
            </p>
            <p className="mt-2 text-xs leading-relaxed text-neutral-400">
              Enquiries currently run in WhatsApp-only mode. To persist leads,
              run{" "}
              <code className="font-mono text-amber-200">
                supabase/schema.sql
              </code>{" "}
              in Supabase and set{" "}
              <code className="font-mono text-amber-200">
                NEXT_PUBLIC_SUPABASE_URL
              </code>
              ,{" "}
              <code className="font-mono text-amber-200">
                NEXT_PUBLIC_SUPABASE_ANON_KEY
              </code>
              , and{" "}
              <code className="font-mono text-amber-200">
                SUPABASE_SERVICE_ROLE_KEY
              </code>{" "}
              in <code className="font-mono text-amber-200">.env.local</code>.
            </p>
          </div>
        ) : null}

        {supabaseConfigured && !usingServiceRole ? (
          <div className="mb-6 border border-white/10 bg-neutral-950 px-4 py-3 text-xs text-neutral-400">
            Using anon key for admin reads. Add{" "}
            <code className="font-mono text-amber-300">
              SUPABASE_SERVICE_ROLE_KEY
            </code>{" "}
            in <code className="font-mono text-neutral-200">.env.local</code>{" "}
            for full access under the insert-only RLS policy in{" "}
            <code className="font-mono text-neutral-200">
              supabase/schema.sql
            </code>
            .
          </div>
        ) : null}

        {dataError ? (
          <div className="mb-6 border border-red-400/30 bg-red-400/5 px-4 py-3 text-xs text-red-300">
            <span className="font-medium">Database error:</span> {dataError}
          </div>
        ) : null}

        {/* KPI Cards */}
        <section
          aria-label="Enquiry summary"
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {[
            {
              label: "Total Enquiries",
              value: statusCounts.all,
              accent: "text-white",
            },
            {
              label: "New Leads",
              value: statusCounts.new,
              accent: "text-amber-300",
            },
            {
              label: "Quoted",
              value: statusCounts.quoted,
              accent: "text-violet-300",
            },
            {
              label: "Booked",
              value: statusCounts.booked,
              accent: "text-emerald-300",
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="border border-white/10 bg-neutral-950 p-5 sm:p-6"
            >
              <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                {kpi.label}
              </p>
              <p
                className={`mt-3 text-3xl font-light tracking-tight sm:text-4xl ${kpi.accent}`}
              >
                {kpi.value}
              </p>
            </div>
          ))}
        </section>

        {/* Controls */}
        <section className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search name, phone, city, event…"
              className="w-full border border-white/10 bg-neutral-950 py-2.5 pl-10 pr-4 text-base text-white placeholder:text-neutral-600 focus:border-amber-400/50 focus:outline-none sm:text-sm"
            />
          </div>

          <div
            role="group"
            aria-label="Filter by status"
            className="flex flex-wrap items-center gap-2"
          >
            {(
              [
                { value: "all", label: "All" },
                ...ENQUIRY_STATUSES.map((s) => ({
                  value: s.value,
                  label: s.label,
                })),
              ] as const
            ).map((pill) => {
              const isActive = statusFilter === pill.value;
              return (
                <button
                  key={pill.value}
                  type="button"
                  onClick={() => setStatusFilter(pill.value)}
                  className={`border px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? "border-amber-400/60 bg-amber-400/15 text-amber-300"
                      : "border-white/10 bg-neutral-950 text-neutral-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {pill.label}{" "}
                  <span className="ml-1 font-mono text-[10px] opacity-75">
                    {statusCounts[pill.value]}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Leads list */}
        <section className="mt-6">
          {loading && enquiries.length === 0 ? (
            <div className="border border-white/10 bg-neutral-950 px-6 py-20 text-center">
              <RefreshCw className="mx-auto h-5 w-5 animate-spin text-amber-400" />
              <p className="mt-4 text-xs uppercase tracking-[0.25em] text-neutral-500">
                Loading enquiries…
              </p>
            </div>
          ) : enquiries.length === 0 ? (
            <div className="border border-white/10 bg-neutral-950 px-6 py-20 text-center">
              <Inbox className="mx-auto h-8 w-8 stroke-[1.25] text-neutral-600" />
              <h2 className="mt-4 text-xl font-light tracking-tight text-white">
                No enquiries yet
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-neutral-500">
                {supabaseConfigured
                  ? "Supabase is connected. New submissions from the website enquiry form will appear here immediately."
                  : "Connect Supabase using supabase/schema.sql to start persisting website enquiries in this workspace."}
              </p>
            </div>
          ) : filteredEnquiries.length === 0 ? (
            <div className="border border-white/10 bg-neutral-950 px-6 py-16 text-center">
              <p className="text-sm text-neutral-400">
                No enquiries match your current search or filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("all");
                }}
                className="mt-4 border border-white/15 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-amber-300 transition-colors hover:border-amber-400/50"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto border border-white/10 bg-neutral-950 lg:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                      <th className="px-5 py-4 font-normal">Client</th>
                      <th className="px-5 py-4 font-normal">Event</th>
                      <th className="px-5 py-4 font-normal">Date & Location</th>
                      <th className="px-5 py-4 font-normal">Status</th>
                      <th className="px-5 py-4 font-normal text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filteredEnquiries.map((lead) => {
                      const meta = getStatusMeta(lead.status);
                      const isUpdating = Boolean(updatingIds[lead.id]);
                      return (
                        <tr
                          key={lead.id}
                          className="transition-colors hover:bg-white/[0.02]"
                        >
                          <td className="px-5 py-4 align-top">
                            <button
                              type="button"
                              onClick={() => openDetail(lead)}
                              className="text-left font-medium text-white transition-colors hover:text-amber-300"
                            >
                              {lead.client_name}
                            </button>
                            <p className="mt-0.5 font-mono text-xs text-neutral-400">
                              {lead.phone}
                            </p>
                            <p className="mt-1 text-[11px] text-neutral-600">
                              {formatDateTime(lead.created_at)}
                            </p>
                          </td>
                          <td className="px-5 py-4 align-top">
                            <p className="text-neutral-200">{lead.event_type}</p>
                            <p className="mt-0.5 text-xs text-neutral-500">
                              {lead.package_tier || "Custom Quote"}
                              {lead.budget ? ` · ${lead.budget}` : ""}
                            </p>
                          </td>
                          <td className="px-5 py-4 align-top">
                            <p className="text-neutral-200">
                              {formatEventDate(lead)}
                            </p>
                            <p className="mt-0.5 text-xs text-neutral-500">
                              {formatLocation(lead)}
                            </p>
                          </td>
                          <td className="px-5 py-4 align-top">
                            <select
                              aria-label={`Status for ${lead.client_name}`}
                              value={lead.status}
                              disabled={isUpdating}
                              onChange={(event) =>
                                void handleQuickStatusChange(
                                  lead.id,
                                  event.target.value as EnquiryStatus
                                )
                              }
                              className={`border px-2.5 py-1.5 text-[11px] uppercase tracking-[0.18em] focus:outline-none disabled:opacity-50 ${meta.badgeClassName}`}
                            >
                              {ENQUIRY_STATUSES.map((option) => (
                                <option
                                  key={option.value}
                                  value={option.value}
                                  className="bg-neutral-950 text-white"
                                >
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-5 py-4 align-top">
                            <div className="flex items-center justify-end gap-2">
                              <a
                                href={buildLeadWhatsAppHref(lead)}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`WhatsApp ${lead.client_name}`}
                                className="inline-flex h-8 w-8 items-center justify-center border border-emerald-400/30 bg-emerald-400/10 text-emerald-300 transition-colors hover:border-emerald-400/60 hover:bg-emerald-400/20"
                              >
                                <WhatsAppIcon className="h-3.5 w-3.5" />
                              </a>
                              <a
                                href={buildLeadCallHref(lead.phone)}
                                aria-label={`Call ${lead.client_name}`}
                                className="inline-flex h-8 w-8 items-center justify-center border border-white/15 bg-black text-neutral-300 transition-colors hover:border-amber-400/50 hover:text-amber-300"
                              >
                                <Phone className="h-3.5 w-3.5" />
                              </a>
                              <button
                                type="button"
                                onClick={() => openDetail(lead)}
                                className="border border-white/15 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-neutral-300 transition-colors hover:border-amber-400/50 hover:text-amber-300"
                              >
                                Details
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile / Tablet Cards */}
              <div className="space-y-3 lg:hidden">
                {filteredEnquiries.map((lead) => {
                  const meta = getStatusMeta(lead.status);
                  const isUpdating = Boolean(updatingIds[lead.id]);
                  return (
                    <article
                      key={lead.id}
                      className="border border-white/10 bg-neutral-950 p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => openDetail(lead)}
                            className="truncate text-left text-base font-light tracking-tight text-white hover:text-amber-300"
                          >
                            {lead.client_name}
                          </button>
                          <p className="mt-0.5 font-mono text-xs text-neutral-400">
                            {lead.phone}
                          </p>
                        </div>
                        <select
                          aria-label={`Status for ${lead.client_name}`}
                          value={lead.status}
                          disabled={isUpdating}
                          onChange={(event) =>
                            void handleQuickStatusChange(
                              lead.id,
                              event.target.value as EnquiryStatus
                            )
                          }
                          className={`shrink-0 border px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] focus:outline-none disabled:opacity-50 ${meta.badgeClassName}`}
                        >
                          {ENQUIRY_STATUSES.map((option) => (
                            <option
                              key={option.value}
                              value={option.value}
                              className="bg-neutral-950 text-white"
                            >
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-3 border-y border-white/10 py-3 text-xs">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-600">
                            Event
                          </p>
                          <p className="mt-1 text-neutral-200">
                            {lead.event_type}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-600">
                            Date
                          </p>
                          <p className="mt-1 text-neutral-200">
                            {formatEventDate(lead)}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-600">
                            Location
                          </p>
                          <p className="mt-1 text-neutral-300">
                            {formatLocation(lead)}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-600">
                            Budget
                          </p>
                          <p className="mt-1 text-neutral-300">
                            {lead.budget || lead.package_tier || "—"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <a
                          href={buildLeadWhatsAppHref(lead)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-2 border border-emerald-400/35 bg-emerald-400/10 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-emerald-300"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                        <a
                          href={buildLeadCallHref(lead.phone)}
                          className="inline-flex flex-1 items-center justify-center gap-2 border border-white/15 bg-black px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-neutral-200"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          Call
                        </a>
                        <button
                          type="button"
                          onClick={() => openDetail(lead)}
                          className="border border-white/15 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-amber-300"
                        >
                          Details
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </section>
      </div>

      {/* Detail Slide-Over */}
      {selectedEnquiry ? (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-detail-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedId(null);
            }
          }}
        >
          <div className="flex h-full w-full max-w-xl flex-col border-l border-white/10 bg-neutral-950">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-amber-400">
                  Enquiry Details
                </p>
                <h2
                  id="enquiry-detail-title"
                  className="mt-1 text-2xl font-light tracking-tight text-white"
                >
                  {selectedEnquiry.client_name}
                </h2>
                <p className="mt-1 text-xs text-neutral-500">
                  Received {formatDateTime(selectedEnquiry.created_at)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close details"
                className="border border-white/15 p-2 text-neutral-400 transition-colors hover:border-white/30 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {/* Instant Actions */}
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={buildLeadWhatsAppHref(selectedEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-emerald-400/40 bg-emerald-400/10 px-4 py-2.5 text-xs uppercase tracking-[0.2em] text-emerald-300 transition-colors hover:bg-emerald-400/20"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={buildLeadCallHref(selectedEnquiry.phone)}
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-white/15 bg-black px-4 py-2.5 text-xs uppercase tracking-[0.2em] text-neutral-200 transition-colors hover:border-amber-400/50 hover:text-amber-300"
                >
                  <Phone className="h-4 w-4" />
                  Call
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopyPhone(selectedEnquiry.phone)}
                  className="inline-flex items-center justify-center gap-2 border border-white/15 bg-black px-3.5 py-2.5 text-xs uppercase tracking-[0.2em] text-neutral-400 transition-colors hover:border-white/30 hover:text-white"
                >
                  {copiedPhone ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 gap-4 border border-white/10 bg-black p-5 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    Phone
                  </p>
                  <p className="mt-1 font-mono text-sm text-white">
                    {selectedEnquiry.phone}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    Email
                  </p>
                  <p className="mt-1 text-sm text-neutral-200 break-all">
                    {selectedEnquiry.email || "—"}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    <Sparkles className="h-3 w-3 text-amber-400" />
                    Event Type
                  </p>
                  <p className="mt-1 text-sm text-neutral-200">
                    {selectedEnquiry.event_type}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    Package Tier
                  </p>
                  <p className="mt-1 text-sm text-neutral-200">
                    {selectedEnquiry.package_tier || "Custom Quote"}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    <Calendar className="h-3 w-3 text-amber-400" />
                    Event Date
                  </p>
                  <p className="mt-1 text-sm text-neutral-200">
                    {formatEventDate(selectedEnquiry)}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    <MapPin className="h-3 w-3 text-amber-400" />
                    Location
                  </p>
                  <p className="mt-1 text-sm text-neutral-200">
                    {formatLocation(selectedEnquiry)}
                    {selectedEnquiry.venue_name
                      ? ` · ${selectedEnquiry.venue_name}`
                      : ""}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    <Users className="h-3 w-3 text-amber-400" />
                    Guests
                  </p>
                  <p className="mt-1 text-sm text-neutral-200">
                    {selectedEnquiry.guest_count || "—"}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    <Wallet className="h-3 w-3 text-amber-400" />
                    Est. Budget
                  </p>
                  <p className="mt-1 text-sm text-neutral-200">
                    {selectedEnquiry.budget || "—"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    Source
                  </p>
                  <p className="mt-1 text-sm text-neutral-200">
                    {selectedEnquiry.source || "—"}
                  </p>
                </div>
              </div>

              {selectedEnquiry.services.length > 0 ? (
                <div>
                  <p className="mb-2.5 text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    Selected Services
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedEnquiry.services.map((service) => (
                      <span
                        key={service}
                        className="border border-white/15 bg-black px-3 py-1 text-xs text-neutral-200"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              {selectedEnquiry.notes ? (
                <div>
                  <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    Client Vision / Notes
                  </p>
                  <div className="border border-white/10 bg-black p-4 text-sm leading-relaxed text-neutral-300 whitespace-pre-wrap">
                    {selectedEnquiry.notes}
                  </div>
                </div>
              ) : null}

              {selectedEnquiry.estimator_summary &&
              Object.keys(selectedEnquiry.estimator_summary).length > 0 ? (
                <div>
                  <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    Estimator Summary
                  </p>
                  <dl className="divide-y divide-white/10 border border-white/10 bg-black text-xs">
                    {Object.entries(selectedEnquiry.estimator_summary).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="flex items-start justify-between gap-4 px-4 py-2.5"
                        >
                          <dt className="uppercase tracking-[0.15em] text-neutral-500">
                            {formatSummaryLabel(key)}
                          </dt>
                          <dd className="text-right text-neutral-200">
                            {formatJsonSummaryValue(value)}
                          </dd>
                        </div>
                      )
                    )}
                  </dl>
                </div>
              ) : null}

              {/* CRM Status & Internal Notes */}
              <form
                onSubmit={handleSaveDetail}
                className="space-y-4 border-t border-white/10 pt-6"
              >
                <div>
                  <label
                    htmlFor="detail-status-select"
                    className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-neutral-500"
                  >
                    Pipeline Status
                  </label>
                  <select
                    id="detail-status-select"
                    value={draftStatus}
                    onChange={(event) =>
                      setDraftStatus(event.target.value as EnquiryStatus)
                    }
                    className="w-full border border-white/15 bg-black px-3.5 py-2.5 text-base text-white focus:border-amber-400/60 focus:outline-none sm:text-sm"
                  >
                    {ENQUIRY_STATUSES.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                        className="bg-neutral-950 text-white"
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="detail-internal-notes"
                    className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-neutral-500"
                  >
                    Internal Team Notes
                  </label>
                  <textarea
                    id="detail-internal-notes"
                    rows={4}
                    value={draftNotes}
                    onChange={(event) => setDraftNotes(event.target.value)}
                    placeholder="Quote sent, advance received, follow-up date…"
                    className="w-full border border-white/15 bg-black p-3.5 text-base text-white placeholder:text-neutral-600 focus:border-amber-400/60 focus:outline-none sm:text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingDetail}
                  className="w-full border border-amber-400/60 bg-amber-400 px-5 py-3 text-xs font-medium uppercase tracking-[0.25em] text-black transition-colors hover:bg-amber-300 disabled:opacity-60"
                >
                  {savingDetail ? "Saving…" : "Save Changes"}
                </button>
              </form>
            </div>
          </div>
        </div>
      ) : null}

      {/* Toast */}
      {toast ? (
        <div
          role="status"
          className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 border px-4 py-2.5 text-xs uppercase tracking-[0.2em] backdrop-blur-md ${
            toast.kind === "success"
              ? "border-emerald-400/40 bg-neutral-950/95 text-emerald-300"
              : "border-red-400/40 bg-neutral-950/95 text-red-300"
          }`}
        >
          {toast.message}
        </div>
      ) : null}
    </main>
  );
}
