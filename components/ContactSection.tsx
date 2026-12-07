"use client";

import { useState } from "react";
import { CONTACT_CONTENT, SERVICES_CONTENT } from "@/data/siteContent";

const PROJECT_TYPES = [
  ...SERVICES_CONTENT.items.map((item) => item.title),
  "Other",
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  location: string;
  details: string;
}

interface ContactSectionProps {
  defaultServiceType?: string;
}

function makeInitialForm(defaultServiceType?: string): FormState {
  const validServiceType =
    defaultServiceType && PROJECT_TYPES.includes(defaultServiceType)
      ? defaultServiceType
      : PROJECT_TYPES[0];
  return {
    name: "",
    email: "",
    phone: "",
    serviceType: validServiceType,
    location: "",
    details: "",
  };
}

export default function ContactSection({
  defaultServiceType,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(() =>
    makeInitialForm(defaultServiceType),
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError(null);
  };

  const buildMailtoHref = () => {
    const projectLabel = form.serviceType || "General inquiry";
    const subject = encodeURIComponent(
      `Quote Request (${projectLabel}) - ${form.name || "New Inquiry"}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        form.phone ? `Phone: ${form.phone}` : null,
        `Project Type: ${projectLabel}`,
        form.location ? `Location: ${form.location}` : null,
        "",
        "Project Details:",
        form.details,
      ]
        .filter((line) => line !== null)
        .join("\n"),
    );
    return `mailto:${CONTACT_CONTENT.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    if (!form.serviceType) {
      setError("Please select a project type.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
      };

      if (!response.ok || !data.ok) {
        setError(
          data.error ||
            "Could not send your request. Please check your details.",
        );
        return;
      }

      setSubmittedRef(data.referenceId || "RECEIVED");
    } catch {
      setError("Network error while sending. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(makeInitialForm(defaultServiceType));
    setSubmittedRef(null);
    setError(null);
  };

  return (
    <section
      id="contact"
      className="bg ov graded-media"
      style={{ backgroundImage: `url(${CONTACT_CONTENT.backgroundImage})` }}
    >
      <div className="contact-inner">
        <div className="contact-copy">
          <div className="contact-eyebrow" data-reveal="">
            Our Stucco Services
          </div>
          <h2 data-reveal="" style={{ transitionDelay: "70ms" }}>
            Tell us about your project and we’ll follow up with an{" "}
            <span className="contact-accent">estimate.</span>
          </h2>
          <p
            className="contact-sub"
            data-reveal=""
            style={{ transitionDelay: "140ms" }}
          >
            Quality stucco finishes for lasting beauty in Calgary and
            surrounding areas.
          </p>
          <div
            className="contact-trust"
            data-reveal=""
            style={{ transitionDelay: "220ms" }}
          >
            <div className="trust-item">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
              <span>Quality Workmanship</span>
            </div>
            <div className="trust-item">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 10.5L12 3l9 7.5" />
                <path d="M5 9.5V20h14V9.5" />
                <path d="M9.5 20v-6h5v6" />
              </svg>
              <span>Residential &amp; Commercial</span>
            </div>
            <div className="trust-item">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Calgary &amp; Surrounding Areas</span>
            </div>
          </div>
        </div>

        <div
          className="quote-card-reveal"
          data-reveal=""
          style={{ transitionDelay: "130ms" }}
        >
          <div className="quote-card">
          {submittedRef ? (
            <div className="quote-success" role="status">
              <div className="quote-badge" aria-hidden="true">
                ✓
              </div>
              <h3>Quote request received</h3>
              <p>
                Thanks, <strong>{form.name}</strong>. We’ve logged your{" "}
                <strong>{form.serviceType.toLowerCase()}</strong> inquiry (Ref:{" "}
                <code>{submittedRef}</code>) and will respond to{" "}
                <strong>{form.email}</strong>.
              </p>
              <div className="quote-success-actions">
                <a className="btn quote-submit" href={buildMailtoHref()}>
                  <span>Open in email app</span>
                  <span className="btn-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <button
                  type="button"
                  className="quote-reset"
                  onClick={handleReset}
                >
                  Send another request
                </button>
              </div>
            </div>
          ) : (
            <form className="quote-form" onSubmit={handleSubmit} noValidate>
              <h3 className="quote-title">
                Request a <span>quote</span>
              </h3>
              <label className="quote-field">
                <span className="quote-label">Project type</span>
                <div className="quote-select-wrap">
                  <select
                    name="serviceType"
                    value={form.serviceType}
                    onChange={(e) => updateField("serviceType", e.target.value)}
                    className={form.serviceType ? "" : "is-placeholder"}
                    required
                  >
                    <option value="" disabled>
                      Select a project type
                    </option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <svg
                    className="quote-chevron"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </label>

              <label className="quote-field">
                <span className="quote-label">Name</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your full name"
                  required
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                />
              </label>

              <label className="quote-field">
                <span className="quote-label">Email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                />
              </label>

              <label className="quote-field">
                <span className="quote-label">Phone (optional)</span>
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="(403) 123-4567"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                />
              </label>

              <label className="quote-field">
                <span className="quote-label">Location (optional)</span>
                <input
                  type="text"
                  name="location"
                  placeholder="Calgary, Alberta"
                  value={form.location}
                  onChange={(e) => updateField("location", e.target.value)}
                />
              </label>

              <label className="quote-field">
                <span className="quote-label">Project details</span>
                <textarea
                  name="details"
                  rows={3}
                  required
                  placeholder="Tell us about your project..."
                  value={form.details}
                  onChange={(e) => updateField("details", e.target.value)}
                />
              </label>

              {error && (
                <p className="quote-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="btn quote-submit"
                disabled={submitting}
              >
                <span>
                  {submitting ? "Sending request…" : CONTACT_CONTENT.ctaLabel}
                </span>
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </form>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}
