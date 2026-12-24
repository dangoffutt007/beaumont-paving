import type { LeadInput, SavedLead } from "@/lib/leads";

const NOTIFY_TIMEOUT_MS = 5000;
const RESEND_EMAILS_URL = "https://api.resend.com/emails";
const TWILIO_API_BASE = "https://api.twilio.com";

type Alert = LeadInput & SavedLead;

function env(name: string): string {
  return process.env[name]?.trim() ?? "";
}

function missing(names: string[]): string[] {
  return names.filter((name) => env(name) === "");
}

function anySet(names: string[]): boolean {
  return names.some((name) => env(name) !== "");
}

function httpUrl(raw: string, fallback: string): URL | null {
  try {
    const url = new URL(raw === "" ? fallback : raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url;
  } catch {
    return null;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function submittedAt(createdAt: string): string {
  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return createdAt;
  const central = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
  return `${central} CT (${createdAt})`;
}

function alertFields(alert: Alert): Array<[string, string]> {
  return [
    ["Name", alert.name],
    ["Company / property", alert.company],
    ["Phone", alert.phone],
    ["Email", alert.email],
    ["Service", alert.service],
    ["Project size", alert.projectSize],
    ["City", alert.city],
    ["Details", alert.details],
    ["Time submitted", submittedAt(alert.createdAt)],
  ];
}

function textBody(alert: Alert): string {
  return [
    "A new quote request was submitted on beaumontpaving.com.",
    "",
    "Write to the customer from the quotes@beaumontpaving.com mailbox.",
    `Customer email: ${alert.email}`,
    `Customer phone: ${alert.phone}`,
    "",
    ...alertFields(alert).map(([label, value]) => `${label}: ${value}`),
    "",
    `Request id: ${alert.id}`,
  ].join("\n");
}

function htmlBody(alert: Alert): string {
  const rows = alertFields(alert)
    .map(([label, value]) => {
      const html = escapeHtml(value).replace(/\n/g, "<br>");
      return `<tr><th align="left" valign="top" style="padding:6px 12px 6px 0">${escapeHtml(label)}</th><td style="padding:6px 0">${html}</td></tr>`;
    })
    .join("");
  const email = escapeHtml(alert.email);
  const phone = escapeHtml(alert.phone);
  return [
    "<p>A new quote request was submitted on beaumontpaving.com.</p>",
    "<p>Write to the customer from the quotes@beaumontpaving.com mailbox.</p>",
    `<p><strong>Customer email:</strong> <a href="mailto:${email}">${email}</a><br>`,
    `<strong>Customer phone:</strong> ${phone}</p>`,
    `<table>${rows}</table>`,
    `<p>Request id: ${escapeHtml(alert.id)}</p>`,
  ].join("");
}

function smsBody(alert: Alert): string {
  const text = `Beaumont Paving quote: ${alert.name}, ${alert.phone}, ${alert.city}, ${alert.service}. ${alert.company}. ${submittedAt(alert.createdAt)}`;
  return text.length > 320 ? `${text.slice(0, 317)}...` : text;
}

function recipients(raw: string): string[] {
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.includes("@"));
}

async function post(url: URL, headers: Record<string, string>, body: string): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), NOTIFY_TIMEOUT_MS);
  try {
    return await fetch(url, {
      method: "POST",
      headers,
      body,
      signal: controller.signal,
      redirect: "error",
    });
  } finally {
    clearTimeout(timer);
  }
}

async function sendEmailAlert(alert: Alert): Promise<void> {
  const required = ["RESEND_API_KEY", "LEAD_NOTIFY_EMAIL", "LEAD_NOTIFY_FROM"];
  if (!anySet(required)) return;
  const absent = missing(required);
  if (absent.length > 0) {
    console.error(`lead email notify skipped: missing ${absent.join(", ")}`);
    return;
  }

  const to = recipients(env("LEAD_NOTIFY_EMAIL"));
  if (to.length === 0) {
    console.error("lead email notify skipped: LEAD_NOTIFY_EMAIL has no address");
    return;
  }

  const url = httpUrl(env("RESEND_API_URL"), RESEND_EMAILS_URL);
  if (!url) {
    console.error("lead email notify skipped: invalid RESEND_API_URL");
    return;
  }

  const subject = `New quote request: ${alert.company} in ${alert.city}`.replace(/\s+/g, " ").slice(0, 180);
  try {
    const response = await post(
      url,
      {
        authorization: `Bearer ${env("RESEND_API_KEY")}`,
        "content-type": "application/json",
        "idempotency-key": alert.id,
      },
      JSON.stringify({
        from: env("LEAD_NOTIFY_FROM"),
        to,
        reply_to: alert.email,
        subject,
        text: textBody(alert),
        html: htmlBody(alert),
      }),
    );
    if (!response.ok) {
      console.error(`lead email notify failed: status ${response.status}`);
    }
  } catch {
    console.error("lead email notify failed: request failed");
  }
}

async function sendSmsAlert(alert: Alert): Promise<void> {
  const required = ["TWILIO_ACCOUNT_SID", "TWILIO_AUTH_TOKEN", "TWILIO_FROM_NUMBER", "LEAD_NOTIFY_PHONE"];
  if (!anySet(required)) return;
  const absent = missing(required);
  if (absent.length > 0) {
    console.error(`lead sms notify skipped: missing ${absent.join(", ")}`);
    return;
  }

  const sid = env("TWILIO_ACCOUNT_SID");
  const from = env("TWILIO_FROM_NUMBER");
  const to = env("LEAD_NOTIFY_PHONE");
  if (!/^\+[1-9]\d{7,14}$/.test(from) || !/^\+[1-9]\d{7,14}$/.test(to)) {
    console.error("lead sms notify skipped: phone numbers must be E.164");
    return;
  }

  const base = httpUrl(env("TWILIO_API_BASE"), TWILIO_API_BASE);
  if (!base) {
    console.error("lead sms notify skipped: invalid TWILIO_API_BASE");
    return;
  }

  const url = new URL(`/2010-04-01/Accounts/${encodeURIComponent(sid)}/Messages.json`, base);
  const body = new URLSearchParams({ To: to, From: from, Body: smsBody(alert) });
  const token = Buffer.from(`${sid}:${env("TWILIO_AUTH_TOKEN")}`).toString("base64");
  try {
    const response = await post(
      url,
      {
        authorization: `Basic ${token}`,
        "content-type": "application/x-www-form-urlencoded",
      },
      body.toString(),
    );
    if (!response.ok) {
      console.error(`lead sms notify failed: status ${response.status}`);
    }
  } catch {
    console.error("lead sms notify failed: request failed");
  }
}

/**
 * Alert the owner after a quote request is saved.
 * Failures are logged and swallowed so the visitor still gets a successful response.
 */
export async function notifyLead(lead: LeadInput, saved: SavedLead): Promise<void> {
  const alert: Alert = { ...lead, ...saved };
  try {
    await Promise.all([sendEmailAlert(alert), sendSmsAlert(alert)]);
  } catch {
    console.error("lead notify failed");
  }
}
