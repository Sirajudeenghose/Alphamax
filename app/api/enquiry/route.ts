import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  isSupabaseConfigured,
  validateEnquiryPayload,
} from "@/lib/enquiries";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const validated = validateEnquiryPayload(rawBody);
  if ("error" in validated) {
    return NextResponse.json(
      { ok: false, error: validated.error },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: true, saved: false, mode: "whatsapp-only" },
      { status: 200 }
    );
  }

  try {
    const supabase = createSupabaseServerClient();
    const id = crypto.randomUUID();

    // Omit `.select()` so anonymous INSERT-only RLS policies succeed without requiring SELECT access.
    const { error } = await supabase.from("enquiries").insert({
      id,
      ...validated.data,
    });

    if (error) {
      console.warn(
        "[api/enquiry] Supabase insert failed; falling back to whatsapp-only mode:",
        error.message
      );
      return NextResponse.json(
        { ok: true, saved: false, mode: "whatsapp-only" },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { ok: true, saved: true, id, mode: "supabase" },
      { status: 201 }
    );
  } catch (error) {
    console.warn(
      "[api/enquiry] Unexpected Supabase error; falling back to whatsapp-only mode:",
      error instanceof Error ? error.message : String(error)
    );
    return NextResponse.json(
      { ok: true, saved: false, mode: "whatsapp-only" },
      { status: 200 }
    );
  }
}
