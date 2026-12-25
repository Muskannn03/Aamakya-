"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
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
import type { ServiceCardData, ServiceIconKey } from "@/data/services";

const ICON_MAP: Record<ServiceIconKey, React.ComponentType<{ className?: string }>> = {
  smartphone: Smartphone,
  "user-check": UserCheck,
  "calendar-check": CalendarCheck,
  "layout-dashboard": LayoutDashboard,
  store: Store,
  "shopping-cart": ShoppingCart,
  "refresh-cw": RefreshCw,
  "building-2": Building2,
  hotel: Hotel,
  layers: Layers,
  "trending-up": TrendingUp,
  "code-2": Code2,
  "pen-tool": PenTool,
  monitor: Monitor,
  settings: Settings,
};

export default function ServiceCardGrid({ items }: { items: ServiceCardData[] }) {
  const shouldReduceMotion = useReducedMotion();
  const rowCount = Math.ceil(items.length / 3);
  const viewBoxHeight = Math.max(360, rowCount * 360);
  const connectorYs = Array.from({ length: rowCount }, (_, i) => i * 360 + 180);

  return (
    <div className="relative">
      {/* Desktop Curved SVG Connector Lines */}
      <svg
        className="pointer-events-none hidden lg:block absolute inset-0 w-full h-full z-0"
        viewBox={`0 0 1200 ${viewBoxHeight}`}
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {connectorYs.map((y, idx) => (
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
        {items.map((service, index) => {
          const Icon = ICON_MAP[service.icon];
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
              viewport={{ once: true, amount: 0.01 }}
              transition={{
                duration: 0.55,
                delay: shouldReduceMotion ? 0 : (index % 3) * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.article
                role="button"
                tabIndex={0}
                aria-label={`Enquire about ${service.title}`}
                onClick={() =>
                  openEnquiryModal(service.enquiryService ?? service.title)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openEnquiryModal(service.enquiryService ?? service.title);
                  }
                }}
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
                className={`group relative h-full min-h-[300px] px-8 py-9 sm:px-9 sm:py-10 flex flex-col justify-between transition-shadow duration-500 border cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9AD45] ${
                  isForest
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
                        shouldReduceMotion ? undefined : { rotate: 8, scale: 1.08 }
                      }
                      whileTap={
                        shouldReduceMotion ? undefined : { rotate: 8, scale: 1.08 }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 18,
                      }}
                      className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-sm border ${
                        isForest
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
                    className={`text-sm leading-relaxed mb-6 ${
                      isForest
                        ? "text-[#F3EBDD]/80 dark:text-[#B9CFC5]"
                        : "text-[#536747] dark:text-[#9AB2A7]"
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
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                          isForest
                            ? "bg-[#536747]/45 dark:bg-[#1B3F31] text-[#F3EBDD]/90 dark:text-[#DCEAE4] border border-[#9BA889]/20 dark:border-[#2C5A48]"
                            : "bg-[#243D27]/[0.07] dark:bg-[#173328] text-[#243D27] dark:text-[#DCEAE4] border border-[#9BA889]/30 dark:border-[#244739]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span
                    aria-hidden="true"
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 group-hover:translate-x-1 group-active:translate-x-1 ${
                      isForest
                        ? "bg-[#F3EBDD] text-[#243D27] group-hover:bg-[#D9AD45] group-active:bg-[#D9AD45] group-hover:text-[#243D27] group-active:text-[#243D27]"
                        : "bg-[#243D27] text-[#F3EBDD] group-hover:bg-[#536747] group-active:bg-[#536747]"
                    }`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.article>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
