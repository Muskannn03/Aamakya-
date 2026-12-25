"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Phone,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
  Copy,
  Check,
  Sparkles,
  Sparkle,
  Settings,
  TrendingUp,
  Wrench,
  Lightbulb,
} from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/enquiry";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import InstagramIcon from "@/components/InstagramIcon";
import GmailIcon from "@/components/GmailIcon";

type ServiceOption = (typeof SERVICE_OPTIONS)[number];

const SERVICE_ICONS: Record<
  ServiceOption,
  React.ComponentType<{ className?: string }>
> = {
  "Website Design & Development": Sparkles,
  "Software Development": Settings,
  "UI/UX Design": Sparkle,
  "SEO & Digital Optimization": TrendingUp,
  "Website Maintenance": Wrench,
  "IT Consulting & Solutions": Lightbulb,
};

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  description: string;
  website: string; // honeypot
}

const initialForm: FormState = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  service: "",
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
      className="scroll-mt-20 relative py-14 lg:py-20 bg-[#F4F2EA] dark:bg-[#0A1A14] border-t border-[#18382B]/10 dark:border-[#7BA895]/20 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Info Column */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
            className="lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2.5 mb-3.5">
                <span className="w-6 h-[1.5px] bg-[#2D6A4F] dark:bg-[#E2BD70]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1D3E31] dark:text-[#E2BD70]">
                  Contact / Let&apos;s Talk
                </span>
              </div>
              <h2 className="font-heading text-4xl sm:text-[2.75rem] lg:text-[3.1rem] font-bold tracking-[-0.025em] text-[#132E24] dark:text-[#F4F2EA] leading-[1.08]">
                Have an Idea? Let&apos;s Build Something Great.
              </h2>
              <p className="mt-4 text-[15px] text-[#3E5248] dark:text-[#9AB2A7] leading-relaxed max-w-md">
                Share your project requirements with us. Whether you need a new
                website, custom software, or strategic IT consulting, we&apos;re
                ready to help.
              </p>
            </div>

            <div className="contact-list mt-7">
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
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5C6F66] dark:text-[#7BA895]">
                    Official Email
                  </p>
                  <p className="text-[15px] font-semibold text-[#132E24] dark:text-[#F4F2EA] break-all mt-0.5">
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
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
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
                    className="w-[17px] h-[17px] contact-card-arrow"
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
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5C6F66] dark:text-[#7BA895]">
                    Phone Number
                  </p>
                  <p className="text-[15px] font-semibold text-[#132E24] dark:text-[#F4F2EA] mt-0.5">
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
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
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
                    className="w-[17px] h-[17px] contact-card-arrow"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon contact-card-icon--whatsapp">
                  <WhatsAppIcon className="w-[19px] h-[19px]" />
                </div>
                <a
                  href="https://wa.me/919321144967?text=Hi%20Aamakya%20Technologies%2C%20I%27m%20%5BYour%20Name%5D%20and%20I%27m%20interested%20in%20talking%20with%20you%20about%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card-link"
                >
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5C6F66] dark:text-[#7BA895]">
                    WhatsApp
                  </p>
                  <p className="text-[15px] font-semibold text-[#132E24] dark:text-[#F4F2EA] mt-0.5">
                    +91 93211 44967
                  </p>
                </a>
                <ArrowUpRight
                  className="w-[17px] h-[17px] contact-card-arrow"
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
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5C6F66] dark:text-[#7BA895]">
                    Instagram
                  </p>
                  <p className="text-[15px] font-semibold text-[#132E24] dark:text-[#F4F2EA] mt-0.5">
                    @aamakya
                  </p>
                </a>
                <ArrowUpRight
                  className="w-[17px] h-[17px] contact-card-arrow"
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
              className="relative rounded-[28px] bg-[radial-gradient(circle_at_top_left,_#265845_0%,_#1C4133_45%,_#143026_100%)] border border-[#5EA989]/25 shadow-[0_24px_60px_rgba(16,44,34,0.28),inset_0_1px_0_rgba(255,255,255,0.1)] p-6 sm:p-8 overflow-hidden"
            >
              {/* Form Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-white/[0.1]">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#38C988] shadow-[0_0_10px_rgba(56,201,136,0.8)]" />
                  <span className="font-heading text-lg sm:text-[1.2rem] font-semibold text-[#F4F7F5] tracking-[-0.01em]">
                    Project Enquiry Brief
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/[0.08] border border-white/[0.14] font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#D9E6DF]">
                  Response &lt; 24h
                </span>
              </div>

              <div className="space-y-5">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2"
                    >
                      Full Name <span className="text-[#E39C5C]">*</span>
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
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.085] border border-white/[0.17] text-sm text-[#F5F8F6] placeholder:text-[#9CB2A8] focus:outline-none focus:bg-white/[0.12] focus:border-[#49C58D]/75 focus:ring-2 focus:ring-[#38C988]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2"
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
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.085] border border-white/[0.17] text-sm text-[#F5F8F6] placeholder:text-[#9CB2A8] focus:outline-none focus:bg-white/[0.12] focus:border-[#49C58D]/75 focus:ring-2 focus:ring-[#38C988]/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2"
                    >
                      Email Address <span className="text-[#E39C5C]">*</span>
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
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.085] border border-white/[0.17] text-sm text-[#F5F8F6] placeholder:text-[#9CB2A8] focus:outline-none focus:bg-white/[0.12] focus:border-[#49C58D]/75 focus:ring-2 focus:ring-[#38C988]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2"
                    >
                      Phone Number <span className="text-[#E39C5C]">*</span>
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
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.085] border border-white/[0.17] text-sm text-[#F5F8F6] placeholder:text-[#9CB2A8] focus:outline-none focus:bg-white/[0.12] focus:border-[#49C58D]/75 focus:ring-2 focus:ring-[#38C988]/20 transition-all"
                    />
                  </div>
                </div>

                {/* Interactive Service Pill Selector */}
                <div>
                  <span
                    id="service-label"
                    className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2.5"
                  >
                    Service Required <span className="text-[#E39C5C]">*</span>
                  </span>
                  <div
                    role="group"
                    aria-labelledby="service-label"
                    className="flex flex-wrap gap-2"
                  >
                    {SERVICE_OPTIONS.map((opt) => {
                      const selected = form.service === opt;
                      const Icon = SERVICE_ICONS[opt];
                      return (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setForm((prev) => ({ ...prev, service: opt }));
                            clearError();
                          }}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-medium transition-all duration-200 cursor-pointer border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#49C58D]/60 ${
                            selected
                              ? "bg-[#24A472]/30 text-white border-[#4AD298] shadow-[0_0_0_1px_rgba(74,210,152,0.22),0_4px_12px_rgba(20,160,104,0.24)]"
                              : "bg-white/[0.06] text-[#E2ECE7] border-white/[0.16] hover:bg-white/[0.12] hover:border-white/[0.28]"
                          }`}
                        >
                          <Icon
                            className={`w-3.5 h-3.5 shrink-0 ${
                              selected ? "text-[#7CE8B9]" : "text-[#6DD4A3]"
                            }`}
                            aria-hidden="true"
                          />
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2"
                  >
                    Project Description <span className="text-[#E39C5C]">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={3}
                    required
                    minLength={10}
                    maxLength={3000}
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Tell us about your project goals, timeline, and key requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.085] border border-white/[0.17] text-sm text-[#F5F8F6] placeholder:text-[#9CB2A8] focus:outline-none focus:bg-white/[0.12] focus:border-[#49C58D]/75 focus:ring-2 focus:ring-[#38C988]/20 transition-all resize-y"
                  />
                </div>

                {status === "success" && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 p-4 rounded-xl bg-[#24A472]/20 border border-[#4AD298]/40 text-[#E6FBF2] text-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#6BE2B0] shrink-0 mt-0.5" />
                    <p>{feedback}</p>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="flex items-start gap-3 p-4 rounded-xl bg-red-500/15 border border-red-400/35 text-red-100 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 text-red-300 shrink-0 mt-0.5" />
                    <p>{feedback}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#239B6D] via-[#2CB981] to-[#239B6D] hover:from-[#27AA77] hover:via-[#32C68B] hover:to-[#27AA77] text-white font-semibold text-[15px] border border-[#6BE2B0]/40 shadow-[0_10px_28px_rgba(32,168,112,0.32),inset_0_1px_0_rgba(255,255,255,0.22)] hover:shadow-[0_14px_34px_rgba(32,168,112,0.42)] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Submitting Enquiry...
                    </>
                  ) : (
                    <>
                      Submit Enquiry
                      <ArrowUpRight className="w-[18px] h-[18px]" />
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
