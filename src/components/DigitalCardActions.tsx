"use client";

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import QRCode from "qrcode";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CalendarCheck,
  Check,
  Code2,
  CreditCard,
  Download,
  Globe,
  Hotel,
  Layers,
  LayoutDashboard,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  PenTool,
  Phone,
  QrCode,
  RefreshCw,
  Search,
  Settings,
  Share2,
  ShoppingCart,
  Smartphone,
  Store,
  TrendingUp,
  UserCheck,
  X,
} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import InstagramIcon from "@/components/InstagramIcon";
import GmailIcon from "@/components/GmailIcon";
import CardConnectForm from "@/components/CardConnectForm";
import { openEnquiryModal } from "@/components/EnquiryModal";
import { TransitionLink } from "@/components/RouteTransition";
import {
  ALL_SERVICES,
  FEATURED_SERVICES,
  type ServiceIconKey,
} from "@/data/services";
import { projects } from "@/data/projects";

const emptySubscribe = () => () => {};

type CardTab = "card" | "services" | "work" | "connect";
type ServiceFilter = "all" | "software" | "design" | "growth";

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
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function ServiceMiniIcon({ type }: { type: ServiceIconKey }) {
  const cls = "w-4 h-4 shrink-0";
  switch (type) {
    case "smartphone":
      return <Smartphone className={cls} aria-hidden="true" />;
    case "user-check":
      return <UserCheck className={cls} aria-hidden="true" />;
    case "calendar-check":
      return <CalendarCheck className={cls} aria-hidden="true" />;
    case "layout-dashboard":
      return <LayoutDashboard className={cls} aria-hidden="true" />;
    case "store":
      return <Store className={cls} aria-hidden="true" />;
    case "shopping-cart":
      return <ShoppingCart className={cls} aria-hidden="true" />;
    case "refresh-cw":
      return <RefreshCw className={cls} aria-hidden="true" />;
    case "building-2":
      return <Building2 className={cls} aria-hidden="true" />;
    case "hotel":
      return <Hotel className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "trending-up":
      return <TrendingUp className={cls} aria-hidden="true" />;
    case "code-2":
      return <Code2 className={cls} aria-hidden="true" />;
    case "pen-tool":
      return <PenTool className={cls} aria-hidden="true" />;
    case "monitor":
      return <Monitor className={cls} aria-hidden="true" />;
    case "settings":
      return <Settings className={cls} aria-hidden="true" />;
  }
}

function matchesFilter(id: string, filter: ServiceFilter): boolean {
  if (filter === "all") return true;
  if (filter === "software") {
    return [
      "app-development",
      "attendance-member-check-in-systems",
      "booking-queue-appointment-portals",
      "booking-management-portals",
      "cms-admin-panel-store",
      "custom-software-erp-systems",
      "erp-systems",
      "hotel-management-systems",
      "software-development",
    ].includes(id);
  }
  if (filter === "design") {
    return [
      "website-design-development",
      "ui-ux-design",
      "ui-ux-seo-maintenance",
      "e-commerce-website-redesign",
    ].includes(id);
  }
  return [
    "seo-digital-optimization",
    "e-commerce-website-development",
    "ecommerce-digital-stores",
    "digital-catalog-whatsapp-ordering-store",
    "it-consulting-solutions",
    "website-maintenance",
  ].includes(id);
}

const TABS: Array<{ id: CardTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: "card", label: "Card", icon: CreditCard },
  { id: "services", label: "Services", icon: Layers },
  { id: "work", label: "Work", icon: Briefcase },
  { id: "connect", label: "Connect", icon: CalendarCheck },
];

export default function DigitalCardActions() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<CardTab>("card");
  const [copied, setCopied] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [qrError, setQrError] = useState(false);
  const [serviceQuery, setServiceQuery] = useState("");
  const [serviceFilter, setServiceFilter] = useState<ServiceFilter>("all");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shareBlobRef = useRef<Blob | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Pre-fetch the shareable card PNG once so Share Card opens the OS sheet immediately (preserving user gesture on iOS Safari).
  useEffect(() => {
    if (!isClient || shareBlobRef.current) return;
    let cancelled = false;
    fetch("/card/opengraph-image", { cache: "force-cache" })
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (!cancelled && blob) shareBlobRef.current = blob;
      })
      .catch(() => {
        // Ignore prefetch failures; handleShare falls back cleanly.
      });
    return () => {
      cancelled = true;
    };
  }, [isClient]);

  // Generate real scannable vCard QR once on client mount
  useEffect(() => {
    if (!isClient || qrDataUrl) return;
    let cancelled = false;
    QRCode.toDataURL(VCARD_TEXT, {
      width: 320,
      margin: 2,
      color: { dark: "#1A3022", light: "#FAF7F0" },
      errorCorrectionLevel: "M",
    })
      .then((url) => {
        if (!cancelled) {
          setQrDataUrl(url);
          setQrError(false);
        }
      })
      .catch(() => {
        if (!cancelled) setQrError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [isClient, qrDataUrl]);

  useEffect(() => {
    if (!qrOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQrOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [qrOpen]);

  const handleShare = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/card`
        : "https://www.aamakya.com/card";
    const shareTitle = "Aamakya Technologies — Digital Business Card";
    const shareText =
      "Muskan Kapri & Aman Yadav — Founders, Aamakya Technologies. View our Digital Business Card, Services, Work & Book a Consultation:";

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      // Attach the pre-fetched full card preview PNG when the device share sheet supports files.
      if (typeof navigator.canShare === "function" && shareBlobRef.current) {
        try {
          const blob = shareBlobRef.current;
          const cardFile = new File([blob], "Aamakya-Digital-Card.png", {
            type: blob.type || "image/png",
          });
          const filePayload: ShareData = {
            title: shareTitle,
            text: `${shareText}\n${shareUrl}`,
            files: [cardFile],
          };
          if (navigator.canShare(filePayload)) {
            await navigator.share(filePayload);
            return;
          }
        } catch (err) {
          if (err instanceof DOMException && err.name === "AbortError") {
            return;
          }
          // Fall through to link-only share
        }
      }

      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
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

  const visibleServices = useMemo(() => {
    const q = serviceQuery.trim().toLowerCase();
    const source = q || serviceFilter !== "all" ? ALL_SERVICES : FEATURED_SERVICES;
    return source.filter((item) => {
      if (!matchesFilter(item.id, serviceFilter)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [serviceQuery, serviceFilter]);

  return (
    <>
      <div
        className={`w-full flex flex-col gap-3.5 transition-all duration-300 ${
          activeTab === "connect" ? "max-w-[560px]" : "max-w-[440px]"
        }`}
      >
        {/* Main Interactive Phone-Style Card */}
        <div className="w-full rounded-[28px] bg-[#F7F3EA] dark:bg-[#11261E] border border-[#D4CCC0] dark:border-[#2C5A48] shadow-[0_26px_76px_rgba(20,38,26,0.2)] dark:shadow-[0_28px_80px_rgba(0,0,0,0.55)] overflow-hidden">
          {/* Shared Brand Header (adapts subtly per screen) */}
          <div
            className={`px-5 py-3.5 flex items-center justify-between border-b transition-colors duration-300 ${
              activeTab === "card" || activeTab === "connect"
                ? "bg-[#243D27] dark:bg-[#0D2119] border-white/10 dark:border-[#244739]"
                : "bg-[#FCFBF7] dark:bg-[#0F231B] border-[#E4DDD0] dark:border-[#244739]"
            }`}
          >
            <Link
              href="/"
              aria-label="Aamakya Technologies Home"
              className="relative w-32 h-9 rounded-lg overflow-hidden shrink-0 border border-black/10 dark:border-white/10"
            >
              <Image
                src="/images/logo-full.jpg"
                alt="Aamakya Technologies - Build with us"
                fill
                sizes="128px"
                className="object-cover"
                priority
              />
            </Link>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setQrOpen(true)}
                aria-label="Open scannable QR code"
                title="Scannable vCard QR"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  activeTab === "card" || activeTab === "connect"
                    ? "bg-white/12 hover:bg-white/22 text-[#F3EBDD]"
                    : "bg-[#EFEAE0] hover:bg-[#E2DDD1] text-[#1F3A26] dark:bg-[#173328] dark:hover:bg-[#1F4435] dark:text-[#E2BD70]"
                }`}
              >
                <QrCode className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={downloadVCard}
                aria-label="Download contact vCard"
                title="Save Contact"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  activeTab === "card" || activeTab === "connect"
                    ? "bg-white/12 hover:bg-white/22 text-[#F3EBDD]"
                    : "bg-[#EFEAE0] hover:bg-[#E2DDD1] text-[#1F3A26] dark:bg-[#173328] dark:hover:bg-[#1F4435] dark:text-[#E2BD70]"
                }`}
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 4-Screen Animated Body */}
          <AnimatePresence mode="wait">
            {activeTab === "card" && (
              <motion.div
                key="tab-card"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
              >
                {/* Full Dark Green Curved Founders Header (no photo/avatars) */}
                <div className="bg-[#243D27] dark:bg-[#0D2119] px-5 pt-4 pb-6 rounded-b-[32px] text-center">
                  <div className="inline-flex items-center gap-2 mb-1.5">
                    <span className="w-5 h-[1px] bg-[#E2BD70]/70" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E2BD70]">
                      Founders
                    </span>
                    <span className="w-5 h-[1px] bg-[#E2BD70]/70" />
                  </div>
                  <h2 className="font-heading text-lg sm:text-[1.2rem] font-bold text-[#F3EBDD] leading-snug tracking-tight">
                    Muskan Kapri &amp; Aman Yadav
                  </h2>
                  <p className="text-[11.5px] text-[#E8E0C9]/80 dark:text-[#9AB2A7] mt-0.5">
                    Aamakya Technologies &bull; IT &amp; Digital Solutions
                  </p>
                </div>

                <div className="px-4 sm:px-5 pb-5 space-y-4">
                  {/* Headline */}
                  <div className="text-center pt-3">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4E5E52] dark:text-[#E2BD70]">
                      Technology That Moves Businesses Forward
                    </p>
                    <h1 className="mt-1.5 font-heading text-[1.45rem] sm:text-[1.6rem] font-bold text-[#142219] dark:text-[#F4F2EA] leading-[1.18] tracking-tight">
                      Building Digital Experiences
                      <br />
                      That Drive Growth.
                    </h1>
                  </div>

                  {/* Floating Save & Share Bar */}
                  <div className="grid grid-cols-2 gap-2.5 p-2 rounded-2xl bg-[#FCFBF7] dark:bg-[#152E24] border border-[#E0D9CA] dark:border-[#264D3E] shadow-[0_8px_22px_rgba(36,61,39,0.08)]">
                    <button
                      type="button"
                      onClick={downloadVCard}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#1F3A26] hover:bg-[#2C4E35] text-[#F4F2EA] dark:bg-[#E2BD70] dark:hover:bg-[#ECCD89] dark:text-[#0A1A14] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span>Save Contact</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleShare}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#F4EFE4] hover:bg-[#E8E1D2] text-[#1F3A26] border border-[#D4CCB8] dark:bg-[#1A382C] dark:hover:bg-[#214536] dark:text-[#F4F2EA] dark:border-[#2C5A48] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#E2BD70] shrink-0" />
                      ) : (
                        <Share2 className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>{copied ? "Link Copied" : "Share Card"}</span>
                    </button>
                  </div>

                  {/* 3x2 Contact Grid with Minimal Monochrome Icons & Live Scannable QR Tile */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <a
                      href="tel:+919920894980"
                      className="group flex flex-col items-center justify-center text-center px-2 py-3 rounded-2xl bg-[#FCFBF7] hover:bg-white dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <span className="w-10 h-10 rounded-full bg-[#243D27] text-[#F3EBDD] dark:bg-[#1A372B] dark:text-[#E2BD70] border border-[#243D27]/15 dark:border-[#E2BD70]/30 shadow-sm flex items-center justify-center mb-1.5 transition-transform duration-200 group-hover:scale-105">
                        <Phone className="w-4 h-4" strokeWidth={1.75} />
                      </span>
                      <span className="text-[11px] font-bold text-[#142219] dark:text-[#F4F2EA]">
                        Call
                      </span>
                      <span className="text-[9px] text-[#5B685E] dark:text-[#9AB2A7] mt-0.5">
                        +91 99208 94980
                      </span>
                    </a>

                    <a
                      href="mailto:aamakyatechnologies@gmail.com"
                      className="group flex flex-col items-center justify-center text-center px-1.5 py-3 rounded-2xl bg-[#FCFBF7] hover:bg-white dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <span className="w-10 h-10 rounded-full bg-[#243D27] text-[#F3EBDD] dark:bg-[#1A372B] dark:text-[#E2BD70] border border-[#243D27]/15 dark:border-[#E2BD70]/30 shadow-sm flex items-center justify-center mb-1.5 transition-transform duration-200 group-hover:scale-105">
                        <Mail className="w-4 h-4" strokeWidth={1.75} />
                      </span>
                      <span className="text-[11px] font-bold text-[#142219] dark:text-[#F4F2EA]">
                        Email
                      </span>
                      <span className="text-[8.5px] text-[#5B685E] dark:text-[#9AB2A7] mt-0.5 truncate w-full">
                        aamakyatech...
                      </span>
                    </a>

                    <Link
                      href="/"
                      className="group flex flex-col items-center justify-center text-center px-2 py-3 rounded-2xl bg-[#FCFBF7] hover:bg-white dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <span className="w-10 h-10 rounded-full bg-[#243D27] text-[#F3EBDD] dark:bg-[#1A372B] dark:text-[#E2BD70] border border-[#243D27]/15 dark:border-[#E2BD70]/30 shadow-sm flex items-center justify-center mb-1.5 transition-transform duration-200 group-hover:scale-105">
                        <Globe className="w-4 h-4" strokeWidth={1.75} />
                      </span>
                      <span className="text-[11px] font-bold text-[#142219] dark:text-[#F4F2EA]">
                        Website
                      </span>
                      <span className="text-[9px] text-[#5B685E] dark:text-[#9AB2A7] mt-0.5">
                        aamakya.com
                      </span>
                    </Link>

                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center justify-center text-center px-2 py-3 rounded-2xl bg-[#FCFBF7] hover:bg-white dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <span className="w-10 h-10 rounded-full bg-[#243D27] text-[#F3EBDD] dark:bg-[#1A372B] dark:text-[#E2BD70] border border-[#243D27]/15 dark:border-[#E2BD70]/30 shadow-sm flex items-center justify-center mb-1.5 transition-transform duration-200 group-hover:scale-105">
                        <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                      </span>
                      <span className="text-[11px] font-bold text-[#142219] dark:text-[#F4F2EA]">
                        WhatsApp
                      </span>
                      <span className="text-[9px] text-[#5B685E] dark:text-[#9AB2A7] mt-0.5">
                        Direct chat
                      </span>
                    </a>

                    <a
                      href="https://www.instagram.com/aamakya/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center justify-center text-center px-2 py-3 rounded-2xl bg-[#FCFBF7] hover:bg-white dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <span className="w-10 h-10 rounded-full bg-[#243D27] text-[#F3EBDD] dark:bg-[#1A372B] dark:text-[#E2BD70] border border-[#243D27]/15 dark:border-[#E2BD70]/30 shadow-sm flex items-center justify-center mb-1.5 transition-transform duration-200 group-hover:scale-105">
                        <InstagramIcon className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] font-bold text-[#142219] dark:text-[#F4F2EA]">
                        Instagram
                      </span>
                      <span className="text-[9px] text-[#5B685E] dark:text-[#9AB2A7] mt-0.5">
                        @aamakya
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setQrOpen(true)}
                      aria-label="Open enlarged scannable vCard QR code"
                      className="group flex flex-col items-center justify-center text-center px-2 py-2.5 rounded-2xl bg-[#FCFBF7] hover:bg-white dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      {qrDataUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={qrDataUrl}
                          alt="vCard QR thumbnail"
                          className="w-11 h-11 rounded-md border border-[#E2DBD0]"
                        />
                      ) : (
                        <span className="w-10 h-10 rounded-lg bg-[#EFEAE0] dark:bg-[#1A372B] text-[#1F3A26] dark:text-[#E2BD70] flex items-center justify-center">
                          <QrCode className="w-5 h-5" />
                        </span>
                      )}
                      <span className="text-[8.5px] font-semibold text-[#5B685E] dark:text-[#9AB2A7] mt-1">
                        Instant vCard
                      </span>
                    </button>
                  </div>

                  <p className="text-center text-[10px] font-medium text-[#56665A] dark:text-[#9AB2A7] pt-0.5">
                    Founded by Muskan Kapri &amp; Aman Yadav &bull; Digital Experience Lab
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === "services" && (
              <motion.div
                key="tab-services"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
                className="px-4 sm:px-5 py-4 space-y-3.5"
              >
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5B685E] dark:text-[#E2BD70]">
                    02 / Services
                  </p>
                  <h2 className="font-heading text-xl font-bold text-[#142219] dark:text-[#F4F2EA] mt-0.5">
                    Our Services
                  </h2>
                </div>

                {/* Search Input */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#6E7D72] dark:text-[#7BA895] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={serviceQuery}
                    onChange={(e) => setServiceQuery(e.target.value)}
                    placeholder="Search 15 services..."
                    aria-label="Search services"
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#FCFBF7] dark:bg-[#152E24] border border-[#DDD5C5] dark:border-[#264D3E] text-xs text-[#142219] dark:text-[#F4F2EA] placeholder:text-[#7A887E] focus:outline-none focus:ring-2 focus:ring-[#243D27]/30 dark:focus:ring-[#E2BD70]/45"
                  />
                </div>

                {/* 2-Column Service Cards */}
                <div className="grid grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto pr-0.5 emerald-scrollbar">
                  {visibleServices.length > 0 ? (
                    visibleServices.map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => openEnquiryModal(svc.enquiryService ?? svc.title)}
                        className="text-left rounded-2xl p-3 bg-[#FCFBF7] hover:bg-white dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] hover:border-[#243D27]/40 dark:hover:border-[#E2BD70]/50 shadow-sm transition-all flex flex-col justify-between gap-2 cursor-pointer"
                      >
                        <div>
                          <span className="w-7 h-7 rounded-lg bg-[#E9F0EC] dark:bg-[#1C3D30] text-[#1F3A26] dark:text-[#E2BD70] flex items-center justify-center mb-2">
                            <ServiceMiniIcon type={svc.icon} />
                          </span>
                          <p className="font-heading text-[11.5px] font-bold text-[#142219] dark:text-[#F4F2EA] leading-snug">
                            {svc.title}
                          </p>
                          <p className="mt-1 text-[9.5px] text-[#5B685E] dark:text-[#9AB2A7] leading-snug line-clamp-2">
                            {svc.description}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {svc.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="px-1.5 py-0.5 rounded-md text-[8.5px] font-medium bg-[#EFEAE0] dark:bg-[#10261D] text-[#354438] dark:text-[#DCEAE4]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </button>
                    ))
                  ) : (
                    <p className="col-span-2 text-center py-8 text-xs text-[#5B685E] dark:text-[#9AB2A7]">
                      No matching services found.
                    </p>
                  )}
                </div>

                {/* Filter Chips */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                  {(
                    [
                      { id: "all", label: "All Services" },
                      { id: "software", label: "Software" },
                      { id: "design", label: "Design" },
                      { id: "growth", label: "Growth" },
                    ] as const
                  ).map((chip) => {
                    const active = serviceFilter === chip.id;
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => setServiceFilter(chip.id)}
                        className={`px-3 py-1 rounded-full text-[10.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                          active
                            ? "bg-[#1F3A26] text-[#F4F2EA] dark:bg-[#E2BD70] dark:text-[#0A1A14]"
                            : "bg-[#EFEAE0] text-[#3B4C40] hover:bg-[#E2DDD1] dark:bg-[#173328] dark:text-[#DCEAE4] dark:hover:bg-[#1F4435]"
                        }`}
                      >
                        {chip.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => openEnquiryModal()}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#1F3A26] hover:bg-[#2C4E35] text-[#F4F2EA] dark:bg-[#E2BD70] dark:hover:bg-[#ECCD89] dark:text-[#0A1A14] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Enquire About Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <TransitionLink
                    href="/services"
                    label="Our Services"
                    eyebrow="Full Catalog"
                    className="px-4 py-2.5 rounded-xl bg-[#FCFBF7] dark:bg-[#173328] border border-[#DDD5C5] dark:border-[#2C5A48] text-[11px] font-semibold text-[#1F3A26] dark:text-[#E2BD70] whitespace-nowrap hover:bg-[#EFEAE0] dark:hover:bg-[#1E4032] transition-colors"
                  >
                    All
                  </TransitionLink>
                </div>
              </motion.div>
            )}

            {activeTab === "work" && (
              <motion.div
                key="tab-work"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
                className="px-4 sm:px-5 py-4 space-y-3.5"
              >
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5B685E] dark:text-[#E2BD70]">
                    03 / Featured Work
                  </p>
                  <h2 className="font-heading text-xl font-bold text-[#142219] dark:text-[#F4F2EA] mt-0.5">
                    Our Work &amp; Impact
                  </h2>
                </div>

                <div className="space-y-2.5">
                  {projects.map((project) => (
                    <TransitionLink
                      key={project.id}
                      href={`/work/${project.id}`}
                      label={project.name}
                      eyebrow="Case Study"
                      className="group relative flex items-center gap-3 p-2.5 rounded-2xl bg-[#FCFBF7] hover:bg-white dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] hover:border-[#243D27]/40 dark:hover:border-[#E2BD70]/50 shadow-sm transition-all overflow-hidden"
                    >
                      <div className="relative w-24 h-16 rounded-xl overflow-hidden shrink-0 border border-[#E2DBD0] dark:border-[#2C5A48]">
                        {project.image && (
                          <Image
                            src={project.image}
                            alt={project.name}
                            fill
                            sizes="96px"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.12em] text-[#5B685E] dark:text-[#E2BD70] truncate">
                          {project.number} / {project.category}
                        </p>
                        <p className="font-heading text-xs sm:text-[13px] font-bold text-[#142219] dark:text-[#F4F2EA] leading-snug truncate mt-0.5">
                          {project.name}
                        </p>
                        <p className="text-[10px] text-[#56665A] dark:text-[#9AB2A7] line-clamp-1 mt-0.5">
                          {project.tags.slice(0, 2).join(" • ")}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#1F3A26] dark:text-[#E2BD70] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 mr-1" />
                    </TransitionLink>
                  ))}
                </div>

                {/* Honest Highlight Strip */}
                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  <div className="rounded-xl py-2.5 px-2 bg-[#FCFBF7] dark:bg-[#152E24] border border-[#E2DBD0] dark:border-[#264D3E]">
                    <p className="font-heading text-lg font-bold text-[#142219] dark:text-[#E2BD70] leading-none">
                      3
                    </p>
                    <p className="text-[9.5px] text-[#5B685E] dark:text-[#9AB2A7] mt-1 leading-tight">
                      Live Platforms
                    </p>
                  </div>
                  <div className="rounded-xl py-2.5 px-2 bg-[#FCFBF7] dark:bg-[#152E24] border border-[#E2DBD0] dark:border-[#264D3E]">
                    <p className="font-heading text-lg font-bold text-[#142219] dark:text-[#E2BD70] leading-none">
                      15
                    </p>
                    <p className="text-[9.5px] text-[#5B685E] dark:text-[#9AB2A7] mt-1 leading-tight">
                      Core Services
                    </p>
                  </div>
                  <div className="rounded-xl py-2.5 px-2 bg-[#FCFBF7] dark:bg-[#152E24] border border-[#E2DBD0] dark:border-[#264D3E]">
                    <p className="font-heading text-base font-bold text-[#142219] dark:text-[#E2BD70] leading-none pt-0.5">
                      B2B
                    </p>
                    <p className="text-[9.5px] text-[#5B685E] dark:text-[#9AB2A7] mt-1 leading-tight">
                      Custom Built
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl p-3.5 bg-[#EFEAE0] dark:bg-[#152E24] border border-[#DDD5C5] dark:border-[#264D3E]">
                  <p className="text-[11px] font-medium text-[#24382A] dark:text-[#DCEAE4] leading-relaxed">
                    Every project is built mobile-first, SEO-structured, and tailored
                    around real business enquiries — tap any project above to explore
                    its full case study.
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === "connect" && (
              <motion.div
                key="tab-connect"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
                className="px-4 sm:px-6 py-4 sm:py-5 space-y-4"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D9AD45]" aria-hidden="true" />
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5B685E] dark:text-[#E2BD70]">
                      04 / Connect &amp; Book
                    </p>
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-[#142219] dark:text-[#F4F2EA] leading-tight">
                    Let&apos;s Build Together
                  </h2>
                  <p className="text-xs text-[#56665A] dark:text-[#9AB2A7] mt-0.5">
                    Book a free consultation or drop us a message.
                  </p>
                </div>

                {/* Book a Quick Call + Or Send a Message (wired to /api/enquiry → Gmail) */}
                <CardConnectForm />

                {/* 2x2 Contact Grid with Real App Logos */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href="tel:+919920894980"
                    className="group flex items-center gap-3 p-3 rounded-xl bg-[#FCFBF7] hover:bg-white dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] shadow-[0_3px_10px_rgba(36,61,39,0.03)] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#1A73E8] text-white flex items-center justify-center shrink-0">
                      <Phone className="w-3.5 h-3.5" fill="currentColor" strokeWidth={1.5} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#142219] dark:text-[#F4F2EA] leading-tight">
                        Call Us
                      </p>
                      <p className="text-[10.5px] text-[#56665A] dark:text-[#9AB2A7] mt-0.5 truncate">
                        +91 99208 94980
                      </p>
                    </div>
                  </a>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-3 rounded-xl bg-[#FCFBF7] hover:bg-white dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] shadow-[0_3px_10px_rgba(36,61,39,0.03)] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                      <WhatsAppIcon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#142219] dark:text-[#F4F2EA] leading-tight">
                        WhatsApp
                      </p>
                      <p className="text-[10.5px] text-[#56665A] dark:text-[#9AB2A7] mt-0.5 truncate">
                        Chat Now (Fastest)
                      </p>
                    </div>
                  </a>

                  <a
                    href="mailto:aamakyatechnologies@gmail.com"
                    className="group flex items-center gap-3 p-3 rounded-xl bg-[#FCFBF7] hover:bg-white dark:bg-[#152E24] dark:hover:bg-[#1A392C] border border-[#E2DBD0] dark:border-[#264D3E] shadow-[0_3px_10px_rgba(36,61,39,0.03)] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-full bg-white border border-black/10 flex items-center justify-center shrink-0">
                      <GmailIcon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#142219] dark:text-[#F4F2EA] leading-tight">
                        Email
                      </p>
                      <p className="text-[10px] text-[#56665A] dark:text-[#9AB2A7] mt-0.5 truncate">
                        aamakyatechnologies@gmail.com
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FCFBF7] dark:bg-[#152E24] border border-[#E2DBD0] dark:border-[#264D3E] shadow-[0_3px_10px_rgba(36,61,39,0.03)]">
                    <span className="w-8 h-8 rounded-full bg-[#EFEAE0] dark:bg-[#1A372B] text-[#243D27] dark:text-[#E2BD70] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#142219] dark:text-[#F4F2EA] leading-tight">
                        Location
                      </p>
                      <p className="text-[10.5px] text-[#56665A] dark:text-[#9AB2A7] mt-0.5 truncate">
                        Mumbai, India
                      </p>
                    </div>
                  </div>
                </div>

                {/* Compact Social Strip (no LinkedIn) */}
                <div className="flex flex-wrap items-center gap-4 px-1 text-[11px] font-medium text-[#243D27] dark:text-[#DCEAE4]">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 hover:text-[#51603D] dark:hover:text-[#E2BD70] transition-colors"
                  >
                    <span className="relative w-4 h-4 rounded-full overflow-hidden border border-[#243D27]/20 shrink-0">
                      <Image
                        src="/images/logo-mark.jpg"
                        alt="Aamakya"
                        fill
                        sizes="16px"
                        className="object-cover"
                      />
                    </span>
                    <span>www.aamakya.com</span>
                  </Link>
                  <a
                    href="https://www.instagram.com/aamakya/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#D6249F] dark:hover:text-[#E2BD70] transition-colors"
                  >
                    <span className="w-4 h-4 rounded-full bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285aeb_90%)] text-white flex items-center justify-center shrink-0">
                      <InstagramIcon className="w-2.5 h-2.5" />
                    </span>
                    <span>@aamakya</span>
                  </a>
                </div>

                {/* Bottom Dual Action Bar: Save Contact & Share Card */}
                <div className="grid grid-cols-2 gap-2.5 pt-0.5">
                  <button
                    type="button"
                    onClick={downloadVCard}
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#1F3A26] hover:bg-[#2C4E35] text-[#F4F2EA] dark:bg-[#E2BD70] dark:hover:bg-[#ECCD89] dark:text-[#0A1A14] text-xs font-semibold shadow-sm transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    <span>Save Contact</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#FCFBF7] hover:bg-[#EFEAE0] text-[#1F3A26] border border-[#CFC7B7] dark:bg-[#173328] dark:hover:bg-[#1E4032] dark:text-[#F4F2EA] dark:border-[#2C5A48] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#E2BD70] shrink-0" />
                    ) : (
                      <Share2 className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{copied ? "Link Copied" : "Share Card"}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom 4-Screen Switcher Tab Bar */}
          <nav
            aria-label="Digital Card Sections"
            className="grid grid-cols-4 gap-1 px-2.5 py-2.5 bg-[#EFEAE0] dark:bg-[#0D2119] border-t border-[#DCD5C5] dark:border-[#244739]"
          >
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-xl text-[10.5px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? "text-[#F4F2EA] dark:text-[#0A1A14]"
                      : "text-[#4C5C50] hover:text-[#1F3A26] dark:text-[#9AB2A7] dark:hover:text-[#F4F2EA]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="card-active-tab-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#1F3A26] dark:bg-[#E2BD70] shadow-sm"
                    />
                  )}
                  <Icon className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </nav>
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
