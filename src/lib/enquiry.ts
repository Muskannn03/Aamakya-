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

export function isValidPhoneNumber(value: string): boolean {
  if (!PHONE_ALLOWED_RE.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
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
      .email("Please enter a valid email address")
      .refine((v) => !hasControlChars(v), "Email address contains invalid characters"),
    phone: z
      .string()
      .trim()
      .min(7, "Please enter a valid phone number")
      .max(25, "Please enter a valid phone number")
      .refine(isValidPhoneNumber, "Please enter a valid phone number (7–15 digits)"),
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
        (v) => v.length >= 10,
        "Please provide a brief project description (min 10 characters)"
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

export const WHATSAPP_NUMBER = "919321144967";

export function resolveEnquiryService(service: string, customService?: string): string {
  if (service === CUSTOM_SERVICE_OPTION && customService?.trim()) {
    return `Custom: ${customService.trim()}`;
  }
  return service;
}

export function formatEnquiryWhatsAppMessage(data: {
  fullName: string;
  businessName?: string;
  email: string;
  phone: string;
  service: string;
  description: string;
}): string {
  const safeDescription =
    data.description.length > 1000
      ? `${data.description.slice(0, 997)}...`
      : data.description;

  const lines = [
    "New Project Enquiry — Aamakya Technologies",
    "",
    `Name: ${stripHeaderControlChars(data.fullName)}`,
    `Business: ${stripHeaderControlChars(data.businessName || "") || "N/A"}`,
    `Email: ${stripHeaderControlChars(data.email)}`,
    `Phone: ${stripHeaderControlChars(data.phone)}`,
    `Service: ${stripHeaderControlChars(data.service)}`,
    "",
    "Project Details:",
    safeDescription,
  ];
  return lines.join("\n");
}

export function buildEnquiryWhatsAppUrl(data: {
  fullName: string;
  businessName?: string;
  email: string;
  phone: string;
  service: string;
  description: string;
}): string {
  const text = formatEnquiryWhatsAppMessage(data);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
