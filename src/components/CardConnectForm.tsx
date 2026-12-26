"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  Phone,
  User,
} from "lucide-react";
import {
  CUSTOM_SERVICE_OPTION,
  SERVICE_OPTIONS,
  isValidEmail,
  isValidPhoneNumber,
} from "@/lib/enquiry";
import { useSpamShield } from "@/lib/use-spam-challenge";

const TIME_SLOTS: Array<{ label: string; hour24: number; minute: number }> = [
  { label: "11:00 AM", hour24: 11, minute: 0 },
  { label: "2:30 PM", hour24: 14, minute: 30 },
  { label: "4:00 PM", hour24: 16, minute: 0 },
];

interface DateOption {
  key: string;
  label: string;
  fullDate: string;
}

function formatLocalIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatIsoDateForDisplay(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatTime24To12(time24: string): string {
  const match = /^(\d{2}):(\d{2})$/.exec(time24);
  if (!match) return time24;
  const h = Number(match[1]);
  const m = match[2];
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m} ${suffix}`;
}

function buildDateOptions(now: Date): DateOption[] {
  const fmtWeekday = new Intl.DateTimeFormat("en-IN", { weekday: "short" });
  const fmtShort = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  const fmtFull = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return [0, 1, 2].map((offset) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    const weekday = fmtWeekday.format(d);
    const label =
      offset === 0
        ? `Today (${weekday})`
        : offset === 1
        ? `Tomorrow (${weekday})`
        : fmtShort.format(d);
    return {
      key: formatLocalIsoDate(d),
      label,
      fullDate: fmtFull.format(d),
    };
  });
}

// Subscribe to a live local-minute clock so dates & past-time indicators roll forward automatically.
function subscribeMinuteClock(onChange: () => void): () => void {
  const interval = window.setInterval(onChange, 60_000);
  const handleVisibility = () => {
    if (!document.hidden) onChange();
  };
  document.addEventListener("visibilitychange", handleVisibility);
  return () => {
    window.clearInterval(interval);
    document.removeEventListener("visibilitychange", handleVisibility);
  };
}

function getMinuteBucketSnapshot(): string {
  const now = new Date();
  return `${formatLocalIsoDate(now)}T${now.getHours()}:${now.getMinutes()}`;
}

function getServerMinuteSnapshot(): string {
  return "";
}

export default function CardConnectForm() {
  const clockBucket = useSyncExternalStore(
    subscribeMinuteClock,
    getMinuteBucketSnapshot,
    getServerMinuteSnapshot
  );

  const nowInfo = useMemo(() => {
    if (!clockBucket) return null;
    const now = new Date();
    return {
      todayIso: formatLocalIsoDate(now),
      minutesNow: now.getHours() * 60 + now.getMinutes(),
      dateOptions: buildDateOptions(now),
    };
  }, [clockBucket]);

  const dateOptions = useMemo(() => nowInfo?.dateOptions ?? [], [nowInfo]);
  const todayIso = nowInfo?.todayIso ?? "";
  const minutesNow = nowInfo?.minutesNow ?? -1;

  const [selectedDateKey, setSelectedDateKey] = useState<string>("");
  const [customDate, setCustomDate] = useState<string>("");
  const [showCustomDate, setShowCustomDate] = useState(false);

  const [selectedTime, setSelectedTime] = useState<string>("");
  const [customTime, setCustomTime] = useState<string>("");
  const [showCustomTime, setShowCustomTime] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>("");
  const [customService, setCustomService] = useState("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState(""); // honeypot 1
  const [companyUrl, setCompanyUrl] = useState(""); // honeypot 2
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [cooldownSeconds, setCooldownSeconds] = useState(0);
  const spamShield = useSpamShield();

  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const id = window.setTimeout(() => {
      setCooldownSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(id);
  }, [cooldownSeconds]);

  const isTodaySelected = !showCustomDate && Boolean(todayIso) && selectedDateKey === todayIso;

  const activeDateLabel = useMemo(() => {
    if (showCustomDate && customDate) return formatIsoDateForDisplay(customDate);
    return dateOptions.find((d) => d.key === selectedDateKey)?.fullDate ?? "";
  }, [showCustomDate, customDate, dateOptions, selectedDateKey]);

  const activeTimeLabel = useMemo(() => {
    if (showCustomTime && customTime) return formatTime24To12(customTime);
    return selectedTime;
  }, [showCustomTime, customTime, selectedTime]);

  const isSlotPast = (hour24: number, minute: number) => {
    if (!isTodaySelected || minutesNow < 0) return false;
    return hour24 * 60 + minute <= minutesNow;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");

    if (fullName.trim().length < 2) {
      setStatus("error");
      setFeedback("Please enter your full name (min 2 characters).");
      return;
    }
    if (!isValidEmail(email)) {
      setStatus("error");
      setFeedback("Please enter a complete email address (e.g. name@gmail.com).");
      return;
    }
    if (!isValidPhoneNumber(phone)) {
      setStatus("error");
      setFeedback("Please enter a valid 10-digit phone number.");
      return;
    }
    if (!service) {
      setStatus("error");
      setFeedback("Please select a service.");
      return;
    }
    if (service === CUSTOM_SERVICE_OPTION && customService.trim().length < 2) {
      setStatus("error");
      setFeedback("Please specify the service you need.");
      return;
    }
    if (description.trim().length < 1) {
      setStatus("error");
      setFeedback("Please tell us briefly about your project.");
      return;
    }
    if (showCustomDate && customDate && todayIso && customDate < todayIso) {
      setStatus("error");
      setFeedback("Please choose today or a future date for your discovery call.");
      return;
    }
    if (cooldownSeconds > 0) {
      return;
    }

    const slotParts: string[] = [];
    if (activeDateLabel) slotParts.push(`Date: ${activeDateLabel}`);
    if (activeTimeLabel) slotParts.push(`Time: ${activeTimeLabel}`);
    const slotNote =
      slotParts.length > 0
        ? `\n\n[Preferred 15-Min Discovery Call — ${slotParts.join(", ")} (Zoom/Google Meet)]`
        : "";
    const composedDescription = `${description.trim()}${slotNote}`.slice(0, 3000);

    setStatus("submitting");
    try {
      const shield = await spamShield.getPayload();
      if (!shield.ready) {
        setStatus("error");
        setFeedback("Securing your request — please tap Send Message & Schedule again.");
        return;
      }
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          businessName: "",
          email: email.trim(),
          phone: phone.trim(),
          service,
          customService: customService.trim(),
          description: composedDescription,
          website,
          companyUrl,
          formToken: shield.formToken,
          formStartedAt: shield.formStartedAt,
          interactionCount: shield.interactionCount,
        }),
      });
      const data = (await res.json()) as {
        message?: string;
        error?: string;
        refreshToken?: boolean;
      };
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to send your message right now.");
        if (data.refreshToken || res.status >= 500) {
          void spamShield.loadToken();
        }
        return;
      }

      setStatus("success");
      setFeedback(
        slotParts.length > 0
          ? `Sent to aamakyatechnologies@gmail.com with your preferred slot (${slotParts.join(", ")}). We'll confirm shortly!`
          : data.message ||
              "Enquiry sent to aamakyatechnologies@gmail.com. Our team will get back to you shortly."
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setService("");
      setCustomService("");
      setDescription("");
      setWebsite("");
      setCompanyUrl("");
      setSelectedDateKey("");
      setCustomDate("");
      setShowCustomDate(false);
      setSelectedTime("");
      setCustomTime("");
      setShowCustomTime(false);
      spamShield.resetShield();
      setCooldownSeconds(15);
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try WhatsApp or call us directly.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-[#ECF5EF] dark:bg-[#163427] border border-[#BDD8C5] dark:border-[#2C5A48] p-5 text-center space-y-2.5">
        <CheckCircle2 className="w-8 h-8 text-[#2D6A4F] dark:text-[#E2BD70] mx-auto" />
        <p className="font-heading text-base font-bold text-[#142219] dark:text-[#F4F2EA]">
          Message Sent &amp; Scheduled!
        </p>
        <p className="text-xs text-[#455A4B] dark:text-[#B3C8BF] leading-relaxed">
          {feedback}
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setFeedback("");
          }}
          className="mt-1 inline-flex items-center px-4 py-2 rounded-xl bg-[#1F3A26] dark:bg-[#E2BD70] text-[#F4F2EA] dark:text-[#0A1A14] text-xs font-semibold cursor-pointer"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onPointerDownCapture={spamShield.registerInteraction}
      onKeyDownCapture={spamShield.registerInteraction}
      className="relative space-y-4"
      noValidate
    >
      {/* Double off-screen honeypot fields for invisible spam protection */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden opacity-0 pointer-events-none"
      >
        <label htmlFor="card-website">Leave this field blank</label>
        <input
          id="card-website"
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
        <label htmlFor="card-company-url">Company URL</label>
        <input
          id="card-company-url"
          type="text"
          name="companyUrl"
          value={companyUrl}
          onChange={(e) => setCompanyUrl(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Book a Quick Call */}
      <div className="space-y-2">
        <p className="font-heading text-[13px] font-bold text-[#142219] dark:text-[#F4F2EA]">
          Book a Quick Call
        </p>
        <div className="rounded-2xl bg-[#FCFBF7] dark:bg-[#152E24] border border-[#E2DBD0] dark:border-[#264D3E] p-3.5 space-y-2.5 shadow-[0_4px_14px_rgba(36,61,39,0.04)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#142219] dark:text-[#F4F2EA]">
              <Calendar className="w-3.5 h-3.5 text-[#1F3A26] dark:text-[#E2BD70]" aria-hidden="true" />
              <span>Book a 15-Min Discovery Call</span>
            </div>
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#2D6A4F] dark:text-[#E2BD70]">
              Live Dates
            </span>
          </div>

          {/* Daily Auto-Updating Date Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {dateOptions.map((opt) => {
              const active = !showCustomDate && selectedDateKey === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => {
                    setShowCustomDate(false);
                    const nextKey = active ? "" : opt.key;
                    setSelectedDateKey(nextKey);
                    // Clear selected preset time if it's already in the past for Today
                    if (nextKey === todayIso && selectedTime) {
                      const match = TIME_SLOTS.find((s) => s.label === selectedTime);
                      if (match && match.hour24 * 60 + match.minute <= minutesNow) {
                        setSelectedTime("");
                      }
                    }
                  }}
                  className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1F3A26] text-[#F4F2EA] border-[#1F3A26] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:border-[#E2BD70]"
                      : "bg-[#F3EFE6] text-[#283B2E] border-[#E0D9CA] hover:border-[#243D27]/40 dark:bg-[#10261D] dark:text-[#DCEAE4] dark:border-[#2C5A48]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setShowCustomDate((prev) => !prev);
                setSelectedDateKey("");
              }}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                showCustomDate
                  ? "bg-[#1F3A26] text-[#F4F2EA] border-[#1F3A26] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:border-[#E2BD70]"
                  : "bg-[#EDE8DC] text-[#1F3A26] border-[#D8D0C0] hover:bg-[#E2DDD1] dark:bg-[#193A2C] dark:text-[#E2BD70] dark:border-[#2C5A48]"
              }`}
            >
              {showCustomDate ? "Hide Date" : "Pick Date →"}
            </button>
          </div>

          {showCustomDate && (
            <div className="flex items-center gap-2">
              <input
                type="date"
                min={todayIso || undefined}
                value={customDate}
                onChange={(e) => setCustomDate(e.target.value)}
                aria-label="Choose a preferred consultation date"
                className="w-full sm:w-auto px-3 py-1.5 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-xs text-[#142219] dark:text-[#F4F2EA] focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45"
              />
            </div>
          )}

          {/* Time Pills + Custom Time Picker */}
          <div className="flex flex-wrap items-center gap-1.5">
            {TIME_SLOTS.map((slot) => {
              const past = isSlotPast(slot.hour24, slot.minute);
              const active = !showCustomTime && selectedTime === slot.label;
              return (
                <button
                  key={slot.label}
                  type="button"
                  disabled={past}
                  onClick={() => {
                    setShowCustomTime(false);
                    setSelectedTime(active ? "" : slot.label);
                  }}
                  title={past ? "This time slot has passed today" : slot.label}
                  className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                    past
                      ? "bg-[#EFEBE2]/60 text-[#97A299] border-[#E4DDD0] line-through cursor-not-allowed dark:bg-[#0F231B]/60 dark:text-[#5B7468] dark:border-[#203E32]"
                      : active
                      ? "bg-[#1F3A26] text-[#F4F2EA] border-[#1F3A26] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:border-[#E2BD70] cursor-pointer"
                      : "bg-[#F3EFE6] text-[#283B2E] border-[#E0D9CA] hover:border-[#243D27]/40 dark:bg-[#10261D] dark:text-[#DCEAE4] dark:border-[#2C5A48] cursor-pointer"
                  }`}
                >
                  {slot.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setShowCustomTime((prev) => !prev);
                setSelectedTime("");
              }}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                showCustomTime
                  ? "bg-[#1F3A26] text-[#F4F2EA] border-[#1F3A26] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:border-[#E2BD70]"
                  : "bg-[#EDE8DC] text-[#1F3A26] border-[#D8D0C0] hover:bg-[#E2DDD1] dark:bg-[#193A2C] dark:text-[#E2BD70] dark:border-[#2C5A48]"
              }`}
            >
              <Clock className="w-3 h-3" aria-hidden="true" />
              <span>{showCustomTime ? "Hide Time" : "Custom Time"}</span>
            </button>
          </div>

          {showCustomTime && (
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="time"
                value={customTime}
                onChange={(e) => setCustomTime(e.target.value)}
                aria-label="Choose a custom consultation time"
                className="px-3 py-1.5 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-xs text-[#142219] dark:text-[#F4F2EA] focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45"
              />
              {customTime && (
                <span className="text-[11px] font-medium text-[#2D6A4F] dark:text-[#E2BD70]">
                  {formatTime24To12(customTime)} (your local time)
                </span>
              )}
            </div>
          )}

          {(activeDateLabel || activeTimeLabel) && (
            <div className="inline-flex flex-wrap items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EAF3ED] dark:bg-[#173328] border border-[#C6DEC9] dark:border-[#2C5A48] text-[10.5px] font-semibold text-[#1B4332] dark:text-[#E2BD70]">
              <span>Selected:</span>
              <span>
                {[activeDateLabel, activeTimeLabel].filter(Boolean).join(" • ")}
              </span>
            </div>
          )}

          <p className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#3F5947] dark:text-[#9AB2A7]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#E2BD70] shrink-0" aria-hidden="true" />
            <span>Free 15-Min Consultation &middot; via Zoom / Google Meet</span>
          </p>
        </div>
      </div>

      {/* Or Send a Message */}
      <div className="space-y-2">
        <p className="font-heading text-[13px] font-bold text-[#142219] dark:text-[#F4F2EA]">
          Or Send a Message
        </p>
        <div className="rounded-2xl bg-[#FCFBF7] dark:bg-[#152E24] border border-[#E2DBD0] dark:border-[#264D3E] p-3.5 space-y-2.5 shadow-[0_4px_14px_rgba(36,61,39,0.04)]">
          {/* 3-Column Row: Name | Email | Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div className="relative">
              <User className="w-3.5 h-3.5 text-[#738277] dark:text-[#7BA895] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                maxLength={100}
                className="w-full pl-7 pr-2.5 py-2 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-[11.5px] text-[#142219] dark:text-[#F4F2EA] placeholder:text-[#738277] dark:placeholder:text-[#7BA895]/80 focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45"
              />
            </div>

            <div className="relative">
              <Mail className="w-3.5 h-3.5 text-[#738277] dark:text-[#7BA895] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                maxLength={254}
                className="w-full pl-7 pr-2.5 py-2 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-[11.5px] text-[#142219] dark:text-[#F4F2EA] placeholder:text-[#738277] dark:placeholder:text-[#7BA895]/80 focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45"
              />
            </div>

            <div className="relative">
              <Phone className="w-3.5 h-3.5 text-[#738277] dark:text-[#7BA895] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                maxLength={25}
                className="w-full pl-7 pr-2.5 py-2 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-[11.5px] text-[#142219] dark:text-[#F4F2EA] placeholder:text-[#738277] dark:placeholder:text-[#7BA895]/80 focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45"
              />
            </div>
          </div>

          {/* Service Select */}
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            aria-label="Select Service"
            className={`w-full px-3 py-2 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-[11.5px] focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45 ${
              service
                ? "text-[#142219] dark:text-[#F4F2EA]"
                : "text-[#738277] dark:text-[#7BA895]/80"
            }`}
          >
            <option value="">Select Service (Web, App, ERP, UI/UX...)</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="text-[#142219]">
                {opt}
              </option>
            ))}
          </select>

          {service === CUSTOM_SERVICE_OPTION && (
            <input
              type="text"
              value={customService}
              onChange={(e) => setCustomService(e.target.value)}
              placeholder="Specify the service you need"
              maxLength={120}
              className="w-full px-3 py-2 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-[11.5px] text-[#142219] dark:text-[#F4F2EA] placeholder:text-[#738277] dark:placeholder:text-[#7BA895]/80 focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45"
            />
          )}

          {/* Description */}
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Tell us briefly about your project..."
            maxLength={3000}
            className="w-full px-3 py-2 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-[11.5px] text-[#142219] dark:text-[#F4F2EA] placeholder:text-[#738277] dark:placeholder:text-[#7BA895]/80 focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45 resize-none"
          />

          {status === "error" && feedback && (
            <p className="text-[11px] font-medium text-[#A33128] dark:text-[#F8A59E]">
              {feedback}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "submitting" || cooldownSeconds > 0}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1F3A26] hover:bg-[#2C4E35] disabled:opacity-70 disabled:cursor-not-allowed text-[#F4F2EA] dark:bg-[#E2BD70] dark:hover:bg-[#ECCD89] dark:text-[#0A1A14] text-xs sm:text-[13px] font-semibold shadow-sm transition-colors cursor-pointer"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Sending to Gmail...
              </>
            ) : cooldownSeconds > 0 ? (
              <>Sent! Please wait {cooldownSeconds}s</>
            ) : (
              <>
                <span>Send Message &amp; Schedule</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
