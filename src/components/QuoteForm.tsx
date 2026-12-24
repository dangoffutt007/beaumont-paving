"use client";

import { FormEvent, useState } from "react";
import { cityOptions, serviceOptions, site } from "@/config/site";

type Errors = Partial<Record<string, string>>;

const initial = {
  name: "",
  company: "",
  phone: "",
  email: "",
  service: "",
  projectSize: "",
  city: "",
  details: "",
  website: "",
};

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "bad">("idle");
  const [message, setMessage] = useState("");

  function update(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrors({});
    setMessage("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as { ok?: boolean; errors?: Errors; error?: string };
      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setStatus("bad");
        setMessage(data.error ?? "Check the highlighted fields and try again.");
        return;
      }
      setValues(initial);
      setStatus("ok");
      setMessage("Quote request received. A coordinator will follow up by phone or email.");
    } catch {
      setStatus("bad");
      setMessage(`The request could not be sent. Call ${site.phoneDisplay}.`);
    }
  }

  return (
    <form className={compact ? "quote-form compact" : "quote-form"} onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <label>
          Name
          <input name="name" autoComplete="name" value={values.name} onChange={(e) => update("name", e.target.value)} required />
          {errors.name ? <span className="field-error">{errors.name}</span> : null}
        </label>
        <label>
          Company / property
          <input name="company" autoComplete="organization" value={values.company} onChange={(e) => update("company", e.target.value)} required />
          {errors.company ? <span className="field-error">{errors.company}</span> : null}
        </label>
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={(e) => update("phone", e.target.value)} required />
          {errors.phone ? <span className="field-error">{errors.phone}</span> : null}
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" value={values.email} onChange={(e) => update("email", e.target.value)} required />
          {errors.email ? <span className="field-error">{errors.email}</span> : null}
        </label>
        <label>
          Service needed
          <select name="service" value={values.service} onChange={(e) => update("service", e.target.value)} required>
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {errors.service ? <span className="field-error">{errors.service}</span> : null}
        </label>
        <label>
          Approximate size / sq ft
          <input name="projectSize" value={values.projectSize} onChange={(e) => update("projectSize", e.target.value)} placeholder="Example: 18,000 sq ft" required />
          {errors.projectSize ? <span className="field-error">{errors.projectSize}</span> : null}
        </label>
        <label className={compact ? "full" : undefined}>
          City
          <select name="city" value={values.city} onChange={(e) => update("city", e.target.value)} required>
            <option value="">Select a city</option>
            {cityOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {errors.city ? <span className="field-error">{errors.city}</span> : null}
        </label>
        <label className="full">
          Project details
          <textarea name="details" value={values.details} onChange={(e) => update("details", e.target.value)} required />
          {errors.details ? <span className="field-error">{errors.details}</span> : null}
        </label>
        <div className="hp" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update("website", e.target.value)} />
          </label>
        </div>
      </div>
      <button className="btn btn-amber" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request a free estimate"}
      </button>
      <p className="privacy">
        Commercial properties only. Requests are stored for follow-up and are not published.
      </p>
      <p className="privacy">
        Prefer to talk? Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>.
      </p>
      <p className={`form-status ${status === "ok" ? "ok" : status === "bad" ? "bad" : ""}`} role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
