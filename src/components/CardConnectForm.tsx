"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import {
  CUSTOM_SERVICE_OPTION,
  SERVICE_OPTIONS,
  isValidEmail,
  isValidPhoneNumber,
} from "@/lib/enquiry";

export default function CardConnectForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(SERVICE_OPTIONS[13]); // Website Design & Development
  const [customService, setCustomService] = useState("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");

    if (fullName.trim().length < 2) {
      setStatus("error");
      setFeedback("Please enter your full name.");
      return;
    }
    if (!isValidEmail(email)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }
    if (!isValidPhoneNumber(phone)) {
      setStatus("error");
      setFeedback("Please enter a valid 10-digit phone number.");
      return;
    }
    if (service === CUSTOM_SERVICE_OPTION && customService.trim().length < 2) {
      setStatus("error");
      setFeedback("Please specify the service you need.");
      return;
    }
    if (description.trim().length < 1) {
      setStatus("error");
      setFeedback("Please share a short message about your project.");
      return;
    }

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
          description: description.trim(),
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
      setFeedback(data.message || "Enquiry sent! We'll get back to you shortly.");
      setFullName("");
      setEmail("");
      setPhone("");
      setCustomService("");
      setDescription("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try WhatsApp or call us directly.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-[#ECF5EF] dark:bg-[#163427] border border-[#BDD8C5] dark:border-[#2C5A48] p-4 text-center space-y-2">
        <CheckCircle2 className="w-7 h-7 text-[#2D6A4F] dark:text-[#E2BD70] mx-auto" />
        <p className="font-heading text-sm font-bold text-[#142219] dark:text-[#F4F2EA]">
          Message Sent!
        </p>
        <p className="text-[11px] text-[#455A4B] dark:text-[#B3C8BF] leading-relaxed">
          {feedback}
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setFeedback("");
          }}
          className="mt-1 inline-flex items-center px-3 py-1.5 rounded-lg bg-[#1F3A26] dark:bg-[#E2BD70] text-[#F4F2EA] dark:text-[#0A1A14] text-[11px] font-semibold cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-[#FCFBF7] dark:bg-[#152E24] border border-[#E2DBD0] dark:border-[#264D3E] p-3.5 space-y-2.5 shadow-[0_4px_14px_rgba(36,61,39,0.04)]"
      noValidate
    >
      <p className="font-heading text-xs font-bold text-[#142219] dark:text-[#F4F2EA]">
        Quick Contact Form
      </p>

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

      <input
        type="text"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        placeholder="Your Name"
        maxLength={100}
        className="w-full px-3 py-2 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-xs text-[#142219] dark:text-[#F4F2EA] placeholder:text-[#738277] dark:placeholder:text-[#7BA895]/80 focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address"
          maxLength={254}
          className="w-full px-3 py-2 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-xs text-[#142219] dark:text-[#F4F2EA] placeholder:text-[#738277] dark:placeholder:text-[#7BA895]/80 focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45"
        />
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone (10 digits)"
          maxLength={25}
          className="w-full px-3 py-2 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-xs text-[#142219] dark:text-[#F4F2EA] placeholder:text-[#738277] dark:placeholder:text-[#7BA895]/80 focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45"
        />
      </div>

      <select
        value={service}
        onChange={(e) => setService(e.target.value)}
        aria-label="Project Type"
        className="w-full px-3 py-2 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-xs text-[#142219] dark:text-[#F4F2EA] focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45"
      >
        {SERVICE_OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>

      {service === CUSTOM_SERVICE_OPTION && (
        <input
          type="text"
          value={customService}
          onChange={(e) => setCustomService(e.target.value)}
          placeholder="Specify your service"
          maxLength={120}
          className="w-full px-3 py-2 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-xs text-[#142219] dark:text-[#F4F2EA] placeholder:text-[#738277] dark:placeholder:text-[#7BA895]/80 focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45"
        />
      )}

      <textarea
        rows={2}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Brief project note..."
        maxLength={3000}
        className="w-full px-3 py-2 rounded-lg bg-[#F5F1E8] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] text-xs text-[#142219] dark:text-[#F4F2EA] placeholder:text-[#738277] dark:placeholder:text-[#7BA895]/80 focus:outline-none focus:ring-2 focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45 resize-none"
      />

      {status === "error" && feedback && (
        <p className="text-[11px] font-medium text-[#A33128] dark:text-[#F8A59E]">
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1F3A26] hover:bg-[#2C4E35] disabled:opacity-70 text-[#F4F2EA] dark:bg-[#E2BD70] dark:hover:bg-[#ECCD89] dark:text-[#0A1A14] text-xs font-semibold transition-colors cursor-pointer"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-3.5 h-3.5" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
