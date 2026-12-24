import { NextResponse } from "next/server";
import { forwardLead, parseLead, saveLead } from "@/lib/leads";
import { notifyLead } from "@/lib/notify";

export const runtime = "nodejs";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const hits = new Map<string, number[]>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ ok: false, error: "Send the quote request as JSON." }, { status: 415 });
  }

  const length = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(length) && length > 20000) {
    return NextResponse.json({ ok: false, error: "The request is too large." }, { status: 413 });
  }

  if (rateLimited(clientKey(request))) {
    return NextResponse.json(
      { ok: false, error: "Too many quote requests. Please call or try again later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "The request could not be read." }, { status: 400 });
  }

  const parsed = parseLead(body);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, errors: parsed.errors }, { status: 400 });
  }

  if (parsed.lead.website) {
    return NextResponse.json({ ok: true });
  }

  let saved;
  try {
    saved = await saveLead(parsed.lead);
  } catch (error) {
    console.error("lead save failed");
    void error;
    return NextResponse.json(
      { ok: false, error: "The quote request could not be saved. Please call instead." },
      { status: 500 },
    );
  }

  try {
    await Promise.all([forwardLead(parsed.lead, saved.id), notifyLead(parsed.lead, saved)]);
  } catch (error) {
    console.error("lead follow-up failed");
    void error;
  }

  return NextResponse.json({ ok: true, id: saved.id });
}

export async function GET() {
  return NextResponse.json({ ok: false, error: "Not found." }, { status: 404 });
}
