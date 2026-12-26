import crypto from "crypto";

const TOKEN_TTL_MS = 30 * 60 * 1000; // 30 minutes
const MIN_HUMAN_FILL_MS = 2_500; // 2.5 seconds minimum to fill a real enquiry
const MAX_MAP_ENTRIES = 5_000;
const DUPLICATE_TTL_MS = 10 * 60 * 1000; // 10 minutes

const globalForSpam = globalThis as typeof globalThis & {
  __aamakyaEphemeralSpamSecret?: string;
  __aamakyaEnquiryDedupe?: Map<string, number>;
  __aamakyaConsumedNonces?: Map<string, number>;
};

function getSigningSecret(): string {
  const configured =
    process.env.SPAM_CHECK_SECRET?.trim() ||
    process.env.RESEND_API_KEY?.trim();
  if (configured) {
    return crypto
      .createHash("sha256")
      .update(`aamakya-invisible-guard:${configured}`)
      .digest("hex");
  }
  if (!globalForSpam.__aamakyaEphemeralSpamSecret) {
    globalForSpam.__aamakyaEphemeralSpamSecret = crypto
      .randomBytes(32)
      .toString("hex");
  }
  return globalForSpam.__aamakyaEphemeralSpamSecret;
}

function hashUserAgent(userAgent: string): string {
  return crypto
    .createHash("sha256")
    .update(userAgent.trim().slice(0, 300))
    .digest("hex")
    .slice(0, 16);
}

function signPayload(payload: string): string {
  return crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");
}

function pruneMap(store: Map<string, number>, now: number) {
  for (const [k, expiresAt] of store) {
    if (expiresAt <= now) {
      store.delete(k);
    }
  }
  if (store.size >= MAX_MAP_ENTRIES) {
    const oldestKey = store.keys().next().value;
    if (oldestKey) store.delete(oldestKey);
  }
}

export function createFormToken(userAgent: string): { token: string; expiresAt: number } {
  const issuedAt = Date.now();
  const expiresAt = issuedAt + TOKEN_TTL_MS;
  const nonce = crypto.randomBytes(10).toString("hex");
  const uaHash = hashUserAgent(userAgent);
  const payload = `${issuedAt}:${expiresAt}:${uaHash}:${nonce}`;
  const sig = signPayload(payload);
  return {
    token: `${payload}.${sig}`,
    expiresAt,
  };
}

export type FormTokenCheck =
  | { ok: true }
  | { ok: false; reason: "invalid" | "expired" | "too_fast" | "replayed" | "ua_mismatch" };

export function verifyAndConsumeFormToken(
  token: string,
  userAgent: string
): FormTokenCheck {
  const trimmed = token.trim();
  const dotIdx = trimmed.lastIndexOf(".");
  if (dotIdx <= 0) {
    return { ok: false, reason: "invalid" };
  }

  const payload = trimmed.slice(0, dotIdx);
  const providedSig = trimmed.slice(dotIdx + 1);
  if (!payload || !providedSig) {
    return { ok: false, reason: "invalid" };
  }

  const expectedSig = signPayload(payload);
  const aBuf = Buffer.from(providedSig);
  const bBuf = Buffer.from(expectedSig);
  if (aBuf.length !== bBuf.length || !crypto.timingSafeEqual(aBuf, bBuf)) {
    return { ok: false, reason: "invalid" };
  }

  const parts = payload.split(":");
  if (parts.length !== 4) {
    return { ok: false, reason: "invalid" };
  }

  const issuedAt = Number(parts[0]);
  const expiresAt = Number(parts[1]);
  const tokenUaHash = parts[2];
  const nonce = parts[3];

  if (!Number.isFinite(issuedAt) || !Number.isFinite(expiresAt) || !nonce) {
    return { ok: false, reason: "invalid" };
  }

  const now = Date.now();
  if (now > expiresAt) {
    return { ok: false, reason: "expired" };
  }

  if (now - issuedAt < MIN_HUMAN_FILL_MS || issuedAt > now + 60_000) {
    return { ok: false, reason: "too_fast" };
  }

  if (hashUserAgent(userAgent) !== tokenUaHash) {
    return { ok: false, reason: "ua_mismatch" };
  }

  if (!globalForSpam.__aamakyaConsumedNonces) {
    globalForSpam.__aamakyaConsumedNonces = new Map<string, number>();
  }
  const nonces = globalForSpam.__aamakyaConsumedNonces;
  pruneMap(nonces, now);

  if (nonces.has(nonce)) {
    return { ok: false, reason: "replayed" };
  }
  nonces.set(nonce, expiresAt);

  return { ok: true };
}

export function isSuspiciousFillTime(formStartedAt?: number): boolean {
  if (typeof formStartedAt !== "number" || !Number.isFinite(formStartedAt)) {
    return false;
  }
  const elapsed = Date.now() - formStartedAt;
  return elapsed < MIN_HUMAN_FILL_MS || elapsed < -60_000;
}

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "guerrillamail.net",
  "guerrillamail.org",
  "10minutemail.com",
  "tempmail.com",
  "temp-mail.org",
  "throwawaymail.com",
  "yopmail.com",
  "yopmail.fr",
  "trashmail.com",
  "getnada.com",
  "sharklasers.com",
  "dispostable.com",
  "fakeinbox.com",
  "maildrop.cc",
  "mohmal.com",
  "tempail.com",
]);

export function isDisposableEmail(email: string): boolean {
  const atIdx = email.lastIndexOf("@");
  if (atIdx < 0) return false;
  const domain = email.slice(atIdx + 1).trim().toLowerCase();
  return DISPOSABLE_DOMAINS.has(domain);
}

const SPAM_KEYWORD_RE =
  /\b(viagra|cialis|casino|slots|poker|porn|xxx|onlyfans|crypto\s*giveaway|guaranteed\s*backlinks|buy\s*backlinks|seo\s*packages|guest\s*post\s*offer|telegram\s*blast|whatsapp\s*bulk\s*sender|payday\s*loan|weight\s*loss\s*pills)\b/i;
const URL_RE = /(?:https?:\/\/|www\.)\S+/gi;
const REPEATED_CHAR_RE = /(.)\1{14,}/;

export function isLikelySpamContent(
  fullName: string,
  description: string
): boolean {
  const combined = `${fullName}\n${description}`;
  const urlMatches = combined.match(URL_RE);
  if (urlMatches && urlMatches.length >= 3) {
    return true;
  }
  if (SPAM_KEYWORD_RE.test(combined)) {
    return true;
  }
  if (REPEATED_CHAR_RE.test(description)) {
    return true;
  }
  // Excessive shouting caps spam heuristic on longer descriptions.
  const letters = description.replace(/[^A-Za-z]/g, "");
  if (letters.length >= 40) {
    const uppers = letters.replace(/[^A-Z]/g, "").length;
    if (uppers / letters.length > 0.85) {
      return true;
    }
  }
  return false;
}

export function isDuplicateSubmission(
  email: string,
  description: string
): boolean {
  if (!globalForSpam.__aamakyaEnquiryDedupe) {
    globalForSpam.__aamakyaEnquiryDedupe = new Map<string, number>();
  }
  const store = globalForSpam.__aamakyaEnquiryDedupe;
  const now = Date.now();
  pruneMap(store, now);

  const normalized = `${email.trim().toLowerCase()}::${description
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")}`;
  const hash = crypto.createHash("sha256").update(normalized).digest("hex");

  const existingExpiry = store.get(hash);
  if (existingExpiry && existingExpiry > now) {
    return true;
  }

  store.set(hash, now + DUPLICATE_TTL_MS);
  return false;
}
