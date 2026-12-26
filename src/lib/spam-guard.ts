import crypto from "crypto";

const CHALLENGE_TTL_MS = 20 * 60 * 1000; // 20 minutes
const MIN_HUMAN_FILL_MS = 2_500; // 2.5 seconds minimum to fill a real enquiry
const MAX_DUPLICATE_ENTRIES = 5_000;
const DUPLICATE_TTL_MS = 10 * 60 * 1000; // 10 minutes

const globalForSpam = globalThis as typeof globalThis & {
  __aamakyaEphemeralSpamSecret?: string;
  __aamakyaEnquiryDedupe?: Map<string, number>;
};

function getSigningSecret(): string {
  const configured =
    process.env.SPAM_CHECK_SECRET?.trim() ||
    process.env.RESEND_API_KEY?.trim();
  if (configured) {
    return crypto
      .createHash("sha256")
      .update(`aamakya-spam-check:${configured}`)
      .digest("hex");
  }
  if (!globalForSpam.__aamakyaEphemeralSpamSecret) {
    globalForSpam.__aamakyaEphemeralSpamSecret = crypto
      .randomBytes(32)
      .toString("hex");
  }
  return globalForSpam.__aamakyaEphemeralSpamSecret;
}

function signPayload(payload: string): string {
  return crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");
}

export interface SpamChallenge {
  question: string;
  token: string;
  expiresAt: number;
}

export function createSpamChallenge(): SpamChallenge {
  const a = crypto.randomInt(2, 10);
  const b = crypto.randomInt(1, 9);
  const expiresAt = Date.now() + CHALLENGE_TTL_MS;
  const nonce = crypto.randomBytes(6).toString("hex");
  const payload = `${a}:${b}:${expiresAt}:${nonce}`;
  const sig = signPayload(payload);
  return {
    question: `${a} + ${b}`,
    token: `${payload}.${sig}`,
    expiresAt,
  };
}

export function verifySpamChallenge(
  token: string,
  answerRaw: string
): { ok: true } | { ok: false; reason: "invalid" | "expired" | "mismatch" } {
  const trimmedToken = token.trim();
  const trimmedAnswer = answerRaw.trim();
  const dotIdx = trimmedToken.lastIndexOf(".");
  if (dotIdx <= 0) {
    return { ok: false, reason: "invalid" };
  }

  const payload = trimmedToken.slice(0, dotIdx);
  const providedSig = trimmedToken.slice(dotIdx + 1);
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

  const left = Number(parts[0]);
  const right = Number(parts[1]);
  const expiresAt = Number(parts[2]);
  if (
    !Number.isInteger(left) ||
    !Number.isInteger(right) ||
    !Number.isFinite(expiresAt)
  ) {
    return { ok: false, reason: "invalid" };
  }

  if (Date.now() > expiresAt) {
    return { ok: false, reason: "expired" };
  }

  if (!/^\d{1,3}$/.test(trimmedAnswer)) {
    return { ok: false, reason: "mismatch" };
  }

  if (Number(trimmedAnswer) !== left + right) {
    return { ok: false, reason: "mismatch" };
  }

  return { ok: true };
}

export function isSuspiciousFillTime(formStartedAt?: number): boolean {
  if (typeof formStartedAt !== "number" || !Number.isFinite(formStartedAt)) {
    return false;
  }
  const elapsed = Date.now() - formStartedAt;
  // Too fast for a human, or timestamp forged in the future (> 60s skew tolerance).
  return elapsed < MIN_HUMAN_FILL_MS || elapsed < -60_000;
}

const SPAM_KEYWORD_RE =
  /\b(viagra|cialis|casino|slots|poker|porn|xxx|onlyfans|crypto\s*giveaway|guaranteed\s*backlinks|buy\s*backlinks|seo\s*packages|guest\s*post\s*offer|telegram\s*blast|whatsapp\s*bulk\s*sender)\b/i;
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

  for (const [k, expiresAt] of store) {
    if (expiresAt <= now) {
      store.delete(k);
    }
  }

  const normalized = `${email.trim().toLowerCase()}::${description
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")}`;
  const hash = crypto.createHash("sha256").update(normalized).digest("hex");

  const existingExpiry = store.get(hash);
  if (existingExpiry && existingExpiry > now) {
    return true;
  }

  if (store.size >= MAX_DUPLICATE_ENTRIES) {
    const oldestKey = store.keys().next().value;
    if (oldestKey) store.delete(oldestKey);
  }

  store.set(hash, now + DUPLICATE_TTL_MS);
  return false;
}
