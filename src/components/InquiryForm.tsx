"use client";

import { FormEvent, useState } from "react";
import {
  buildInquiryMailto,
  LINKEDIN_URL,
  postInquiry,
  resolveFormEndpoint,
} from "@/lib/form-delivery";
import {
  SERVICE_OPTIONS,
  validateInquiry,
  type InquiryFieldErrors,
  type InquiryInput,
} from "@/lib/inquiries";

const FORM_ENDPOINT =
  process.env.NEXT_PUBLIC_FORM_ENDPOINT || "https://formspree.io/f/moewkzjb";
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

const INITIAL = {
  name: "",
  company: "",
  email: "",
  service: "",
  message: "",
  website: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function usableContactEmail(value: string): string | null {
  const email = value.trim();
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return null;
  }
  return email;
}

export function InquiryForm() {
  const endpoint = resolveFormEndpoint(FORM_ENDPOINT);
  const contactEmail = usableContactEmail(CONTACT_EMAIL);
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "prepared" | "error"
  >("idle");
  const [errorKind, setErrorKind] = useState<"validation" | "delivery" | null>(null);
  const [formMessage, setFormMessage] = useState("");
  const [prepared, setPrepared] = useState<InquiryInput | null>(null);

  function update(field: keyof typeof INITIAL, value: string) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (errorKind === "validation") {
      const nextErrors = validateInquiry(nextValues);
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length === 0) {
        setFormMessage("");
        setErrorKind(null);
        setStatus("idle");
      }
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateInquiry(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setErrorKind("validation");
      setFormMessage("Please correct the highlighted fields.");
      return;
    }

    if (values.website.trim()) {
      setStatus("success");
      setErrorKind(null);
      setFormMessage(
        "Thank you. Your inquiry has been received. Jack will follow up using the email address you provided.",
      );
      setValues(INITIAL);
      return;
    }

    if (!endpoint) {
      setPrepared({ ...values });
      setStatus("prepared");
      setErrorKind(null);
      setFormMessage("");
      return;
    }

    setStatus("submitting");
    setErrorKind(null);
    setFormMessage("");

    try {
      await postInquiry(endpoint, values);
      setValues(INITIAL);
      setErrors({});
      setStatus("success");
      setFormMessage(
        "Thank you. Your inquiry has been received. Jack will follow up using the email address you provided.",
      );
    } catch (error) {
      setStatus("error");
      setErrorKind("delivery");
      setFormMessage(
        error instanceof Error
          ? error.message
          : "The inquiry could not be sent. Please try again, or reach Jack on LinkedIn.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        className="border border-success/30 bg-[#eef5f1] px-6 py-8"
        role="status"
        aria-live="polite"
      >
        <p className="font-serif text-2xl text-navy">Inquiry received</p>
        <p className="mt-3 text-base leading-7 text-slate">{formMessage}</p>
        <button
          type="button"
          className="mt-6 border border-navy px-4 py-2 text-sm font-semibold text-navy transition hover:bg-navy hover:text-ivory"
          onClick={() => {
            setStatus("idle");
            setFormMessage("");
          }}
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  if (status === "prepared" && prepared) {
    const mailto = contactEmail ? buildInquiryMailto(contactEmail, prepared) : null;

    return (
      <div
        className="border border-line bg-ivory px-6 py-8"
        role="status"
        aria-live="polite"
      >
        <p className="font-serif text-2xl text-navy">Reach Jack directly</p>
        <p className="mt-3 text-base leading-7 text-slate">
          This form is not connected to an inbox yet. You can reach Jack directly
          on LinkedIn
          {mailto ? ", or open your email app with these details filled in." : "."}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-navy bg-navy px-4 py-3 text-sm font-semibold text-ivory transition hover:bg-navy-mid"
          >
            Connect on LinkedIn
          </a>
          {mailto ? (
            <a
              href={mailto}
              className="inline-flex items-center justify-center border border-navy px-4 py-3 text-sm font-semibold text-navy transition hover:bg-navy hover:text-ivory"
            >
              Email these details
            </a>
          ) : null}
        </div>
        <button
          type="button"
          className="mt-6 text-sm font-semibold text-navy underline decoration-brass underline-offset-4"
          onClick={() => {
            setStatus("idle");
            setPrepared(null);
          }}
        >
          Edit inquiry
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit} noValidate>
      {!endpoint ? (
        <p className="border border-line bg-ivory px-4 py-3 text-sm leading-6 text-slate">
          Online inquiries are not connected yet. Complete the form to reach Jack
          directly on LinkedIn
          {contactEmail ? " or from your email app." : "."}{" "}
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-navy underline decoration-brass underline-offset-4"
          >
            Connect on LinkedIn
          </a>
          .
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label="Name"
          value={values.name}
          error={errors.name}
          autoComplete="name"
          onChange={(value) => update("name", value)}
        />
        <Field
          id="company"
          label="Company"
          value={values.company}
          error={errors.company}
          autoComplete="organization"
          onChange={(value) => update("company", value)}
        />
      </div>

      <Field
        id="email"
        label="Email"
        type="email"
        value={values.email}
        error={errors.email}
        autoComplete="email"
        onChange={(value) => update("email", value)}
      />

      <div>
        <label htmlFor="service" className="mb-2 block text-sm font-semibold text-navy">
          Service / Filing Need
        </label>
        <select
          id="service"
          name="service"
          value={values.service}
          onChange={(event) => update("service", event.target.value)}
          className={`w-full border bg-white px-3 py-3 text-base text-ink outline-none transition focus:border-navy ${
            errors.service ? "border-danger" : "border-line-strong"
          }`}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "service-error" : undefined}
        >
          <option value="">Select a service</option>
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.service ? (
          <p id="service-error" className="mt-2 text-sm text-danger">
            {errors.service}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-semibold text-navy">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          className={`w-full resize-y border bg-white px-3 py-3 text-base text-ink outline-none transition focus:border-navy ${
            errors.message ? "border-danger" : "border-line-strong"
          }`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-sm text-danger">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      {formMessage && status === "error" ? (
        <p className="text-sm leading-6 text-danger" role="alert">
          {formMessage}{" "}
          {errorKind === "delivery" ? (
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4"
            >
              Connect on LinkedIn
            </a>
          ) : null}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full border border-navy bg-navy px-5 py-3 text-sm font-semibold tracking-wide text-ivory transition hover:bg-navy-mid disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? "Sending inquiry…" : "Request a Consultation"}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-navy">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full border bg-white px-3 py-3 text-base text-ink outline-none transition focus:border-navy ${
          error ? "border-danger" : "border-line-strong"
        }`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
