import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import {
  WHATSAPP_NUMBER,
  enquirySchema,
  formatEnquiryWhatsAppMessage,
  resolveEnquiryService,
  stripHeaderControlChars,
  type EnquiryInput,
} from "@/lib/enquiry";
import { createRateLimiter } from "@/lib/rate-limit";
import { getSiteOrigin } from "@/lib/site-url";

const MAX_BODY_BYTES = 16 * 1024; // 16 KB hard cap
const RESEND_TIMEOUT_MS = 12_000;
const SUCCESS_MESSAGE =
  "Thank you! Your enquiry has been received. Our team will get back to you shortly.";

const checkEnquiryRateLimit = createRateLimiter({
  windowMs: 10 * 60 * 1000, // 10 minutes
  maxRequests: 5,
});

// Serialize local file writes within the process to avoid lost updates/corruption.
let writeQueue: Promise<void> = Promise.resolve();

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate, private",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });
}

function getClientIp(req: NextRequest): string {
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);

  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }

  return "unknown";
}

function isAllowedOrigin(req: NextRequest): boolean {
  const secFetchSite = req.headers.get("sec-fetch-site");
  if (secFetchSite === "cross-site") {
    return false;
  }

  const originHeader = req.headers.get("origin");
  const refererHeader = req.headers.get("referer");
  const candidate = originHeader || refererHeader;

  if (!candidate) {
    return true;
  }

  let candidateOrigin: string;
  try {
    candidateOrigin = new URL(candidate).origin;
  } catch {
    return false;
  }

  const allowedOrigins = new Set<string>([getSiteOrigin()]);

  const host = (req.headers.get("x-forwarded-host") || req.headers.get("host"))
    ?.split(",")[0]
    ?.trim();
  const proto =
    req.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ||
    req.nextUrl.protocol.replace(":", "") ||
    "https";

  if (host) {
    try {
      allowedOrigins.add(new URL(`${proto}://${host}`).origin);
    } catch {
      // Ignore malformed host headers
    }
    if (process.env.NODE_ENV !== "production") {
      try {
        allowedOrigins.add(new URL(`http://${host}`).origin);
      } catch {
        // Ignore malformed host headers
      }
    }
  }

  return allowedOrigins.has(candidateOrigin);
}

async function readJsonWithLimit(
  req: NextRequest,
  maxBytes: number
): Promise<
  | { ok: true; data: unknown }
  | { ok: false; status: number; error: string }
> {
  const contentLengthHeader = req.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > maxBytes) {
      return {
        ok: false,
        status: 413,
        error: "Request payload is too large.",
      };
    }
  }

  if (!req.body) {
    return { ok: false, status: 400, error: "Request body is required." };
  }

  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel();
        return {
          ok: false,
          status: 413,
          error: "Request payload is too large.",
        };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, status: 400, error: "Unable to read request body." };
  }

  const merged = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  const text = new TextDecoder("utf-8", { fatal: false }).decode(merged);
  try {
    const data: unknown = JSON.parse(text);
    if (data === null || typeof data !== "object" || Array.isArray(data)) {
      return { ok: false, status: 400, error: "Invalid request payload." };
    }
    return { ok: true, data };
  } catch {
    return { ok: false, status: 400, error: "Invalid JSON payload." };
  }
}

async function storeEnquiry(record: Record<string, unknown>) {
  const runWrite = async () => {
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "enquiries.json");
    const tempPath = path.join(
      dataDir,
      `enquiries.${process.pid}.${crypto.randomUUID()}.tmp`
    );

    await fs.mkdir(dataDir, { recursive: true, mode: 0o700 });

    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      const parsed: unknown = JSON.parse(raw);
      existing = Array.isArray(parsed) ? parsed : [];
    } catch {
      existing = [];
    }

    existing.push(record);
    await fs.writeFile(tempPath, JSON.stringify(existing, null, 2), {
      encoding: "utf-8",
      mode: 0o600,
    });
    await fs.rename(tempPath, filePath);
  };

  const pending = writeQueue.then(runWrite, runWrite);
  writeQueue = pending.catch(() => {
    // Keep queue alive after a failed write
  });
  return pending;
}

function isReadOnlyFsError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const code = (error as { code?: unknown }).code;
  return code === "EROFS" || code === "EACCES" || code === "EPERM";
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timed out`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function sendEnquiryEmail(
  data: EnquiryInput,
  resendApiKey: string
) {
  const companyEmail = stripHeaderControlChars(
    process.env.COMPANY_EMAIL?.trim() || "aamakyatechnologies@gmail.com"
  );
  const fromEmail = stripHeaderControlChars(
    process.env.RESEND_FROM_EMAIL?.trim() ||
      "Aamakya Website <no-reply@aamakya.com>"
  );

  const safeFullName = stripHeaderControlChars(data.fullName);
  const safeBusinessName = stripHeaderControlChars(data.businessName);
  const resolvedService = resolveEnquiryService(data.service, data.customService);
  const safeService = stripHeaderControlChars(resolvedService);
  const safeEmail = stripHeaderControlChars(data.email);
  const safePhone = stripHeaderControlChars(data.phone);

  const resend = new Resend(resendApiKey);

  const { error } = await withTimeout(
    resend.emails.send({
      from: fromEmail,
      to: [companyEmail],
      replyTo: safeEmail,
      subject: `New Project Enquiry: ${safeService} — ${safeFullName}`.slice(
        0,
        200
      ),
      text: [
        `New enquiry received from Aamakya Technologies website:`,
        ``,
        `Full Name: ${safeFullName}`,
        `Business Name: ${safeBusinessName || "N/A"}`,
        `Email: ${safeEmail}`,
        `Phone: ${safePhone}`,
        `Service Required: ${safeService}`,
        ``,
        `Project Description:`,
        data.description,
      ].join("\n"),
    }),
    RESEND_TIMEOUT_MS,
    "Resend API request"
  );

  if (error) {
    // Log internally for diagnostics; never surface raw upstream details to the client.
    console.error("[Enquiry API] Resend dispatch rejected:", error.name || "error", error.message || "");
    throw new Error("EMAIL_DISPATCH_FAILED");
  }
}

async function sendWhatsAppNotification(
  data: EnquiryInput,
  token: string,
  phoneNumberId: string
) {
  const cleanPhoneId = phoneNumberId.trim();
  if (!/^\d+$/.test(cleanPhoneId)) {
    console.error("[Enquiry API] Invalid WHATSAPP_PHONE_NUMBER_ID format.");
    return;
  }

  const rawTo = process.env.WHATSAPP_TO_NUMBER?.trim() || WHATSAPP_NUMBER;
  const cleanTo = rawTo.replace(/\D/g, "");
  if (cleanTo.length < 7 || cleanTo.length > 15) {
    console.error("[Enquiry API] Invalid WHATSAPP_TO_NUMBER format.");
    return;
  }

  const resolvedService = resolveEnquiryService(data.service, data.customService);
  const bodyText = formatEnquiryWhatsAppMessage({
    fullName: data.fullName,
    businessName: data.businessName,
    email: data.email,
    phone: data.phone,
    service: resolvedService,
    description: data.description,
  });

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10_000);
  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${cleanPhoneId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: cleanTo,
          type: "text",
          text: { preview_url: false, body: bodyText.slice(0, 4096) },
        }),
        signal: controller.signal,
      }
    );

    if (!res.ok) {
      console.error("[Enquiry API] WhatsApp Cloud API rejected:", res.status);
    }
  } catch (err) {
    console.error(
      "[Enquiry API] WhatsApp Cloud API failed:",
      err instanceof Error ? err.message : "Unknown error"
    );
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!isAllowedOrigin(req)) {
      return jsonResponse(
        { error: "Cross-origin requests are not allowed." },
        403
      );
    }

    const contentType = req.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return jsonResponse(
        { error: "Content-Type must be application/json." },
        415
      );
    }

    const clientIp = getClientIp(req);
    const rate = checkEnquiryRateLimit(clientIp);
    if (!rate.allowed) {
      return jsonResponse(
        {
          error:
            "Too many enquiries submitted. Please wait a few minutes and try again.",
        },
        429,
        { "Retry-After": String(rate.retryAfterSeconds) }
      );
    }

    const bodyResult = await readJsonWithLimit(req, MAX_BODY_BYTES);
    if (!bodyResult.ok) {
      return jsonResponse({ error: bodyResult.error }, bodyResult.status);
    }

    const parsed = enquirySchema.safeParse(bodyResult.data);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message || "Invalid form submission.";
      return jsonResponse({ error: firstError }, 400);
    }

    // Honeypot spam check: return identical 201 response to prevent bot fingerprinting.
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return jsonResponse({ message: SUCCESS_MESSAGE }, 201);
    }

    const resolvedService = resolveEnquiryService(
      parsed.data.service,
      parsed.data.customService
    );

    const record = {
      id: crypto.randomUUID(),
      fullName: parsed.data.fullName,
      businessName: parsed.data.businessName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      service: resolvedService,
      description: parsed.data.description,
      submittedAt: new Date().toISOString(),
    };

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const waToken = process.env.WHATSAPP_CLOUD_TOKEN?.trim();
    const waPhoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();

    if (resendApiKey) {
      // Send via Resend first so read-only serverless hosts don't block delivery
      // and failed sends don't create duplicate local records on retry.
      await sendEnquiryEmail(parsed.data, resendApiKey);
      try {
        await storeEnquiry(record);
      } catch (storageError) {
        if (isReadOnlyFsError(storageError)) {
          console.info(
            "[Enquiry API] Filesystem is read-only; email dispatched without local backup."
          );
        } else {
          console.error(
            "[Enquiry API] Local backup failed after email dispatch:",
            storageError instanceof Error ? storageError.message : "Unknown error"
          );
        }
      }
    } else {
      await storeEnquiry(record);
      console.info(
        "[Enquiry API] RESEND_API_KEY not configured; enquiry stored locally without email dispatch."
      );
    }

    if (waToken && waPhoneNumberId) {
      await sendWhatsAppNotification(parsed.data, waToken, waPhoneNumberId);
    }

    return jsonResponse({ message: SUCCESS_MESSAGE }, 201);
  } catch (error) {
    console.error(
      "[Enquiry API Error]:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return jsonResponse(
      { error: "Unable to process your enquiry right now. Please try again." },
      500
    );
  }
}
