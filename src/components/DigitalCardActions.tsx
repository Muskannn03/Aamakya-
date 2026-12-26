"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import QRCode from "qrcode";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Check,
  CreditCard,
  Download,
  Globe,
  Laptop,
  Layers,
  LayoutGrid,
  Mail,
  Phone,
  QrCode,
  Search,
  Share2,
  Smartphone,
  Sparkles,
  UserPlus,
  X,
} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import InstagramIcon from "@/components/InstagramIcon";
import { openEnquiryModal } from "@/components/EnquiryModal";
import { TransitionLink } from "@/components/RouteTransition";

const emptySubscribe = () => () => {};

const WHATSAPP_URL =
  "https://wa.me/919321144967?text=Hi%20Aamakya%20Technologies%2C%20I%27m%20%5BYour%20Name%5D%20and%20I%27m%20interested%20in%20talking%20with%20you%20about%20a%20project.";

const VCARD_TEXT = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "FN:Aamakya Technologies",
  "ORG:Aamakya Technologies",
  "TITLE:IT Services, Web Development & Digital Solutions",
  "TEL;TYPE=WORK,VOICE:+919920894980",
  "TEL;TYPE=CELL,VOICE:+919321144967",
  "EMAIL;TYPE=PREF,INTERNET:aamakyatechnologies@gmail.com",
  "URL:https://www.aamakya.com",
  "NOTE:Founded by Muskan Kapri & Aman Yadav. Technology That Moves Businesses Forward.",
  "END:VCARD",
].join("\r\n");

function downloadVCard() {
  const blob = new Blob([VCARD_TEXT], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Aamakya-Technologies.vcf";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  // Delay revocation so Safari/Firefox finish reading the blob before cleanup.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function DigitalCardActions() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [qrError, setQrError] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!qrOpen) return;

    let cancelled = false;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (!qrDataUrl) {
      QRCode.toDataURL(VCARD_TEXT, {
        width: 320,
        margin: 2,
        color: {
          dark: "#1A3022",
          light: "#FAF7F0",
        },
        errorCorrectionLevel: "M",
      })
        .then((url) => {
          if (!cancelled) {
            setQrDataUrl(url);
            setQrError(false);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setQrError(true);
          }
        });
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQrOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelled = true;
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [qrOpen, qrDataUrl]);

  const handleShare = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? window.location.href
        : "https://www.aamakya.com/card";
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "Aamakya Technologies — Digital Card",
          text: "Technology That Moves Businesses Forward.",
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <>
      <div className="relative w-full max-w-[440px] rounded-[28px] bg-[#F7F3EA] dark:bg-[#11261E] border border-[#D8D1C2] dark:border-[#2C5A48] shadow-[0_24px_70px_rgba(24,41,30,0.16)] dark:shadow-[0_28px_80px_rgba(0,0,0,0.55)] overflow-hidden">
        {/* Top Forest Green Header */}
        <div className="relative bg-[#243D27] dark:bg-[#0D2119] px-5 py-4 flex items-center justify-between border-b border-white/10 dark:border-[#244739]">
          <div className="w-16" aria-hidden="true" />
          <div className="relative w-36 h-10 rounded-lg overflow-hidden shrink-0">
            <Image
              src="/images/logo-full.jpg"
              alt="Aamakya Technologies - Build with us"
              fill
              sizes="144px"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex items-center justify-end gap-1.5 w-16">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              aria-label="Open scannable QR code"
              title="QR Code"
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-[#F3EBDD] flex items-center justify-center transition-colors cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={downloadVCard}
              aria-label="Save contact vCard"
              title="Save Contact"
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-[#F3EBDD] flex items-center justify-center transition-colors cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Main Card Content */}
        <div className="px-4 sm:px-5 pt-4 pb-5 space-y-4">
          {/* Co-Founders Profile Card */}
          <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#FCFBF7] dark:bg-[#152E24] border border-[#E4DDD0] dark:border-[#264D3E] shadow-[0_6px_20px_rgba(36,61,39,0.05)]">
            <div className="flex items-center -space-x-2.5 shrink-0" aria-hidden="true">
              <div className="w-11 h-11 rounded-full bg-[#243D27] dark:bg-[#1E4435] text-[#F3EBDD] border-2 border-[#FCFBF7] dark:border-[#152E24] flex items-center justify-center font-heading text-xs font-bold shadow-sm">
                MK
              </div>
              <div className="w-11 h-11 rounded-full bg-[#5B704E] dark:bg-[#E2BD70] text-[#F3EBDD] dark:text-[#0A1A14] border-2 border-[#FCFBF7] dark:border-[#152E24] flex items-center justify-center font-heading text-xs font-bold shadow-sm">
                AY
              </div>
            </div>
            <div className="min-w-0">
              <h2 className="font-heading text-[15px] font-bold text-[#142219] dark:text-[#F4F2EA] leading-tight truncate">
                Muskan Kapri &amp; Aman Yadav
              </h2>
              <p className="text-[11.5px] text-[#56665A] dark:text-[#9AB2A7] mt-0.5 truncate">
                Co-Founders, Aamakya Technologies
              </p>
              <span className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F3E9CB] dark:bg-[#23382C] border border-[#E2CF95] dark:border-[#E2BD70]/35 text-[10px] font-semibold text-[#5C4917] dark:text-[#E2BD70]">
                <Sparkles className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                IT Services &amp; Digital Solutions
              </span>
            </div>
          </div>

          {/* Tagline Headline */}
          <div className="text-center px-1 pt-0.5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4E5E52] dark:text-[#E2BD70]">
              Technology That Moves Businesses Forward
            </p>
            <h1 className="mt-1.5 font-heading text-[1.45rem] sm:text-[1.6rem] font-bold text-[#142219] dark:text-[#F4F2EA] leading-[1.18] tracking-tight">
              Building Digital Experiences
              <br />
              That Drive Growth.
            </h1>
          </div>

          {/* Primary Buttons: Save Contact & Share Card */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={downloadVCard}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#1F3A26] hover:bg-[#2C4E35] text-[#F4F2EA] dark:bg-[#E2BD70] dark:hover:bg-[#ECCD89] dark:text-[#0A1A14] text-xs sm:text-[13px] font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>Save Contact</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#FCFBF7] hover:bg-[#EFEAE0] text-[#1F3A26] border border-[#CFC7B7] dark:bg-[#173328] dark:hover:bg-[#1E4032] dark:text-[#F4F2EA] dark:border-[#2C5A48] text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#E2BD70] shrink-0" />
              ) : (
                <Share2 className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{copied ? "Link Copied" : "Share Card"}</span>
            </button>
          </div>

          {/* 4 Quick Nav Pill Tabs */}
          <div className="grid grid-cols-4 gap-1.5" role="navigation" aria-label="Quick card actions">
            <span className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-full bg-[#ECE7DB] dark:bg-[#1C3D30] border border-[#C8C0AF] dark:border-[#E2BD70]/45 text-[11px] font-semibold text-[#18291E] dark:text-[#E2BD70]">
              <CreditCard className="w-3 h-3 shrink-0" aria-hidden="true" />
              Card
            </span>
            <TransitionLink
              href="/services"
              label="Our Services"
              eyebrow="Aamakya Technologies"
              className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-full bg-[#FCFBF7] hover:bg-[#ECE7DB] dark:bg-[#142D23] dark:hover:bg-[#1C3D30] border border-[#E0D9CA] dark:border-[#264D3E] text-[11px] font-medium text-[#3B4C40] dark:text-[#DCEAE4] transition-colors"
            >
              <Layers className="w-3 h-3 shrink-0" aria-hidden="true" />
              Services
            </TransitionLink>
            <TransitionLink
              href="/#work"
              label="Our Work"
              eyebrow="Portfolio"
              className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-full bg-[#FCFBF7] hover:bg-[#ECE7DB] dark:bg-[#142D23] dark:hover:bg-[#1C3D30] border border-[#E0D9CA] dark:border-[#264D3E] text-[11px] font-medium text-[#3B4C40] dark:text-[#DCEAE4] transition-colors"
            >
              <Briefcase className="w-3 h-3 shrink-0" aria-hidden="true" />
              Work
            </TransitionLink>
            <button
              type="button"
              onClick={() => openEnquiryModal()}
              className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-full bg-[#FCFBF7] hover:bg-[#ECE7DB] dark:bg-[#142D23] dark:hover:bg-[#1C3D30] border border-[#E0D9CA] dark:border-[#264D3E] text-[11px] font-medium text-[#3B4C40] dark:text-[#DCEAE4] transition-colors cursor-pointer"
            >
              <Phone className="w-3 h-3 shrink-0" aria-hidden="true" />
              Book
            </button>
          </div>

          {/* 3x2 Interactive Contact Grid */}
          <div className="grid grid-cols-3 gap-2.5">
            <a
              href="tel:+919920894980"
              className="group flex flex-col items-center justify-center text-center px-2 py-3.5 rounded-2xl bg-[#FCFBF7] hover:bg-[#FFFFFF] dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] hover:border-[#243D27]/35 dark:hover:border-[#E2BD70]/50 shadow-[0_4px_14px_rgba(36,61,39,0.04)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <Phone className="w-5 h-5 text-[#1F3A26] dark:text-[#E2BD70] mb-1.5" />
              <span className="text-xs font-bold text-[#142219] dark:text-[#F4F2EA]">
                Call
              </span>
              <span className="text-[9.5px] text-[#5B685E] dark:text-[#9AB2A7] mt-0.5 leading-tight">
                +91 99208 94980
              </span>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center text-center px-2 py-3.5 rounded-2xl bg-[#FCFBF7] hover:bg-[#FFFFFF] dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] hover:border-[#25D366]/55 dark:hover:border-[#25D366]/55 shadow-[0_4px_14px_rgba(36,61,39,0.04)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-5 h-5 text-[#1F3A26] group-hover:text-[#1F9E4E] dark:text-[#E2BD70] dark:group-hover:text-[#4ADE80] transition-colors mb-1.5" />
              <span className="text-xs font-bold text-[#142219] dark:text-[#F4F2EA]">
                WhatsApp
              </span>
              <span className="text-[9.5px] text-[#5B685E] dark:text-[#9AB2A7] mt-0.5 leading-tight">
                Direct chat
              </span>
            </a>

            <a
              href="mailto:aamakyatechnologies@gmail.com"
              className="group flex flex-col items-center justify-center text-center px-1.5 py-3.5 rounded-2xl bg-[#FCFBF7] hover:bg-[#FFFFFF] dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] hover:border-[#243D27]/35 dark:hover:border-[#E2BD70]/50 shadow-[0_4px_14px_rgba(36,61,39,0.04)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <Mail className="w-5 h-5 text-[#1F3A26] dark:text-[#E2BD70] mb-1.5" />
              <span className="text-xs font-bold text-[#142219] dark:text-[#F4F2EA]">
                Email
              </span>
              <span className="text-[8.5px] text-[#5B685E] dark:text-[#9AB2A7] mt-0.5 leading-tight break-all">
                aamakyatechnologies@gmail.com
              </span>
            </a>

            <Link
              href="/"
              className="group flex flex-col items-center justify-center text-center px-2 py-3.5 rounded-2xl bg-[#FCFBF7] hover:bg-[#FFFFFF] dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] hover:border-[#243D27]/35 dark:hover:border-[#E2BD70]/50 shadow-[0_4px_14px_rgba(36,61,39,0.04)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <Globe className="w-5 h-5 text-[#1F3A26] dark:text-[#E2BD70] mb-1.5" />
              <span className="text-xs font-bold text-[#142219] dark:text-[#F4F2EA]">
                Website
              </span>
              <span className="text-[9.5px] text-[#5B685E] dark:text-[#9AB2A7] mt-0.5 leading-tight">
                www.aamakya.com
              </span>
            </Link>

            <a
              href="https://www.instagram.com/aamakya/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center text-center px-2 py-3.5 rounded-2xl bg-[#FCFBF7] hover:bg-[#FFFFFF] dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] hover:border-[#E1306C]/45 shadow-[0_4px_14px_rgba(36,61,39,0.04)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <InstagramIcon className="w-5 h-5 text-[#1F3A26] group-hover:text-[#E1306C] dark:text-[#E2BD70] dark:group-hover:text-[#F472B6] transition-colors mb-1.5" />
              <span className="text-xs font-bold text-[#142219] dark:text-[#F4F2EA]">
                Instagram
              </span>
              <span className="text-[9.5px] text-[#5B685E] dark:text-[#9AB2A7] mt-0.5 leading-tight">
                @aamakya
              </span>
            </a>

            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="group flex flex-col items-center justify-center text-center px-2 py-3.5 rounded-2xl bg-[#FCFBF7] hover:bg-[#FFFFFF] dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] hover:border-[#243D27]/35 dark:hover:border-[#E2BD70]/50 shadow-[0_4px_14px_rgba(36,61,39,0.04)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <QrCode className="w-5 h-5 text-[#1F3A26] dark:text-[#E2BD70] mb-1.5" />
              <span className="text-xs font-bold text-[#142219] dark:text-[#F4F2EA]">
                QR Code
              </span>
              <span className="text-[9.5px] text-[#5B685E] dark:text-[#9AB2A7] mt-0.5 leading-tight">
                Scannable vCard
              </span>
            </button>
          </div>

          {/* Core Expertise Card */}
          <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#FCFBF7] dark:bg-[#152E24] border border-[#E2DBD0] dark:border-[#264D3E] shadow-[0_4px_14px_rgba(36,61,39,0.04)]">
            <div
              className="grid grid-cols-2 gap-1.5 p-2 rounded-xl bg-[#EFEAE0] dark:bg-[#1A372B] border border-[#E2DBD0] dark:border-[#2C5A48] shrink-0 text-[#243D27] dark:text-[#E2BD70]"
              aria-hidden="true"
            >
              <Laptop className="w-3.5 h-3.5" />
              <Smartphone className="w-3.5 h-3.5" />
              <LayoutGrid className="w-3.5 h-3.5" />
              <Search className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <p className="font-heading text-xs sm:text-[13px] font-bold text-[#142219] dark:text-[#F4F2EA]">
                Core Expertise
              </p>
              <p className="mt-0.5 text-[11px] text-[#56665A] dark:text-[#9AB2A7] leading-relaxed">
                Web &amp; App Development &bull; Custom Software &amp; ERP &bull;
                Booking Portals &bull; E-Commerce &bull; UI/UX &amp; SEO
              </p>
              <TransitionLink
                href="/services"
                label="Our Services"
                eyebrow="What We Build"
                className="group/svc mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1B4332] dark:text-[#E2BD70] hover:underline underline-offset-4"
              >
                <span>View All Services</span>
                <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover/svc:translate-x-0.5" />
              </TransitionLink>
            </div>
          </div>

          {/* Bottom Brand Line + Quick WhatsApp Button */}
          <div className="flex items-center justify-between pt-1 pl-1">
            <p className="text-[10.5px] font-medium text-[#4C5C50] dark:text-[#9AB2A7]">
              Digital Experience Lab &bull; www.aamakya.com
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp"
              className="w-10 h-10 rounded-full bg-[#25D366] hover:bg-[#1EBE5A] text-white flex items-center justify-center shadow-[0_6px_18px_rgba(37,211,102,0.38)] hover:scale-105 transition-all duration-200 shrink-0"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Real Scannable vCard QR Modal */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {qrOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="card-qr-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
                onClick={() => setQrOpen(false)}
                className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-[#040D0A]/75 backdrop-blur-sm"
              >
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.94, y: 10 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.95, y: 8 }
                  }
                  transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-xs rounded-3xl bg-[#FAF7F0] dark:bg-[#11261E] border border-[#DDD5C5] dark:border-[#2C5A48] p-6 text-center shadow-[0_28px_80px_rgba(0,0,0,0.45)]"
                >
                  <button
                    type="button"
                    onClick={() => setQrOpen(false)}
                    aria-label="Close QR code modal"
                    className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#EFEAE0] hover:bg-[#E2DDD1] dark:bg-[#173328] dark:hover:bg-[#1E4032] text-[#1F3A26] dark:text-[#F4F2EA] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#536747] dark:text-[#E2BD70]">
                    Scannable vCard
                  </p>
                  <h3
                    id="card-qr-title"
                    className="mt-1 font-heading text-lg font-bold text-[#142219] dark:text-[#F4F2EA]"
                  >
                    Aamakya Technologies
                  </h3>

                  <div className="mt-4 mx-auto w-52 h-52 rounded-2xl bg-[#FAF7F0] border border-[#DDD5C5] flex items-center justify-center overflow-hidden shadow-inner">
                    {qrDataUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={qrDataUrl}
                        alt="Scannable vCard QR code for Aamakya Technologies"
                        className="w-48 h-48 block"
                      />
                    ) : qrError ? (
                      <p className="text-xs text-[#6B3A2E] px-4">
                        Unable to generate QR code. Use Save Contact below.
                      </p>
                    ) : (
                      <span className="text-xs text-[#5B685E]">
                        Generating QR...
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-[11px] text-[#56665A] dark:text-[#9AB2A7]">
                    Scan with your phone camera to save our contact details directly.
                  </p>

                  <button
                    type="button"
                    onClick={downloadVCard}
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1F3A26] hover:bg-[#2C4E35] text-[#F4F2EA] dark:bg-[#E2BD70] dark:hover:bg-[#ECCD89] dark:text-[#0A1A14] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download .vcf Contact
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
