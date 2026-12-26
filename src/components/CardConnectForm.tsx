"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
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

const TIME_SLOTS = ["11:00 AM", "2:30 PM", "4:00 PM"] as const;

interface DateOption {
  key: string;
  label: string;
  fullDate: string;
}

function buildDateOptions(): DateOption[] {
  const now = new Date();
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
    const d = new Date(now);
    d.setDate(now.getDate() + offset);
    const short = fmtShort.format(d);
    const weekday = new Intl.DateTimeFormat("en-IN", { weekday: "short" }).format(d);
    const label =
      offset === 0
        ? `Today (${weekday})`
        : offset === 1
        ? `Tomorrow (${weekday})`
        : short;
    return {
      key: d.toISOString().slice(0, 10),
      label,
      fullDate: fmtFull.format(d),
    };
  });
}

export default function CardConnectForm() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const dateOptions = useMemo(
    () => (isClient ? buildDateOptions() : []),
    [isClient]
  );
  const [selectedDateKey, setSelectedDateKey] = useState<string>("");
  const [customDate, setCustomDate] = useState<string>("");
  const [showCustomDate, setShowCustomDate] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string>("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>("");
  const [customService, setCustomService] = useState("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const activeDateLabel = useMemo(() => {
    if (showCustomDate && customDate) return customDate;
    return dateOptions.find((d) => d.key === selectedDateKey)?.fullDate ?? "";
  }, [showCustomDate, customDate, dateOptions, selectedDateKey]);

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

    const slotParts: string[] = [];
    if (activeDateLabel) slotParts.push(`Date: ${activeDateLabel}`);
    if (selectedTime) slotParts.push(`Time: ${selectedTime}`);
    const slotNote =
      slotParts.length > 0
        ? `\n\n[Preferred 15-Min Discovery Call — ${slotParts.join(", ")} (Zoom/Google Meet)]`
        : "";
    const composedDescription = `${description.trim()}${slotNote}`.slice(0, 3000);

    setStatus("submitting");
    try {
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
        }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to send your message right now.");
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
      setSelectedDateKey("");
      setCustomDate("");
      setShowCustomDate(false);
      setSelectedTime("");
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
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Honeypot field */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {/* Book a Quick Call */}
      <div className="space-y-2">
        <p className="font-heading text-[13px] font-bold text-[#142219] dark:text-[#F4F2EA]">
          Book a Quick Call
        </p>
        <div className="rounded-2xl bg-[#FCFBF7] dark:bg-[#152E24] border border-[#E2DBD0] dark:border-[#264D3E] p-3.5 space-y-2.5 shadow-[0_4px_14px_rgba(36,61,39,0.04)]">
          <div className="flex items-center gap-2 text-xs font-bold text-[#142219] dark:text-[#F4F2EA]">
            <Calendar className="w-3.5 h-3.5 text-[#1F3A26] dark:text-[#E2BD70]" aria-hidden="true" />
            <span>Book a 15-Min Discovery Call</span>
          </div>

          {/* Date Pills */}
          <div className="flex flex-wrap gap-1.5" suppressHydrationWarning>
            {dateOptions.map((opt) => {
              const active = !showCustomDate && selectedDateKey === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => {
                    setShowCustomDate(false);
                    setSelectedDateKey(active ? "" : opt.key);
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
          </div>

          {/* Time Pills + Custom Date Toggle */}
          <div className="flex flex-wrap items-center gap-1.5">
            {TIME_SLOTS.map((slot) => {
              const active = selectedTime === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedTime(active ? "" : slot)}
                  className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1F3A26] text-[#F4F2EA] border-[#1F3A26] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:border-[#E2BD70]"
                      : "bg-[#F3EFE6] text-[#283B2E] border-[#E0D9CA] hover:border-[#243D27]/40 dark:bg-[#10261D] dark:text-[#DCEAE4] dark:border-[#2C5A48]"
                  }`}
                >
                  {slot}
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
              {showCustomDate ? "Hide Date Picker" : "Pick Date →"}
            </button>
          </div>

          {showCustomDate && (
            <input
              type="date"
              value={customDate}
              onChange={(e) => setCustomDate(e.target.value)}
              aria-label="Choose a preferred consultation date"
              className="w-full sm:w-auto px-3 py-1.5 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-xs text-[#142219] dark:text-[#F4F2EA] focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45"
            />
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
            disabled={status === "submitting"}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1F3A26] hover:bg-[#2C4E35] disabled:opacity-70 text-[#F4F2EA] dark:bg-[#E2BD70] dark:hover:bg-[#ECCD89] dark:text-[#0A1A14] text-xs sm:text-[13px] font-semibold shadow-sm transition-colors cursor-pointer"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Sending to Gmail...
              </>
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
