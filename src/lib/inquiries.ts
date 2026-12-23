export const SERVICE_OPTIONS = [
  "SERFF, Florida I-File & State DOI Filings",
  "Interstate Compact (IIPRC) Filings",
  "Policy Form Drafting & Plain Language",
  "Advertising & Marketing Compliance",
  "50-State Regulatory Research & Market Entry",
  "General consultation",
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export type InquiryInput = {
  name: string;
  company: string;
  email: string;
  service: string;
  message: string;
  website?: string;
};

export type InquiryFieldErrors = Partial<
  Record<"name" | "company" | "email" | "service" | "message", string>
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiry(input: InquiryInput): InquiryFieldErrors {
  const errors: InquiryFieldErrors = {};
  const name = input.name.trim();
  const company = input.company.trim();
  const email = input.email.trim();
  const service = input.service.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = "Please enter your name.";
  } else if (name.length > 120) {
    errors.name = "Name must be 120 characters or fewer.";
  }

  if (company.length < 2) {
    errors.company = "Please enter your company name.";
  } else if (company.length > 160) {
    errors.company = "Company must be 160 characters or fewer.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    errors.email = "Please enter a valid email address.";
  }

  if (!SERVICE_OPTIONS.includes(service as ServiceOption)) {
    errors.service = "Please select a service or filing need.";
  }

  if (message.length < 20) {
    errors.message = "Please describe your filing need in at least 20 characters.";
  } else if (message.length > 4000) {
    errors.message = "Message must be 4,000 characters or fewer.";
  }

  return errors;
}
