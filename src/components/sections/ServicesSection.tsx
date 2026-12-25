"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import {
  Smartphone,
  UserCheck,
  CalendarCheck,
  LayoutDashboard,
  Store,
  ShoppingCart,
  RefreshCw,
  Building2,
  Hotel,
  Layers,
  TrendingUp,
  Code2,
  PenTool,
  Monitor,
  Settings,
  ArrowRight,
} from "lucide-react";
import { openEnquiryModal } from "@/components/EnquiryModal";

interface ServiceItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  tags: string[];
  theme: "forest" | "beige";
  baseRadius: string;
  hoverRadius: string;
  offsetClass: string;
}

const services: ServiceItem[] = [
  {
    id: "app-development",
    icon: Smartphone,
    title: "App Development",
    description:
      "Fast, intuitive mobile and web applications built for Android, iOS, and modern cross-platform experiences.",
    tags: ["Mobile Apps", "iOS & Android", "Cross-Platform"],
    theme: "forest",
    baseRadius: "36px 72px 44px 64px",
    hoverRadius: "56px 40px 64px 36px",
    offsetClass: "lg:translate-y-0",
  },
  {
    id: "attendance-member-check-in-systems",
    icon: UserCheck,
    title: "Attendance & Member Check-In Systems",
    description:
      "Smart digital attendance, QR check-ins, and membership tracking systems for gyms, studios, offices, and events.",
    tags: ["QR Check-In", "Memberships", "Real-Time Logs"],
    theme: "beige",
    baseRadius: "64px 36px 56px 44px",
    hoverRadius: "40px 60px 36px 64px",
    offsetClass: "lg:translate-y-0",
  },
  {
    id: "booking-queue-appointment-portals",
    icon: CalendarCheck,
    title: "Booking, Queue & Appointment Portals",
    description:
      "Effortless online scheduling, token queues, and automated confirmation portals that save time for teams and clients.",
    tags: ["Online Booking", "Queue Tokens", "Reminders"],
    theme: "forest",
    baseRadius: "44px 64px 36px 72px",
    hoverRadius: "60px 44px 56px 40px",
    offsetClass: "lg:translate-y-0",
  },
  {
    id: "cms-admin-panel-store",
    icon: LayoutDashboard,
    title: "CMS / Admin-Panel Store",
    description:
      "Manage products, orders, inventory, and content easily through a clean, custom-built admin dashboard.",
    tags: ["Admin Panel", "CMS", "Order Control"],
    theme: "beige",
    baseRadius: "56px 40px 68px 36px",
    hoverRadius: "36px 64px 44px 60px",
    offsetClass: "lg:translate-y-0",
  },
  {
    id: "digital-catalog-whatsapp-ordering-store",
    icon: Store,
    title: "Digital Catalog & WhatsApp Ordering Store",
    description:
      "Interactive product catalogs that let customers browse effortlessly and place orders directly via WhatsApp.",
    tags: ["Digital Catalog", "WhatsApp Orders", "Mobile-First"],
    theme: "forest",
    baseRadius: "40px 68px 48px 56px",
    hoverRadius: "64px 36px 60px 40px",
    offsetClass: "lg:translate-y-0",
  },
  {
    id: "e-commerce-website-development",
    icon: ShoppingCart,
    title: "E-Commerce Website Development",
    description:
      "Scalable online storefronts with smooth checkout flows, payment gateways, and conversion-focused product pages.",
    tags: ["Online Stores", "Payments", "Inventory"],
    theme: "beige",
    baseRadius: "68px 40px 44px 60px",
    hoverRadius: "44px 60px 64px 36px",
    offsetClass: "lg:translate-y-0",
  },
  {
    id: "e-commerce-website-redesign",
    icon: RefreshCw,
    title: "E-Commerce Website Redesign",
    description:
      "Modernize your existing store with faster load times, refreshed visuals, and higher-converting checkout journeys.",
    tags: ["Store Redesign", "Speed Boost", "CRO"],
    theme: "forest",
    baseRadius: "36px 72px 44px 64px",
    hoverRadius: "56px 40px 64px 36px",
    offsetClass: "lg:translate-y-0",
  },
  {
    id: "erp-systems",
    icon: Building2,
    title: "ERP Systems",
    description:
      "Unified enterprise resource planning software to manage finance, HR, inventory, billing, and daily operations.",
    tags: ["Operations", "Billing & HR", "Analytics"],
    theme: "beige",
    baseRadius: "64px 36px 56px 44px",
    hoverRadius: "40px 60px 36px 64px",
    offsetClass: "lg:translate-y-0",
  },
  {
    id: "hotel-management-systems",
    icon: Hotel,
    title: "Hotel Management Systems",
    description:
      "Streamlined room bookings, guest check-ins, housekeeping status, and billing systems for hotels and stays.",
    tags: ["Room Bookings", "Front Desk", "Guest Billing"],
    theme: "forest",
    baseRadius: "44px 64px 36px 72px",
    hoverRadius: "60px 44px 56px 40px",
    offsetClass: "lg:translate-y-0",
  },
  {
    id: "it-consulting-solutions",
    icon: Layers,
    title: "IT Consulting & Solutions",
    description:
      "Strategic technology guidance to modernize infrastructure and support business growth.",
    tags: ["IT Strategy", "Integration", "Support"],
    theme: "beige",
    baseRadius: "56px 40px 68px 36px",
    hoverRadius: "36px 64px 44px 60px",
    offsetClass: "lg:translate-y-0",
  },
  {
    id: "seo-digital-optimization",
    icon: TrendingUp,
    title: "SEO & Digital Optimization",
    description:
      "Data-driven strategies to improve search visibility, performance and organic digital reach.",
    tags: ["SEO", "Web Vitals", "Organic Growth"],
    theme: "forest",
    baseRadius: "40px 68px 48px 56px",
    hoverRadius: "64px 36px 60px 40px",
    offsetClass: "lg:translate-y-0",
  },
  {
    id: "software-development",
    icon: Code2,
    title: "Software Development",
    description:
      "Tailored software systems built to streamline operations, automate workflows, and scale your business.",
    tags: ["Custom Solutions", "Web Apps", "Automation"],
    theme: "beige",
    baseRadius: "68px 40px 44px 60px",
    hoverRadius: "44px 60px 64px 36px",
    offsetClass: "lg:translate-y-0",
  },
  {
    id: "ui-ux-design",
    icon: PenTool,
    title: "UI/UX Design",
    description:
      "Human-centered interfaces that balance visual sophistication with intuitive user experiences.",
    tags: ["Interface Design", "UX Strategy", "Prototypes"],
    theme: "forest",
    baseRadius: "36px 72px 44px 64px",
    hoverRadius: "56px 40px 64px 36px",
    offsetClass: "lg:translate-y-0",
  },
  {
    id: "website-design-development",
    icon: Monitor,
    title: "Website Design & Development",
    description:
      "High-performing, responsive websites engineered to represent your brand and convert visitors into clients.",
    tags: ["Business Websites", "Portfolios", "E-commerce"],
    theme: "beige",
    baseRadius: "64px 36px 56px 44px",
    hoverRadius: "40px 60px 36px 64px",
    offsetClass: "lg:translate-y-0",
  },
  {
    id: "website-maintenance",
    icon: Settings,
    title: "Website Maintenance",
    description:
      "Proactive care, security updates and reliable technical support for your digital assets.",
    tags: ["Updates", "Security", "Performance"],
    theme: "forest",
    baseRadius: "44px 64px 36px 72px",
    hoverRadius: "60px 44px 56px 40px",
    offsetClass: "lg:translate-y-0",
  },
];

const pendulumSlides = [
  {
    prompt: "NEED A WEBSITE?",
    sub: "Website Design & Development • E-Commerce • Landing Pages",
    bg: "bg-[#243D27]",
    text: "text-[#F3EBDD]",
    accent: "text-[#9BA889]",
  },
  {
    prompt: "WE BUILD FOR GROWTH.",
    sub: "Custom Software • Workflow Automation • Business Systems",
    bg: "bg-[#F3EBDD]",
    text: "text-[#243D27]",
    accent: "text-[#536747]",
  },
  {
    prompt: "LOOKING FOR UI/UX?",
    sub: "Interface Design • Figma Prototypes • Responsive Systems",
    bg: "bg-[#536747]",
    text: "text-[#F3EBDD]",
    accent: "text-[#F3EBDD]/80",
  },
  {
    prompt: "READY TO SCALE?",
    sub: "SEO Optimization • Maintenance • IT Consulting",
    bg: "bg-[#F7F4EB]",
    text: "text-[#243D27]",
    accent: "text-[#536747]",
  },
];

function PendulumShowcase({ shouldReduceMotion }: { shouldReduceMotion: boolean | null }) {
  const [leftIdx, setLeftIdx] = useState(0);
  const [rightIdx, setRightIdx] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const progress = useMotionValue(0);
  const clipPath = useTransform(
    progress,
    (p) => `polygon(0 0, ${p * 100}% 0, ${p * 100}% 100%, 0 100%)`
  );
  const rotate = useTransform(progress, [0, 1], [42, -42]);

  const dirRef = useRef<1 | -1>(1);
  const leftIdxRef = useRef(0);
  const rightIdxRef = useRef(1);

  useEffect(() => {
    if (shouldReduceMotion) {
      progress.set(0);
      return;
    }

    let rafId: number | null = null;
    let lastTime = performance.now();
    let p = 0;
    let inView = true;
    let pageVisible = !document.hidden;
    const speed = 0.38;

    const tick = (now: number) => {
      if (!inView || !pageVisible) {
        rafId = null;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      p += dirRef.current * speed * dt;

      if (p >= 1) {
        p = 1;
        dirRef.current = -1;
        const nextLeft = (rightIdxRef.current + 1) % pendulumSlides.length;
        leftIdxRef.current = nextLeft;
        setLeftIdx(nextLeft);
      } else if (p <= 0) {
        p = 0;
        dirRef.current = 1;
        const nextRight = (leftIdxRef.current + 1) % pendulumSlides.length;
        rightIdxRef.current = nextRight;
        setRightIdx(nextRight);
      }

      const eased = 0.5 - 0.5 * Math.cos(Math.PI * p);
      progress.set(eased);

      rafId = requestAnimationFrame(tick);
    };

    const startIfReady = () => {
      if (inView && pageVisible && rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) {
        startIfReady();
      } else {
        stopLoop();
      }
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined" && containerRef.current) {
      observer = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          if (inView) {
            startIfReady();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(containerRef.current);
    }

    document.addEventListener("visibilitychange", handleVisibility);
    startIfReady();

    return () => {
      stopLoop();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [progress, shouldReduceMotion]);

  const baseSlide = pendulumSlides[leftIdx];
  const topSlide = pendulumSlides[rightIdx];

  return (
    <div
      ref={containerRef}
      className="mb-10 relative h-[320px] sm:h-[380px] lg:h-[440px] rounded-3xl overflow-hidden border border-[#536747]/20 shadow-lg select-none"
    >
      <div
        className={`absolute inset-0 ${baseSlide.bg} ${baseSlide.text} flex flex-col items-center justify-center px-6 text-center`}
      >
        <p className={`text-sm sm:text-base font-mono font-semibold uppercase tracking-[0.25em] ${baseSlide.accent} mb-4`}>
          Aamakya Services
        </p>
        <h3 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
          {baseSlide.prompt}
        </h3>
        <p className="mt-5 text-base sm:text-lg lg:text-xl font-medium opacity-85 max-w-2xl">
          {baseSlide.sub}
        </p>
      </div>

      {!shouldReduceMotion && (
        <>
          <motion.div
            style={{ clipPath }}
            aria-hidden="true"
            className={`absolute inset-0 ${topSlide.bg} ${topSlide.text} flex flex-col items-center justify-center px-6 text-center will-change-[clip-path]`}
          >
            <p className={`text-sm sm:text-base font-mono font-semibold uppercase tracking-[0.25em] ${topSlide.accent} mb-4`}>
              Aamakya Services
            </p>
            <p className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              {topSlide.prompt}
            </p>
            <p className="mt-5 text-base sm:text-lg lg:text-xl font-medium opacity-85 max-w-2xl">
              {topSlide.sub}
            </p>
          </motion.div>

          <motion.div
            style={{ rotate, transformOrigin: "top center" }}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center z-20 will-change-transform"
          >
            <div className="w-[2px] h-64 sm:h-72 lg:h-80 bg-[#243D27]/70 shadow-sm" />
            <div className="w-12 h-12 rounded-xl bg-[#243D27] border-2 border-[#F3EBDD] shadow-xl flex items-center justify-center">
              <span className="w-3 h-3 rounded-full bg-[#D9AD45]" />
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}

export default function ServicesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="scroll-mt-20 relative py-12 lg:py-16 bg-[#F3EBDD]/60 dark:bg-[#0C1F18] overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header with Decorative Aamakya Arch */}
        <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8 lg:mb-10">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#D9AD45]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#243D27] dark:text-[#E2BD70]">
                Our Services
              </span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#243D27] dark:text-[#F4F2EA] leading-[1.12]">
              Comprehensive Digital Solutions
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#536747] dark:text-[#9AB2A7] leading-relaxed">
              From idea to impact — we build, optimize, and scale your digital
              presence.
            </p>
            <div className="mt-5 w-14 h-0.5 rounded-full bg-[#9BA889]" />
          </motion.div>

          {/* Subtle Decorative Aamakya Arch */}
          <div
            className="hidden sm:flex items-center justify-center relative w-24 h-28 lg:w-32 lg:h-36 shrink-0 opacity-85"
            aria-hidden="true"
          >
            <div className="absolute inset-0 rounded-t-full border-2 border-[#9BA889]/40" />
            <div className="absolute inset-3 rounded-t-full border border-[#536747]/25" />
            <div className="w-14 h-20 rounded-t-full bg-[#243D27] relative flex items-center justify-center shadow-md">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D9AD45] translate-x-2" />
            </div>
          </div>
        </div>

        {/* Pendulum Wipe Showcase */}
        <PendulumShowcase shouldReduceMotion={shouldReduceMotion} />

        {/* Organic Services Grid with Delicate SVG Connectors */}
        <div className="relative">
          {/* Desktop Curved SVG Connector Lines */}
          <svg
            className="pointer-events-none hidden lg:block absolute inset-0 w-full h-full z-0"
            viewBox="0 0 1200 1800"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {[180, 540, 900, 1260, 1620].map((y, idx) => (
              <g key={y}>
                <path
                  d={`M ${idx % 2 === 0 ? 220 : 200} ${y} C 360 ${y - 90}, 440 ${y + 70}, 600 ${y} C 760 ${y - 70}, 840 ${y + 80}, 1000 ${y}`}
                  stroke="#9BA889"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                />
                <circle cx={idx % 2 === 0 ? 405 : 410} cy={y - 2} r="4" fill="#D9AD45" />
                <circle cx={idx % 2 === 0 ? 805 : 810} cy={y + 3} r="4" fill="#D9AD45" />
              </g>
            ))}
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 relative z-10 [perspective:1200px]">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isForest = service.theme === "forest";

              return (
                <motion.div
                  key={service.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 28, scale: 0.96 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.55,
                    delay: shouldReduceMotion ? 0 : (index % 3) * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={service.offsetClass}
                >
                  <motion.article
                    style={{
                      borderRadius: service.baseRadius,
                      transformStyle: "preserve-3d",
                    }}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : {
                          y: -8,
                          rotateX: 4,
                          rotateY: index % 2 === 0 ? -4 : 4,
                          borderRadius: service.hoverRadius,
                        }
                    }
                    whileTap={
                      shouldReduceMotion
                        ? undefined
                        : {
                          y: -6,
                          rotateX: 3,
                          rotateY: index % 2 === 0 ? -3 : 3,
                          borderRadius: service.hoverRadius,
                        }
                    }
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className={`group relative h-full min-h-[300px] px-8 py-9 sm:px-9 sm:py-10 flex flex-col justify-between transition-shadow duration-500 border ${isForest
                      ? "bg-gradient-to-br from-[#2A472D] via-[#243D27] to-[#1B2F1E] dark:from-[#16382B] dark:via-[#112B21] dark:to-[#0D2119] text-[#F3EBDD] border-[#536747]/50 dark:border-[#2C5A48]/70 shadow-[0_18px_38px_rgba(36,61,39,0.22),inset_0_1px_1px_rgba(243,235,221,0.18)] hover:shadow-[0_28px_56px_rgba(36,61,39,0.34),inset_0_1px_2px_rgba(243,235,221,0.25)] active:shadow-[0_28px_56px_rgba(36,61,39,0.34),inset_0_1px_2px_rgba(243,235,221,0.25)]"
                      : "bg-gradient-to-br from-[#F7F1E5] via-[#F3EBDD] to-[#E6DCC8] dark:from-[#122920] dark:via-[#10231B] dark:to-[#0D1E17] text-[#243D27] dark:text-[#F4F2EA] border-[#9BA889]/55 dark:border-[#244739] shadow-[0_18px_38px_rgba(36,61,39,0.12),inset_0_1px_1px_rgba(255,255,255,0.8)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.45)] hover:shadow-[0_28px_56px_rgba(36,61,39,0.22),inset_0_1px_2px_rgba(255,255,255,0.9)] active:shadow-[0_28px_56px_rgba(36,61,39,0.22),inset_0_1px_2px_rgba(255,255,255,0.9)]"
                      }`}
                  >
                    {/* Subtle Golden Accent Stroke on Hover / Tap */}
                    <span
                      className="pointer-events-none absolute inset-0 rounded-[inherit] border border-[#D9AD45]/0 group-hover:border-[#D9AD45]/60 group-active:border-[#D9AD45]/60 transition-colors duration-500"
                      aria-hidden="true"
                    />

                    <div>
                      {/* Icon Badge + Title */}
                      <div className="flex items-start gap-4 mb-4">
                        <motion.div
                          whileHover={
                            shouldReduceMotion
                              ? undefined
                              : { rotate: 8, scale: 1.08 }
                          }
                          whileTap={
                            shouldReduceMotion
                              ? undefined
                              : { rotate: 8, scale: 1.08 }
                          }
                          transition={{
                            type: "spring",
                            stiffness: 320,
                            damping: 18,
                          }}
                          className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-sm border ${isForest
                            ? "bg-[#F3EBDD] text-[#243D27] border-[#9BA889]/30"
                            : "bg-[#243D27] text-[#F3EBDD] border-[#536747]/30"
                            }`}
                        >
                          <Icon className="w-5 h-5" />
                        </motion.div>

                        <h3 className="text-lg sm:text-xl font-bold leading-snug pt-1">
                          {service.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p
                        className={`text-sm leading-relaxed mb-6 ${isForest ? "text-[#F3EBDD]/80 dark:text-[#B9CFC5]" : "text-[#536747] dark:text-[#9AB2A7]"
                          }`}
                      >
                        {service.description}
                      </p>
                    </div>

                    {/* Footer: Tags + Circular Arrow Button */}
                    <div className="flex items-end justify-between gap-3 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${isForest
                              ? "bg-[#536747]/45 dark:bg-[#1B3F31] text-[#F3EBDD]/90 dark:text-[#DCEAE4] border border-[#9BA889]/20 dark:border-[#2C5A48]"
                              : "bg-[#243D27]/[0.07] dark:bg-[#173328] text-[#243D27] dark:text-[#DCEAE4] border border-[#9BA889]/30 dark:border-[#244739]"
                              }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={openEnquiryModal}
                        aria-label={`Enquire about ${service.title}`}
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 cursor-pointer group-hover:translate-x-1 group-active:translate-x-1 ${isForest
                          ? "bg-[#F3EBDD] text-[#243D27] hover:bg-[#D9AD45] active:bg-[#D9AD45] hover:text-[#243D27] active:text-[#243D27]"
                          : "bg-[#243D27] text-[#F3EBDD] hover:bg-[#536747] active:bg-[#536747]"
                          }`}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
