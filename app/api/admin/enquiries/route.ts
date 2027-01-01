import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  type EnquiryRecord,
  type EnquiryStatus,
  getAdminSupabaseClient,
  hasServiceRoleKey,
  isEnquiryStatus,
  isSupabaseConfigured,
} from "@/lib/enquiries";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function extractProvidedSecret(request: Request): string {
  const headerSecret = request.headers.get("x-admin-secret")?.trim();
  if (headerSecret) return headerSecret;

  const authHeader = request.headers.get("authorization")?.trim();
  if (authHeader && authHeader.toLowerCase().startsWith("bearer ")) {
    return authHeader.slice(7).trim();
  }

  return "";
}

function secretsMatch(provided: string, expected: string): boolean {
  if (!provided || !expected) return false;
  // Hash both sides so timingSafeEqual always receives equal 32-byte Buffers.
  const providedDigest = crypto.createHash("sha256").update(provided, "utf8").digest();
  const expectedDigest = crypto.createHash("sha256").update(expected, "utf8").digest();
  return crypto.timingSafeEqual(providedDigest, expectedDigest);
}

function authorizeAdmin(request: Request): NextResponse | null {
  const expectedSecret = process.env.ADMIN_DASHBOARD_SECRET?.trim();
  if (!expectedSecret) {
    return NextResponse.json(
      {
        error: "ADMIN_DASHBOARD_SECRET is not configured on the server.",
        configured: false,
      },
      { status: 503 }
    );
  }

  const providedSecret = extractProvidedSecret(request);
  if (!secretsMatch(providedSecret, expectedSecret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return null;
}

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(request: Request) {
  const authError = authorizeAdmin(request);
  if (authError) return authError;

  const { searchParams } = new URL(request.url);
  const rawStatus = searchParams.get("status")?.trim();

  let statusFilter: EnquiryStatus | null = null;
  if (rawStatus && rawStatus !== "all") {
    if (!isEnquiryStatus(rawStatus)) {
      return NextResponse.json(
        { error: "Invalid status filter." },
        { status: 400 }
      );
    }
    statusFilter = rawStatus;
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        configured: true,
        supabaseConfigured: false,
        usingServiceRole: hasServiceRoleKey(),
        enquiries: [] as EnquiryRecord[],
      },
      { status: 200 }
    );
  }

  const supabase = getAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        configured: true,
        supabaseConfigured: false,
        usingServiceRole: hasServiceRoleKey(),
        enquiries: [] as EnquiryRecord[],
      },
      { status: 200 }
    );
  }

  try {
    let query = supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);

    if (statusFilter) {
      query = query.eq("status", statusFilter);
    }

    const { data, error } = await query;

    if (error) {
      console.warn("[api/admin/enquiries] GET failed:", error.message);
      return NextResponse.json(
        {
          error: error.message,
          configured: true,
          supabaseConfigured: true,
          usingServiceRole: hasServiceRoleKey(),
          enquiries: [] as EnquiryRecord[],
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        configured: true,
        supabaseConfigured: true,
        usingServiceRole: hasServiceRoleKey(),
        enquiries: (data ?? []) as EnquiryRecord[],
      },
      { status: 200 }
    );
  } catch (error) {
    console.warn(
      "[api/admin/enquiries] Unexpected GET error:",
      error instanceof Error ? error.message : String(error)
    );
    return NextResponse.json(
      {
        error: "Unable to query enquiries from Supabase.",
        configured: true,
        supabaseConfigured: true,
        usingServiceRole: hasServiceRoleKey(),
        enquiries: [] as EnquiryRecord[],
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const authError = authorizeAdmin(request);
  if (authError) return authError;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json(
      { error: "Request body must be a JSON object." },
      { status: 400 }
    );
  }

  const record = body as Record<string, unknown>;
  const id = typeof record.id === "string" ? record.id.trim() : "";
  if (!id || !UUID_PATTERN.test(id)) {
    return NextResponse.json(
      { error: "A valid enquiry UUID is required." },
      { status: 400 }
    );
  }

  const updates: { status?: EnquiryStatus; internal_notes?: string } = {};

  if (record.status !== undefined) {
    if (!isEnquiryStatus(record.status)) {
      return NextResponse.json(
        { error: "Invalid enquiry status." },
        { status: 400 }
      );
    }
    updates.status = record.status;
  }

  if (record.internal_notes !== undefined) {
    if (typeof record.internal_notes !== "string") {
      return NextResponse.json(
        { error: "internal_notes must be a string." },
        { status: 400 }
      );
    }
    updates.internal_notes = record.internal_notes.slice(0, 5000);
  }

  if (updates.status === undefined && updates.internal_notes === undefined) {
    return NextResponse.json(
      { error: "Provide at least status or internal_notes to update." },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error: "Supabase is not configured on the server.",
        configured: true,
        supabaseConfigured: false,
      },
      { status: 503 }
    );
  }

  const supabase = getAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error: "Supabase is not configured on the server.",
        configured: true,
        supabaseConfigured: false,
      },
      { status: 503 }
    );
  }

  try {
    const { data, error } = await supabase
      .from("enquiries")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      const statusCode = error.code === "PGRST116" ? 404 : 500;
      return NextResponse.json(
        { error: statusCode === 404 ? "Enquiry not found." : error.message },
        { status: statusCode }
      );
    }

    return NextResponse.json(
      { ok: true, enquiry: data as EnquiryRecord },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to update enquiry in Supabase.",
      },
      { status: 500 }
    );
  }
}
