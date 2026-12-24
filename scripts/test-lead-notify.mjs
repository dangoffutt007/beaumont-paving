const base = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3000";
const mock = process.env.MOCK_NOTIFY_URL ?? "http://127.0.0.1:8787";

const lead = {
  name: "Alex Rivera",
  company: "Gulf Coast Warehouse",
  phone: "(409) 555-0148",
  email: "alex@example.com",
  service: "Parking lot paving or resurfacing",
  projectSize: "18,000 sq ft",
  city: "Beaumont",
  details: "Resurface the front lot and restripe the stalls.",
  website: "",
};

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function recorded() {
  const response = await fetch(`${mock}/recorded`);
  assert(response.ok, "mock provider did not return recorded alerts");
  return response.json();
}

async function postLead(body, ip) {
  const response = await fetch(`${base}/api/leads`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  return { response, data };
}

async function main() {
  await fetch(`${mock}/reset`, { method: "POST" });

  const get = await fetch(`${base}/api/leads`);
  assert(get.status === 404, `GET /api/leads should be 404, got ${get.status}`);

  const invalid = await postLead({ ...lead, email: "not-an-email" }, "203.0.113.10");
  assert(invalid.response.status === 400, "invalid lead should be rejected");

  const honeypot = await postLead({ ...lead, name: "Bot User", website: "https://spam.example" }, "203.0.113.11");
  assert(honeypot.response.status === 200 && honeypot.data.ok === true, "honeypot should look successful");

  const saved = await postLead(lead, "203.0.113.12");
  assert(saved.response.status === 200 && saved.data.ok === true && saved.data.id, "valid lead should save");

  const afterSave = await recorded();
  const emails = afterSave.records.filter((item) => item.kind === "email");
  const texts = afterSave.records.filter((item) => item.kind === "sms");
  assert(emails.length === 1, `expected one email alert, got ${emails.length}`);
  assert(texts.length === 1, `expected one sms alert, got ${texts.length}`);

  const email = emails[0].body;
  const text = email.text ?? "";
  for (const value of [lead.name, lead.company, lead.phone, lead.email, lead.service, lead.projectSize, lead.city, lead.details]) {
    assert(text.includes(value), `email text missing ${value}`);
  }
  assert(text.includes("Time submitted:"), "email text missing submitted time");
  assert(text.includes(`Customer email: ${lead.email}`), "email text should show the customer email");
  assert(text.includes(`Customer phone: ${lead.phone}`), "email text should show the customer phone");
  assert(email.reply_to === lead.email, "email Reply-To should be the customer's email");
  assert(email.from === "Beaumont Paving <quotes@beaumontpaving.com>", "email should be sent from the quotes mailbox");
  assert(Array.isArray(email.to) && email.to.includes("dangoffutt@msn.com"), "email should be sent to Dan");
  assert(emails[0].authorization === "Bearer test-resend-key", "email request should use the env API key");
  assert(emails[0].idempotencyKey === saved.data.id, "email request should use the lead id as the idempotency key");

  const sms = texts[0].body;
  assert(sms.To === "+14095550199", "sms should go to LEAD_NOTIFY_PHONE");
  assert(sms.From === "+14095550100", "sms should come from TWILIO_FROM_NUMBER");
  assert(sms.Body.includes(lead.name) && sms.Body.includes(lead.phone) && sms.Body.includes(lead.city), "sms missing request details");
  assert(texts[0].authorization.startsWith("Basic "), "sms request should use Twilio basic auth");

  await fetch(`${mock}/fail`, { method: "POST" });
  const failedNotify = await postLead({ ...lead, company: "Notify Failure Lot" }, "203.0.113.13");
  assert(failedNotify.response.status === 200 && failedNotify.data.ok === true, "notify failure must not break the form");

  const afterFailure = await recorded();
  assert(afterFailure.records.filter((item) => item.kind === "email").length === 2, "failed notify should still be attempted");

  let limited = false;
  for (let i = 0; i < 7; i += 1) {
    const attempt = await postLead({ ...lead, company: `Rate Limit ${i}` }, "203.0.113.14");
    if (attempt.response.status === 429) limited = true;
  }
  assert(limited, "rate limit should still reject a burst of quote requests");

  console.log(JSON.stringify({ ok: true, savedId: saved.data.id, failedNotifyId: failedNotify.data.id }));
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
