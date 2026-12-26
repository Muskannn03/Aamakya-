"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Check,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
  ChevronDown,
  X,
} from "lucide-react";
import {
  CUSTOM_SERVICE_OPTION,
  SERVICE_OPTIONS,
  isValidEmail,
  isValidPhoneNumber,
} from "@/lib/enquiry";
import { useSpamChallenge } from "@/lib/use-spam-challenge";
import SpamCheckField from "@/components/SpamCheckField";

type FieldErrorKey =
  | "fullName"
  | "email"
  | "phone"
  | "service"
  | "customService"
  | "description";

type FieldErrors = Partial<Record<FieldErrorKey, string>>;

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
  defaultService?: string;
  onClose?: () => void;
  autoFocusFirst?: boolean;
  className?: string;
}

export default function ProjectEnquiryForm({
  idPrefix = "contact",
  titleId,
  defaultService = "",
  onClose,
  autoFocusFirst = false,
  className = "",
}: ProjectEnquiryFormProps) {
  const validDefaultService = (SERVICE_OPTIONS as readonly string[]).includes(
    defaultService
  )
    ? defaultService
    : "";
  const [form, setForm] = useState<FormState>({
    ...initialForm,
    service: validDefaultService,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serviceOpen, setServiceOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);
  const spam = useSpamChallenge();
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const customServiceInputRef = useRef<HTMLInputElement | null>(null);
  const descriptionInputRef = useRef<HTMLTextAreaElement | null>(null);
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
    if (cooldownSeconds <= 0) return;
    const id = window.setTimeout(() => {
      setCooldownSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(id);
  }, [cooldownSeconds]);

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

  const clearError = (field?: FieldErrorKey) => {
    if (status === "error") {
      setStatus("idle");
      setFeedback("");
    }
    if (field) {
      setFieldErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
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
    clearError(name as FieldErrorKey);
  };

  const handleSelectService = (value: string) => {
    setForm((prev) => ({
      ...prev,
      service: value,
      ...(value !== CUSTOM_SERVICE_OPTION ? { customService: "" } : {}),
    }));
    setServiceOpen(false);
    setHighlightedIndex(-1);
    clearError("service");
    if (value !== CUSTOM_SERVICE_OPTION) {
      clearError("customService");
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

  const validateForm = (): FieldErrors => {
    const errors: FieldErrors = {};

    if (form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (min 2 characters).";
    }
    if (!isValidEmail(form.email)) {
      errors.email = "Please enter a complete email address (e.g. name@gmail.com).";
    }
    if (!isValidPhoneNumber(form.phone)) {
      errors.phone = "Please enter a valid 10-digit phone number (e.g. 9876543210 or +91 98765 43210).";
    }
    if (!form.service) {
      errors.service = "Please select a service or choose Other / Custom.";
    } else if (
      form.service === CUSTOM_SERVICE_OPTION &&
      form.customService.trim().length < 2
    ) {
      errors.customService = "Please write the service you need (min 2 characters).";
    }
    if (form.description.trim().length < 1) {
      errors.description = "Please enter a brief project description.";
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("error");
      setFeedback("Please fix the highlighted fields before submitting.");

      if (errors.fullName) {
        firstInputRef.current?.focus();
      } else if (errors.email) {
        emailInputRef.current?.focus();
      } else if (errors.phone) {
        phoneInputRef.current?.focus();
      } else if (errors.service) {
        openServiceDropdown();
        serviceButtonRef.current?.focus();
      } else if (errors.customService) {
        customServiceInputRef.current?.focus();
      } else if (errors.description) {
        descriptionInputRef.current?.focus();
      }
      return;
    }

    setFieldErrors({});
    spam.setError("");
    if (!spam.token) {
      spam.setError("Verification check is still loading. Please try again.");
      return;
    }
    if (!/^\d{1,3}$/.test(spam.answer.trim())) {
      spam.setError("Please solve the quick spam check before submitting.");
      setStatus("error");
      setFeedback("Please complete the spam check verification.");
      return;
    }
    if (cooldownSeconds > 0) {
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
        body: JSON.stringify({
          ...form,
          formStartedAt: spam.formStartedAtRef.current,
          captchaToken: spam.token,
          captchaAnswer: spam.answer.trim(),
        }),
        signal: controller.signal,
      });

      const contentType = res.headers.get("content-type") || "";
      const data: {
        error?: string;
        message?: string;
        refreshChallenge?: boolean;
      } = contentType.includes("application/json")
        ? await res.json().catch(() => ({}))
        : {};

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
        if (data.refreshChallenge) {
          spam.setError(data.error || "Please try the new question.");
          void spam.loadChallenge();
        }
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you! Your enquiry has been received. Our team will get back to you shortly."
      );
      setForm(initialForm);
      spam.resetTimerAndChallenge();
      setCooldownSeconds(15);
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
      noValidate
      onSubmit={handleSubmit}
      className={`relative rounded-[28px] bg-[radial-gradient(circle_at_top_left,_#265845_0%,_#1C4133_45%,_#143026_100%)] border border-[#5EA989]/25 shadow-[0_24px_60px_rgba(16,44,34,0.28),inset_0_1px_0_rgba(255,255,255,0.1)] p-6 sm:p-8 overflow-visible ${className}`}
    >
      {/* Form Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-white/[0.1]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-lg overflow-hidden border border-white/15 shadow-sm shrink-0 bg-[#1B331F]">
            <Image
              src="/images/logo-mark.jpg"
              alt="Aamakya Technologies Logo"
              fill
              sizes="36px"
              className="object-cover"
            />
          </div>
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
        {/* Off-screen honeypot field for spam protection */}
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden opacity-0 pointer-events-none"
        >
          <label htmlFor={fieldId("website")}>Leave this field blank</label>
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
              aria-invalid={Boolean(fieldErrors.fullName)}
              value={form.fullName}
              onChange={handleChange}
              placeholder="e.g. Aman Yadav"
              className={`w-full px-4 py-3 rounded-xl bg-white/[0.085] border text-sm text-[#F5F8F6] placeholder:text-[#9CB2A8] focus:outline-none focus:bg-white/[0.12] focus:ring-2 transition-all ${
                fieldErrors.fullName
                  ? "border-red-400/75 focus:border-red-400 focus:ring-red-400/20"
                  : "border-white/[0.17] focus:border-[#49C58D]/75 focus:ring-[#38C988]/20"
              }`}
            />
            {fieldErrors.fullName && (
              <p className="mt-1.5 text-[11.5px] text-red-200">{fieldErrors.fullName}</p>
            )}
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
              placeholder="e.g. Aamakya Technologies"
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
              ref={emailInputRef}
              id={fieldId("email")}
              name="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              aria-invalid={Boolean(fieldErrors.email)}
              value={form.email}
              onChange={handleChange}
              placeholder="e.g. aamakyatechnologies@gmail.com"
              className={`w-full px-4 py-3 rounded-xl bg-white/[0.085] border text-sm text-[#F5F8F6] placeholder:text-[#9CB2A8] focus:outline-none focus:bg-white/[0.12] focus:ring-2 transition-all ${
                fieldErrors.email
                  ? "border-red-400/75 focus:border-red-400 focus:ring-red-400/20"
                  : "border-white/[0.17] focus:border-[#49C58D]/75 focus:ring-[#38C988]/20"
              }`}
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-[11.5px] text-red-200">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor={fieldId("phone")}
              className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2"
            >
              Phone Number <span className="text-[#E39C5C]">*</span>
            </label>
            <input
              ref={phoneInputRef}
              id={fieldId("phone")}
              name="phone"
              type="tel"
              required
              minLength={10}
              maxLength={25}
              autoComplete="tel"
              inputMode="tel"
              aria-invalid={Boolean(fieldErrors.phone)}
              value={form.phone}
              onChange={handleChange}
              placeholder="e.g. +91 99208 94980"
              className={`w-full px-4 py-3 rounded-xl bg-white/[0.085] border text-sm text-[#F5F8F6] placeholder:text-[#9CB2A8] focus:outline-none focus:bg-white/[0.12] focus:ring-2 transition-all ${
                fieldErrors.phone
                  ? "border-red-400/75 focus:border-red-400 focus:ring-red-400/20"
                  : "border-white/[0.17] focus:border-[#49C58D]/75 focus:ring-[#38C988]/20"
              }`}
            />
            {fieldErrors.phone && (
              <p className="mt-1.5 text-[11.5px] text-red-200">{fieldErrors.phone}</p>
            )}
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
              aria-invalid={Boolean(fieldErrors.service)}
              className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white/[0.085] border text-sm text-left select-none transition-all cursor-pointer focus:outline-none focus:bg-white/[0.12] focus:ring-2 ${
                fieldErrors.service
                  ? "border-red-400/75 focus:border-red-400 focus:ring-red-400/20"
                  : serviceOpen
                    ? "bg-white/[0.12] border-[#49C58D]/75 ring-2 ring-[#38C988]/20"
                    : "border-white/[0.17] hover:bg-white/[0.11] focus:border-[#49C58D]/75 focus:ring-[#38C988]/20"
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
          {fieldErrors.service && (
            <p className="mt-1.5 text-[11.5px] text-red-200">{fieldErrors.service}</p>
          )}
          {form.service === CUSTOM_SERVICE_OPTION && (
            <div className="mt-3">
              <label
                htmlFor={fieldId("customService")}
                className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9] mb-2"
              >
                Specify Your Service <span className="text-[#E39C5C]">*</span>
              </label>
              <input
                ref={customServiceInputRef}
                id={fieldId("customService")}
                name="customService"
                type="text"
                required
                minLength={2}
                maxLength={120}
                autoFocus
                aria-invalid={Boolean(fieldErrors.customService)}
                value={form.customService}
                onChange={handleChange}
                placeholder="e.g. Mobile App, E-Commerce Store, AI Chatbot..."
                className={`w-full px-4 py-3 rounded-xl bg-white/[0.085] border text-sm text-[#F5F8F6] placeholder:text-[#9CB2A8] focus:outline-none focus:bg-white/[0.12] focus:ring-2 transition-all ${
                  fieldErrors.customService
                    ? "border-red-400/75 focus:border-red-400 focus:ring-red-400/20"
                    : "border-white/[0.17] focus:border-[#49C58D]/75 focus:ring-[#38C988]/20"
                }`}
              />
              {fieldErrors.customService && (
                <p className="mt-1.5 text-[11.5px] text-red-200">
                  {fieldErrors.customService}
                </p>
              )}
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
            ref={descriptionInputRef}
            id={fieldId("description")}
            name="description"
            rows={3}
            required
            maxLength={3000}
            aria-invalid={Boolean(fieldErrors.description)}
            value={form.description}
            onChange={handleChange}
            placeholder="Tell us about your project goals, timeline, and key requirements..."
            className={`w-full px-4 py-3 rounded-xl bg-white/[0.085] border text-sm text-[#F5F8F6] placeholder:text-[#9CB2A8] focus:outline-none focus:bg-white/[0.12] focus:ring-2 transition-all resize-y ${
              fieldErrors.description
                ? "border-red-400/75 focus:border-red-400 focus:ring-red-400/20"
                : "border-white/[0.17] focus:border-[#49C58D]/75 focus:ring-[#38C988]/20"
            }`}
          />
          {fieldErrors.description && (
            <p className="mt-1.5 text-[11.5px] text-red-200">{fieldErrors.description}</p>
          )}
        </div>

        <SpamCheckField
          id={fieldId("captcha")}
          question={spam.question}
          value={spam.answer}
          loading={spam.loading}
          error={spam.error}
          variant="dark"
          onChange={(val) => {
            spam.setAnswer(val);
            spam.setError("");
            clearError();
          }}
          onRefresh={() => void spam.loadChallenge()}
        />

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
          disabled={status === "loading" || cooldownSeconds > 0}
          className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#239B6D] via-[#2CB981] to-[#239B6D] hover:from-[#27AA77] hover:via-[#32C68B] hover:to-[#27AA77] text-white font-semibold text-[15px] border border-[#6BE2B0]/40 shadow-[0_10px_28px_rgba(32,168,112,0.32),inset_0_1px_0_rgba(255,255,255,0.22)] hover:shadow-[0_14px_34px_rgba(32,168,112,0.42)] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Submitting Enquiry...
            </>
          ) : cooldownSeconds > 0 ? (
            <>Sent! Please wait {cooldownSeconds}s</>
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
