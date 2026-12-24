"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/enquiry";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import InstagramIcon from "@/components/InstagramIcon";
import GmailIcon from "@/components/GmailIcon";

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  requestQuote: boolean;
  description: string;
  website: string; // honeypot
}

const initialForm: FormState = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  service: "",
  requestQuote: false,
  description: "",
  website: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [copiedKey, setCopiedKey] = useState<"email" | "phone" | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (
    e: React.MouseEvent<HTMLButtonElement>,
    key: "email" | "phone",
    value: string
  ) => {
    e.preventDefault();
    e.stopPropagation();

    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.left = "-9999px";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        copied = document.execCommand("copy");
        document.body.removeChild(temp);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedKey(key);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopiedKey(null);
      }, 1800);
    }
  };

  const clearError = () => {
    if (status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    clearError();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15_000);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        signal: controller.signal,
      });

      const contentType = res.headers.get("content-type") || "";
      const data: { error?: string; message?: string } = contentType.includes(
        "application/json"
      )
        ? await res.json().catch(() => ({}))
        : {};

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you! Your enquiry has been received. Our team will get back to you shortly."
      );
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      if (error instanceof DOMException && error.name === "AbortError") {
        setFeedback("Request timed out. Please try again.");
      } else {
        setFeedback("Network error. Please check your connection and try again.");
      }
    } finally {
      clearTimeout(timeoutId);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 relative py-8 lg:py-10 bg-beige/55 border-t border-forest/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Info Column */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-8 h-[2px] bg-[#D9AD45]" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-forest">
                  Contact / Let&apos;s Talk
                </span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-forest leading-[1.12]">
                Have an Idea? Let&apos;s Build Something Great.
              </h2>
              <p className="mt-4 text-base text-forest/80 leading-relaxed">
                Share your project requirements with us. Whether you need a new
                website, custom software, or strategic IT consulting, we&apos;re
                ready to help.
              </p>
            </div>

            <div className="contact-list mt-2">
              <div className="contact-card">
                <div className="contact-card-icon contact-card-icon--gmail">
                  <Mail
                    className="w-[18px] h-[18px] contact-icon-mono"
                    aria-hidden="true"
                  />
                  <GmailIcon className="w-[19px] h-[19px] contact-icon-brand" />
                </div>
                <a
                  href="mailto:aamakyatechnologies@gmail.com"
                  className="contact-card-link"
                >
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-forest/60">
                    Official Email
                  </p>
                  <p className="text-[15px] font-semibold text-forest break-all mt-0.5">
                    aamakyatechnologies@gmail.com
                  </p>
                </a>
                <div className="contact-card-actions">
                  <button
                    type="button"
                    onClick={(e) =>
                      handleCopy(e, "email", "aamakyatechnologies@gmail.com")
                    }
                    className="contact-copy-btn"
                    data-copied={copiedKey === "email"}
                    aria-label="Copy email address"
                    title="Copy email address"
                  >
                    {copiedKey === "email" ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span
                      role="status"
                      aria-live="polite"
                      data-visible={copiedKey === "email"}
                      className="contact-copy-tooltip"
                    >
                      {copiedKey === "email" ? "Copied!" : ""}
                    </span>
                  </button>
                  <ArrowUpRight
                    className="w-4 h-4 contact-card-arrow"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon contact-card-icon--phone">
                  <Phone
                    className="w-[18px] h-[18px]"
                    fill="currentColor"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                </div>
                <a href="tel:+919920894980" className="contact-card-link">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-forest/60">
                    Phone Number
                  </p>
                  <p className="text-[15px] font-semibold text-forest mt-0.5">
                    +91 99208 94980
                  </p>
                </a>
                <div className="contact-card-actions">
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, "phone", "+91 99208 94980")}
                    className="contact-copy-btn"
                    data-copied={copiedKey === "phone"}
                    aria-label="Copy phone number"
                    title="Copy phone number"
                  >
                    {copiedKey === "phone" ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span
                      role="status"
                      aria-live="polite"
                      data-visible={copiedKey === "phone"}
                      className="contact-copy-tooltip"
                    >
                      {copiedKey === "phone" ? "Copied!" : ""}
                    </span>
                  </button>
                  <ArrowUpRight
                    className="w-4 h-4 contact-card-arrow"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon contact-card-icon--whatsapp">
                  <WhatsAppIcon className="w-[18px] h-[18px]" />
                </div>
                <a
                  href="https://wa.me/919321144967"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card-link"
                >
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-forest/60">
                    WhatsApp
                  </p>
                  <p className="text-[15px] font-semibold text-forest mt-0.5">
                    +91 93211 44967
                  </p>
                </a>
                <ArrowUpRight
                  className="w-4 h-4 contact-card-arrow"
                  aria-hidden="true"
                />
              </div>

              <div className="contact-card">
                <div className="contact-card-icon contact-card-icon--instagram">
                  <InstagramIcon className="w-[18px] h-[18px]" />
                </div>
                <a
                  href="https://www.instagram.com/aamakya/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card-link"
                >
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-forest/60">
                    Instagram
                  </p>
                  <p className="text-[15px] font-semibold text-forest mt-0.5">
                    @aamakya
                  </p>
                </a>
                <ArrowUpRight
                  className="w-4 h-4 contact-card-arrow"
                  aria-hidden="true"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-[32px_64px_32px_64px] bg-[#FAF7F0] border border-[#9BA889]/45 shadow-[0_24px_54px_rgba(36,61,39,0.14)] overflow-hidden"
            >
              {/* Form Header Strip */}
              <div className="bg-[#243D27] px-8 py-5 flex items-center justify-between border-b border-[#536747]/40">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D9AD45]" />
                  <span className="font-heading text-lg font-bold text-[#F3EBDD]">
                    Project Enquiry Brief
                  </span>
                </div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#9BA889]">
                  Response &lt; 24h
                </span>
              </div>

              <div className="p-6 sm:p-7 space-y-4">
                {/* Honeypot field for spam protection */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-bold uppercase tracking-wider text-forest/80 mb-2"
                    >
                      Full Name <span className="text-[#D9AD45]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-white/80 border border-forest/15 text-forest placeholder:text-forest/40 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/15 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-xs font-bold uppercase tracking-wider text-forest/80 mb-2"
                    >
                      Business Name
                    </label>
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      maxLength={120}
                      autoComplete="organization"
                      value={form.businessName}
                      onChange={handleChange}
                      placeholder="Your Company"
                      className="w-full px-4 py-3 rounded-xl bg-white/80 border border-forest/15 text-forest placeholder:text-forest/40 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/15 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-wider text-forest/80 mb-2"
                    >
                      Email Address <span className="text-[#D9AD45]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/80 border border-forest/15 text-forest placeholder:text-forest/40 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/15 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-wider text-forest/80 mb-2"
                    >
                      Phone Number <span className="text-[#D9AD45]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      minLength={7}
                      maxLength={25}
                      autoComplete="tel"
                      pattern="^\+?[0-9\s\-().]+$"
                      title="Enter a valid phone number (7–15 digits)"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-white/80 border border-forest/15 text-forest placeholder:text-forest/40 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/15 transition-all"
                    />
                  </div>
                </div>

                {/* Interactive Service Pill Selector */}
                <div>
                  <span
                    id="service-label"
                    className="block text-xs font-bold uppercase tracking-wider text-forest/80 mb-2.5"
                  >
                    Service Required <span className="text-[#D9AD45]">*</span>
                  </span>
                  <div
                    role="group"
                    aria-labelledby="service-label"
                    className="flex flex-wrap gap-2"
                  >
                    {SERVICE_OPTIONS.map((opt) => {
                      const selected = form.service === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setForm((prev) => ({ ...prev, service: opt }));
                            clearError();
                          }}
                          className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer border focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40 ${
                            selected
                              ? "bg-[#243D27] text-[#F3EBDD] border-[#243D27] shadow-sm"
                              : "bg-beige/40 text-forest border-forest/15 hover:border-forest/40 hover:bg-beige/70"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Free Quote Request Button */}
                <div>
                  <button
                    type="button"
                    aria-pressed={form.requestQuote}
                    onClick={() => {
                      setForm((prev) => ({
                        ...prev,
                        requestQuote: !prev.requestQuote,
                      }));
                      clearError();
                    }}
                    className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 ${
                      form.requestQuote
                        ? "bg-[#243D27] text-[#F3EBDD] border-[#243D27] shadow-[0_2px_0_#1A2B1C]"
                        : "bg-offwhite text-forest border-forest/35 shadow-[0_2px_0_rgba(59,73,41,0.2)] hover:bg-beige hover:border-forest/50 active:translate-y-[1px] active:shadow-[0_1px_0_rgba(59,73,41,0.2)]"
                    }`}
                  >
                    {form.requestQuote && (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    )}
                    Get a Free Quote
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="block text-xs font-bold uppercase tracking-wider text-forest/80 mb-2"
                  >
                    Project Description <span className="text-[#D9AD45]">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={2}
                    required
                    minLength={10}
                    maxLength={3000}
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Tell us about your project goals, timeline, and key requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-white/80 border border-forest/15 text-forest placeholder:text-forest/40 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/15 transition-all resize-y"
                  />
                </div>

                {status === "success" && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 p-4 rounded-xl bg-forest text-beige text-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-sage shrink-0 mt-0.5" />
                    <p>{feedback}</p>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="flex items-start gap-3 p-4 rounded-xl bg-red-900/10 border border-red-800/30 text-red-900 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <p>{feedback}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#243D27] text-[#F3EBDD] font-semibold text-base hover:bg-[#536747] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 shadow-md hover:shadow-xl cursor-pointer"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Submitting Enquiry...
                    </>
                  ) : (
                    <>
                      Submit Enquiry
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
