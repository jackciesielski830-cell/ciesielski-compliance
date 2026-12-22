import type { InquiryInput } from "@/lib/inquiries";

const LINKEDIN_URL = "https://www.linkedin.com/in/jack-ciesielski-35ba2952";

export { LINKEDIN_URL };

export type ResolvedEndpoint = {
  url: string;
  fields: Record<string, string>;
};

export function resolveFormEndpoint(raw: string): ResolvedEndpoint | null {
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return null;
  }

  const fields: Record<string, string> = {};
  const accessKey = parsed.searchParams.get("access_key");
  if (accessKey) {
    fields.access_key = accessKey;
    parsed.searchParams.delete("access_key");
  }

  return { url: parsed.toString(), fields };
}

export function inquiryPayload(
  input: InquiryInput,
  extra: Record<string, string> = {},
): Record<string, string> {
  return {
    name: input.name.trim(),
    company: input.company.trim(),
    email: input.email.trim(),
    service: input.service.trim(),
    message: input.message.trim(),
    ...extra,
  };
}

export function buildInquiryMailto(contactEmail: string, input: InquiryInput): string {
  const subject = `Consultation inquiry from ${input.name.trim()} — ${input.company.trim()}`;
  const body = [
    `Name: ${input.name.trim()}`,
    `Company: ${input.company.trim()}`,
    `Email: ${input.email.trim()}`,
    `Service / Filing Need: ${input.service.trim()}`,
    "",
    input.message.trim(),
  ].join("\n");

  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

type ProviderPayload = {
  ok?: boolean;
  success?: boolean;
  message?: string;
  error?: string;
};

export async function postInquiry(
  endpoint: ResolvedEndpoint,
  input: InquiryInput,
): Promise<void> {
  let response: Response;
  try {
    response = await fetch(endpoint.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(inquiryPayload(input, endpoint.fields)),
    });
  } catch {
    throw new Error(
      "The inquiry could not be sent. Please try again, or reach Jack on LinkedIn.",
    );
  }

  let payload: ProviderPayload | null = null;
  const text = await response.text();
  if (text) {
    try {
      payload = JSON.parse(text) as ProviderPayload;
    } catch {
      payload = null;
    }
  }

  if (!response.ok || payload?.ok === false || payload?.success === false) {
    const detail =
      typeof payload?.message === "string"
        ? payload.message
        : typeof payload?.error === "string"
          ? payload.error
          : "";
    throw new Error(
      detail && detail.length <= 180
        ? detail
        : "The inquiry could not be sent. Please try again, or reach Jack on LinkedIn.",
    );
  }
}
