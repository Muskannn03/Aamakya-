"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import AamakyaArch from "@/components/AamakyaArch";

const serviceOptions = [
  "Website Design & Development",
  "Software Development",
  "UI/UX Design",
  "SEO & Digital Optimization",
  "Website Maintenance",
  "IT Consulting & Solutions",
];

const budgetOptions = [
  "Under ₹8,000",
  "₹8,000 – ₹25,000",
  "₹25,000 – ₹75,000",
  "₹75,000 – ₹1,50,000",
  "₹1,50,000+",
  "Not Sure / Need Consultation",
];

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  website: string; // honeypot
}

const initialForm: FormState = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  description: "",
  website: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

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
    } catch {
      setStatus("error");
      setFeedback("Network error. Please check your connection and try again.");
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
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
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

            <div className="space-y-4 pt-2">
              <a
                href="mailto:aamakyatechnologies@gmail.com"
                className="flex items-center gap-4 p-5 rounded-2xl bg-offwhite border border-forest/10 hover:border-sage transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-forest text-beige flex items-center justify-center shrink-0 group-hover:bg-moss transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-moss">
                    Official Email
                  </p>
                  <p className="text-sm font-bold text-forest break-all">
                    aamakyatechnologies@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:9920894980"
                className="flex items-center gap-4 p-5 rounded-2xl bg-offwhite border border-forest/10 hover:border-sage transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-forest text-beige flex items-center justify-center shrink-0 group-hover:bg-moss transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-moss">
                    Phone Number
                  </p>
                  <p className="text-sm font-bold text-forest">
                    +91 99208 94980
                  </p>
                </div>
              </a>

              <a
                href="https://wa.me/919321144967"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-offwhite border border-forest/10 hover:border-sage transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-forest text-beige flex items-center justify-center shrink-0 group-hover:bg-moss transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-moss">
                    WhatsApp
                  </p>
                  <p className="text-sm font-bold text-forest">
                    +91 93211 44967
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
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
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-white/80 border border-forest/15 text-forest placeholder:text-forest/40 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/15 transition-all"
                    />
                  </div>
                </div>

                {/* Interactive Service Pill Selector */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-forest/80 mb-2.5">
                    Service Required <span className="text-[#D9AD45]">*</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((opt) => {
                      const selected = form.service === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, service: opt }))}
                          className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer border ${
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

                {/* Interactive Budget Pill Selector */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-forest/80 mb-2.5">
                    Project Budget <span className="text-[#D9AD45]">*</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {budgetOptions.map((opt) => {
                      const selected = form.budget === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, budget: opt }))}
                          className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer border ${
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
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Tell us about your project goals, timeline, and key requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-white/80 border border-forest/15 text-forest placeholder:text-forest/40 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/15 transition-all resize-y"
                  />
                </div>

                {status === "success" && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-forest text-beige text-sm">
                    <CheckCircle2 className="w-5 h-5 text-sage shrink-0 mt-0.5" />
                    <p>{feedback}</p>
                  </div>
                )}

                {status === "error" && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-red-900/10 border border-red-800/30 text-red-900 text-sm">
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
