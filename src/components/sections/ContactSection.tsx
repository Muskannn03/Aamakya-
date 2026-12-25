"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Phone,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";
import ProjectEnquiryForm from "@/components/ProjectEnquiryForm";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import InstagramIcon from "@/components/InstagramIcon";
import GmailIcon from "@/components/GmailIcon";

export default function ContactSection() {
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
            <ProjectEnquiryForm idPrefix="contact" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
