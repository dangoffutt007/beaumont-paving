import { randomUUID } from "node:crypto";
import { cityOptions, serviceOptions } from "@/config/site";
import { sql } from "@/lib/db";

export type LeadInput = {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  projectSize: string;
  city: string;
  details: string;
  website?: string;
};

export type LeadErrors = Partial<Record<keyof LeadInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function digits(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function parseLead(body: unknown): { ok: true; lead: LeadInput } | { ok: false; errors: LeadErrors } {
  const source = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const lead: LeadInput = {
    name: clean(source.name, 80),
    company: clean(source.company, 120),
    phone: clean(source.phone, 40),
    email: clean(source.email, 120).toLowerCase(),
    service: clean(source.service, 80),
    projectSize: clean(source.projectSize, 80),
    city: clean(source.city, 80),
    details: typeof source.details === "string" ? source.details.trim().slice(0, 4000) : "",
    website: clean(source.website, 200),
  };

  const errors: LeadErrors = {};
  if (lead.name.length < 2) errors.name = "Enter your name.";
  if (lead.company.length < 2) errors.company = "Enter the company or property name.";
  const phoneDigits = digits(lead.phone);
  if (!(phoneDigits.length === 10 || (phoneDigits.length === 11 && phoneDigits.startsWith("1")))) {
    errors.phone = "Enter a 10-digit phone number.";
  }
  if (!EMAIL_RE.test(lead.email)) errors.email = "Enter a valid email address.";
  if (!serviceOptions.includes(lead.service as (typeof serviceOptions)[number])) {
    errors.service = "Choose the service you need.";
  }
  if (lead.projectSize.length < 1) errors.projectSize = "Enter an approximate project size.";
  if (!cityOptions.includes(lead.city as (typeof cityOptions)[number])) {
    errors.city = "Choose the city where the property is located.";
  }
  if (lead.details.length < 10) errors.details = "Add a short description of the project.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, lead };
}

function envSet(name: string): boolean {
  return (process.env[name]?.trim() ?? "") !== "";
}

/**
 * Where leads are stored:
 * - Postgres when DATABASE_URL is set;
 * - otherwise the private Vercel Blob store when BLOB_READ_WRITE_TOKEN (or BLOB_STORE_ID) is set,
 *   one private JSON blob per lead at leads/<createdAt>-<id>.json;
 * - otherwise the local/in-memory database (development only, not durable in production).
 */
export function leadStorage(): "postgres" | "blob" | "local" {
  if (envSet("DATABASE_URL")) return "postgres";
  if (envSet("BLOB_READ_WRITE_TOKEN") || envSet("BLOB_STORE_ID")) return "blob";
  return "local";
}

export const LEAD_BLOB_PREFIX = "leads/";

export type SavedLead = {
  id: string;
  createdAt: string;
};

async function saveLeadToBlob(lead: LeadInput, id: string, createdAt: string): Promise<void> {
  const { put } = await import("@vercel/blob");
  const record = {
    id,
    createdAt,
    name: lead.name,
    company: lead.company,
    phone: lead.phone,
    email: lead.email,
    service: lead.service,
    projectSize: lead.projectSize,
    city: lead.city,
    details: lead.details,
  };
  const pathname = `${LEAD_BLOB_PREFIX}${createdAt.replace(/[:.]/g, "-")}-${id}.json`;
  await put(pathname, JSON.stringify(record), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: false,
  });
}

export async function saveLead(lead: LeadInput): Promise<SavedLead> {
  const id = randomUUID();
  const createdAt = new Date().toISOString();
  if (leadStorage() === "blob") {
    await saveLeadToBlob(lead, id, createdAt);
    return { id, createdAt };
  }
  await sql(
    `insert into leads (id, name, company, phone, email, service, project_size, city, details, created_at)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
    [id, lead.name, lead.company, lead.phone, lead.email, lead.service, lead.projectSize, lead.city, lead.details, createdAt],
  );
  return { id, createdAt };
}

export async function forwardLead(lead: LeadInput, id: string): Promise<void> {
  const raw = process.env.LEAD_WEBHOOK_URL?.trim() ?? "";
  if (raw === "") return;

  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    console.error("lead webhook: invalid URL");
    return;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    console.error("lead webhook: unsupported protocol");
    return;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(process.env.LEAD_WEBHOOK_SECRET?.trim()
          ? { authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET.trim()}` }
          : {}),
      },
      body: JSON.stringify({
        id,
        name: lead.name,
        company: lead.company,
        phone: lead.phone,
        email: lead.email,
        service: lead.service,
        projectSize: lead.projectSize,
        city: lead.city,
        details: lead.details,
        source: "beaumontpaving.com",
      }),
      signal: controller.signal,
      redirect: "error",
    });
    if (!response.ok) {
      console.error(`lead webhook: status ${response.status}`);
    }
  } catch {
    console.error("lead webhook: request failed");
  } finally {
    clearTimeout(timer);
  }
}
