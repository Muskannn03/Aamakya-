"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
  ChevronDown,
  X,
} from "lucide-react";
import { CUSTOM_SERVICE_OPTION, SERVICE_OPTIONS } from "@/lib/enquiry";

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  customService: string;
  description: string;
  website: string; // honeypot
}

const initialForm: FormState = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  service: "",
  customService: "",
  description: "",
  website: "",
};

interface ProjectEnquiryFormProps {
  idPrefix?: string;
  titleId?: string;
  onClose?: () => void;
  autoFocusFirst?: boolean;
  className?: string;
}

export default function ProjectEnquiryForm({
  idPrefix = "contact",
  titleId,
  onClose,
  autoFocusFirst = false,
  className = "",
}: ProjectEnquiryFormProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [serviceOpen, setServiceOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const listboxRef = useRef<HTMLUListElement | null>(null);
  const serviceButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!autoFocusFirst) return;
    const id = window.setTimeout(() => {
      firstInputRef.current?.focus({ preventScroll: true });
    }, 60);
    return () => window.clearTimeout(id);
  }, [autoFocusFirst]);

  useEffect(() => {
    if (!serviceOpen) return;

    const selectedIdx = SERVICE_OPTIONS.findIndex((o) => o === form.service);
    const frameId = window.requestAnimationFrame(() => {
      if (selectedIdx >= 0) {
        const optionEl = listboxRef.current?.children[selectedIdx] as
          | HTMLElement
          | undefined;
        optionEl?.scrollIntoView({ block: "nearest" });
      } else if (listboxRef.current) {
        listboxRef.current.scrollTop = 0;
      }
    });

    const handleOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServiceOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setServiceOpen(false);
        serviceButtonRef.current?.focus({ preventScroll: true });
      }
    };

    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEscape, true);
    return () => {
      window.cancelAnimationFrame(frameId);
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEscape, true);
    };
  }, [serviceOpen, form.service]);

  const openServiceDropdown = (initialIndex?: number) => {
    const selectedIdx = SERVICE_OPTIONS.findIndex((o) => o === form.service);
    setHighlightedIndex(
      initialIndex !== undefined
        ? initialIndex
        : selectedIdx >= 0
          ? selectedIdx
          : 0
    );
    setServiceOpen(true);
  };

  const fieldId = (name: string) => `${idPrefix}-${name}`;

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
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "service" && value !== CUSTOM_SERVICE_OPTION
        ? { customService: "" }
        : {}),
    }));
    clearError();
  };

  const handleSelectService = (value: string) => {
    setForm((prev) => ({
      ...prev,
      service: value,
      ...(value !== CUSTOM_SERVICE_OPTION ? { customService: "" } : {}),
    }));
    setServiceOpen(false);
    setHighlightedIndex(-1);
    clearError();
    if (value !== CUSTOM_SERVICE_OPTION) {
      serviceButtonRef.current?.focus({ preventScroll: true });
    }
  };

  const handleServiceKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!serviceOpen) {
        openServiceDropdown();
        return;
      }
      setHighlightedIndex((prev) => {
        const next = Math.min(SERVICE_OPTIONS.length - 1, prev + 1);
        const el = listboxRef.current?.children[next] as HTMLElement | undefined;
        el?.scrollIntoView({ block: "nearest" });
        return next;
      });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!serviceOpen) {
        openServiceDropdown(SERVICE_OPTIONS.length - 1);
        return;
      }
      setHighlightedIndex((prev) => {
        const next = Math.max(0, prev - 1);
        const el = listboxRef.current?.children[next] as HTMLElement | undefined;
        el?.scrollIntoView({ block: "nearest" });
        return next;
      });
    } else if (e.key === "Home" && serviceOpen) {
      e.preventDefault();
      setHighlightedIndex(0);
      (listboxRef.current?.children[0] as HTMLElement | undefined)?.scrollIntoView({
        block: "nearest",
      });
    } else if (e.key === "End" && serviceOpen) {
      e.preventDefault();
      const last = SERVICE_OPTIONS.length - 1;
      setHighlightedIndex(last);
      (listboxRef.current?.children[last] as HTMLElement | undefined)?.scrollIntoView({
        block: "nearest",
      });
    } else if (e.key === "Enter" && serviceOpen && highlightedIndex >= 0) {
      e.preventDefault();
      handleSelectService(SERVICE_OPTIONS[highlightedIndex]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.service) {
      setStatus("error");
      setFeedback("Please select a service.");
      setServiceOpen(true);
      serviceButtonRef.current?.focus();
      return;
    }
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
    <form
      onSubmit={handleSubmit}
      className={`relative rounded-[28px] bg-[radial-gradient(circle_at_top_left,_#265845_0%,_#1C4133_45%,_#143026_100%)] border border-[#5EA989]/25 shadow-[0_24px_60px_rgba(16,44,34,0.28),inset_0_1px_0_rgba(255,255,255,0.1)] p-6 sm:p-8 overflow-visible ${className}`}
    >
      {/* Form Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-white/[0.1]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#38C988] shadow-[0_0_10px_rgba(56,201,136,0.8)] shrink-0" />
          <span
            id={titleId}
            className="font-heading text-lg sm:text-[1.2rem] font-semibold text-[#F4F7F5] tracking-[-0.01em]"
          >
            Project Enquiry Brief
          </span>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project enquiry form"
            className="w-8 h-8 rounded-full bg-white/[0.08] border border-white/[0.16] text-[#D9E6DF] hover:bg-white/[0.16] hover:text-white hover:border-[#6BE2B0]/50 inline-flex items-center justify-center transition-all cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#49C58D]/70"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="space-y-5">
        {/* Honeypot field for spam protection */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={fieldId("website")}>Website</label>
          <input
            id={fieldId("website")}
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
              htmlFor={fieldId("fullName")}
              className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2"
            >
              Full Name <span className="text-[#E39C5C]">*</span>
            </label>
            <input
              ref={firstInputRef}
              id={fieldId("fullName")}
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
              htmlFor={fieldId("businessName")}
              className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2"
            >
              Business Name
            </label>
            <input
              id={fieldId("businessName")}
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
              htmlFor={fieldId("email")}
              className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2"
            >
              Email Address <span className="text-[#E39C5C]">*</span>
            </label>
            <input
              id={fieldId("email")}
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
              htmlFor={fieldId("phone")}
              className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2"
            >
              Phone Number <span className="text-[#E39C5C]">*</span>
            </label>
            <input
              id={fieldId("phone")}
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

        {/* Custom Downward Service Dropdown */}
        <div>
          <span
            id={fieldId("service-label")}
            className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2"
          >
            Service Required <span className="text-[#E39C5C]">*</span>
          </span>
          <div ref={dropdownRef} className="relative select-none">
            <button
              ref={serviceButtonRef}
              id={fieldId("service")}
              type="button"
              role="combobox"
              aria-labelledby={fieldId("service-label")}
              aria-haspopup="listbox"
              aria-expanded={serviceOpen}
              aria-controls={fieldId("service-listbox")}
              onClick={() => {
                if (serviceOpen) {
                  setServiceOpen(false);
                } else {
                  openServiceDropdown();
                }
              }}
              onKeyDown={handleServiceKeyDown}
              className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white/[0.085] border text-sm text-left select-none transition-all cursor-pointer focus:outline-none focus:bg-white/[0.12] focus:border-[#49C58D]/75 focus:ring-2 focus:ring-[#38C988]/20 ${
                serviceOpen
                  ? "bg-white/[0.12] border-[#49C58D]/75 ring-2 ring-[#38C988]/20"
                  : "border-white/[0.17] hover:bg-white/[0.11]"
              } ${form.service ? "text-[#F5F8F6]" : "text-[#9CB2A8]"}`}
            >
              <span className="truncate select-none">
                {form.service || "Select a service..."}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#9CB2A8] shrink-0 transition-transform duration-200 ${
                  serviceOpen ? "rotate-180 text-[#6BE2B0]" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {serviceOpen && (
              <ul
                ref={listboxRef}
                id={fieldId("service-listbox")}
                role="listbox"
                aria-labelledby={fieldId("service-label")}
                className="emerald-scrollbar absolute left-0 right-0 top-full mt-2 z-50 max-h-56 overflow-y-auto scroll-py-2 rounded-xl bg-[#0D241C] border border-[#5EA989]/40 shadow-[0_22px_54px_rgba(0,0,0,0.58)] p-1.5 space-y-0.5 overscroll-contain select-none"
              >
                {SERVICE_OPTIONS.map((opt, index) => {
                  const isSelected = form.service === opt;
                  const isHighlighted = highlightedIndex === index;
                  return (
                    <li
                      key={opt}
                      role="option"
                      aria-selected={isSelected}
                    >
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => setHighlightedIndex(index)}
                        onClick={() => handleSelectService(opt)}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left text-sm leading-snug select-none transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#24A472]/30 text-white font-medium"
                            : isHighlighted
                              ? "bg-[#1A4234] text-white"
                              : "text-[#E2ECE7] hover:bg-[#1A4234] hover:text-white"
                        }`}
                      >
                        <span className="whitespace-normal select-none">
                          {opt}
                        </span>
                        {isSelected && (
                          <Check
                            className="w-4 h-4 text-[#6BE2B0] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          {form.service === CUSTOM_SERVICE_OPTION && (
            <div className="mt-3">
              <label
                htmlFor={fieldId("customService")}
                className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2"
              >
                Specify Your Service <span className="text-[#E39C5C]">*</span>
              </label>
              <input
                id={fieldId("customService")}
                name="customService"
                type="text"
                required
                minLength={2}
                maxLength={120}
                autoFocus
                value={form.customService}
                onChange={handleChange}
                placeholder="e.g. Mobile App, E-Commerce Store, AI Chatbot..."
                className="w-full px-4 py-3 rounded-xl bg-white/[0.085] border border-white/[0.17] text-sm text-[#F5F8F6] placeholder:text-[#9CB2A8] focus:outline-none focus:bg-white/[0.12] focus:border-[#49C58D]/75 focus:ring-2 focus:ring-[#38C988]/20 transition-all"
              />
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor={fieldId("description")}
            className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2"
          >
            Project Description <span className="text-[#E39C5C]">*</span>
          </label>
          <textarea
            id={fieldId("description")}
            name="description"
            rows={3}
            required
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
  );
}
