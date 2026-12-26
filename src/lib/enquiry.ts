import { z } from "zod";

export const CUSTOM_SERVICE_OPTION = "Other / Custom" as const;

export const SERVICE_OPTIONS = [
  "App Development",
  "Attendance & Member Check-In Systems",
  "Booking, Queue & Appointment Portals",
  "CMS / Admin-Panel Store",
  "Digital Catalog & WhatsApp Ordering Store",
  "E-Commerce Website Development",
  "E-Commerce Website Redesign",
  "ERP Systems",
  "Hotel Management Systems",
  "IT Consulting & Solutions",
  "SEO & Digital Optimization",
  "Software Development",
  "UI/UX Design",
  "Website Design & Development",
  "Website Maintenance",
  CUSTOM_SERVICE_OPTION,
] as const;

const PHONE_ALLOWED_RE = /^\+?[0-9\s\-().]+$/;
const STRICT_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

function hasControlChars(value: string, allowNewlineAndTab = false): boolean {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (allowNewlineAndTab && (code === 0x09 || code === 0x0a)) {
      continue;
    }
    if (code <= 0x1f || (code >= 0x7f && code <= 0x9f)) {
      return true;
    }
  }
  return false;
}

export function stripHeaderControlChars(value: string): string {
  let out = "";
  let lastWasSpace = false;
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || (code >= 0x7f && code <= 0x9f)) {
      if (!lastWasSpace) {
        out += " ";
        lastWasSpace = true;
      }
      continue;
    }
    out += value[i];
    lastWasSpace = code === 0x20;
  }
  return out.trim();
}

export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 254) return false;
  if (hasControlChars(trimmed)) return false;
  return STRICT_EMAIL_RE.test(trimmed);
}

export function isValidPhoneNumber(value: string): boolean {
  const trimmed = value.trim();
  if (!PHONE_ALLOWED_RE.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("+91")) {
    return digits.length === 12;
  }
  if (trimmed.startsWith("+")) {
    return digits.length >= 10 && digits.length <= 15;
  }
  if (digits.startsWith("91") && digits.length === 12) {
    return true;
  }
  return digits.length === 10;
}

export const enquirySchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Full name is required (min 2 characters)")
      .max(100, "Full name must be 100 characters or fewer")
      .refine((v) => !hasControlChars(v), "Full name contains invalid characters"),
    businessName: z
      .string()
      .trim()
      .max(120, "Business name must be 120 characters or fewer")
      .refine((v) => !hasControlChars(v), "Business name contains invalid characters")
      .optional()
      .default(""),
    email: z
      .string()
      .trim()
      .max(254, "Email address is too long")
      .email("Please enter a complete email address (e.g. name@gmail.com)")
      .refine(
        isValidEmail,
        "Please enter a complete email address (e.g. name@gmail.com)"
      ),
    phone: z
      .string()
      .trim()
      .min(10, "Please enter a valid 10-digit phone number")
      .max(25, "Please enter a valid phone number")
      .refine(
        isValidPhoneNumber,
        "Please enter a valid 10-digit phone number (e.g. 9876543210 or +91 98765 43210)"
      ),
    service: z.enum(SERVICE_OPTIONS, {
      message: "Please select a valid service",
    }),
    customService: z
      .string()
      .trim()
      .max(120, "Custom service must be 120 characters or fewer")
      .refine((v) => !hasControlChars(v), "Custom service contains invalid characters")
      .optional()
      .default(""),
    description: z
      .string()
      .transform((v) => v.replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim())
      .refine(
        (v) => v.length >= 1,
        "Please provide a brief project description"
      )
      .refine(
        (v) => v.length <= 3000,
        "Project description must be 3000 characters or fewer"
      )
      .refine(
        (v) => !hasControlChars(v, true),
        "Project description contains invalid characters"
      ),
    website: z.string().max(200).optional().default(""),
    companyUrl: z.string().max(200).optional().default(""),
    formStartedAt: z.number().finite().optional(),
    interactionCount: z.number().int().min(0).max(500).optional().default(0),
    formToken: z
      .string()
      .trim()
      .min(20, "Unable to verify session. Please refresh the page and try again.")
      .max(300, "Invalid security token."),
  })
  .strict()
  .superRefine((data, ctx) => {
    if (
      data.service === CUSTOM_SERVICE_OPTION &&
      data.customService.trim().length < 2
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["customService"],
        message: "Please specify the service you need (min 2 characters)",
      });
    }
  });

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function resolveEnquiryService(service: string, customService?: string): string {
  if (service === CUSTOM_SERVICE_OPTION && customService?.trim()) {
    return `Custom: ${customService.trim()}`;
  }
  return service;
}
