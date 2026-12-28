"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { openEnquiryModal } from "@/components/EnquiryModal";
import { scrollToSection } from "@/lib/smooth-scroll";

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-screen w-full flex items-center pt-20 pb-12 sm:pt-24 sm:pb-14 lg:pt-24 lg:pb-16 overflow-hidden bg-[#F7F4EB] dark:bg-[#0A1A14] transition-colors duration-300">
      {/* Light Mode: Custom Hero Background Image (exact original) */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Aamakya Technologies Hero Background"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center md:object-right pointer-events-none dark:hidden"
      />
      {/* Light Mode: Subtle readability gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F7F4EB]/85 via-[#F7F4EB]/65 to-[#F7F4EB]/40 md:bg-gradient-to-r md:from-[#F7F4EB]/90 md:via-[#F7F4EB]/55 md:to-transparent dark:hidden" />

      {/* Dark Mode: Deep emerald obsidian backdrop with matching arch doorway motif */}
      <div className="pointer-events-none hidden dark:block absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_18%_20%,_rgba(24,68,51,0.42)_0%,_rgba(10,26,20,0)_65%),radial-gradient(ellipse_60%_75%_at_76%_62%,_rgba(32,84,63,0.48)_0%,_rgba(10,26,20,0)_70%),linear-gradient(180deg,_#08130F_0%,_#0A1A14_55%,_#0D2119_100%)]" />
        {/* Concentric Emerald Arches mirroring the light-mode hero */}
        <div className="hidden sm:block absolute bottom-0 right-[-8%] md:right-[3%] lg:right-[6%] w-[360px] h-[340px] md:w-[440px] md:h-[420px] lg:w-[500px] lg:h-[460px]">
          <div className="absolute inset-0 rounded-t-full bg-gradient-to-b from-[#173B2D]/45 via-[#10291F]/30 to-[#0A1A14]/0 border-t border-x border-[#7BA895]/20 shadow-[0_0_80px_rgba(226,189,112,0.06)]" />
          <div className="absolute left-[11%] right-[11%] top-[12%] bottom-0 rounded-t-full bg-gradient-to-b from-[#1C4636]/55 via-[#122E23]/45 to-[#0A1A14]/0 border-t border-x border-[#E2BD70]/18" />
          <div className="absolute left-[22%] right-[22%] top-[24%] bottom-0 rounded-t-full bg-gradient-to-b from-[#194032] via-[#112B21] to-[#0A1A14] border-t border-x border-[#E2BD70]/35 shadow-[inset_0_12px_36px_rgba(226,189,112,0.08)]">
            <span className="absolute right-[18%] top-[44%] w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-[#E2BD70] shadow-[0_0_24px_rgba(226,189,112,0.75)]" />
          </div>
          {/* Soft golden horizon glow */}
          <div className="absolute bottom-[10%] left-[-8%] right-[-8%] h-px bg-gradient-to-r from-transparent via-[#E2BD70]/80 to-transparent shadow-[0_0_28px_8px_rgba(226,189,112,0.28)]" />
        </div>
        {/* Foreground sweeping emerald hill */}
        <div className="hidden sm:block absolute -bottom-24 right-[-10%] w-[72%] h-[160px] rounded-t-[100%] bg-gradient-to-t from-[#08130F] via-[#0F261D] to-[#1D4636]/75 border-t border-[#E2BD70]/25" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#E8E0C9] border border-[#3B4929]/15 text-[#3B4929] dark:bg-[#132A22] dark:border-[#7BA895]/30 dark:text-[#E2BD70] text-xs font-semibold tracking-wider uppercase"
            >
              <span className="w-2 h-2 rounded-full bg-[#51603D] dark:bg-[#E2BD70] animate-pulse" />
              Technology That Moves Businesses Forward
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: shouldReduceMotion ? 0 : 0.05 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#3B4929] dark:text-[#F4F2EA] leading-[1.08]"
            >
              Building Digital Experiences That Drive{" "}
              <span className="text-[#51603D] dark:text-[#E2BD70] relative inline-block">
                Growth.
                <svg
                  className="absolute -bottom-2 left-0 w-full h-2.5 text-[#8D9B6D]/60 dark:text-[#E2BD70]/55"
                  viewBox="0 0 200 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 9.5C50 3.5 150 3.5 198 9.5"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: shouldReduceMotion ? 0 : 0.1 }}
              className="text-lg sm:text-xl text-[#3B4929]/80 dark:text-[#9AB2A7] max-w-2xl leading-relaxed"
            >
              We design and build fast, mobile-first websites, booking portals,
              and custom web tools that turn visitors into customers.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: shouldReduceMotion ? 0 : 0.15 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-[#3B4929] text-[#E8E0C9] border border-[#3B4929] font-semibold text-base whitespace-nowrap cursor-pointer shadow-[0_3px_0_#243D27,0_8px_18px_rgba(36,61,39,0.2)] hover:bg-[#51603D] hover:-translate-y-0.5 hover:shadow-[0_4px_0_#243D27,0_12px_24px_rgba(36,61,39,0.25)] active:translate-y-[1px] active:shadow-[0_1px_0_#243D27,0_3px_8px_rgba(36,61,39,0.18)] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:border-[#E2BD70] dark:shadow-[0_3px_0_#B48F43,0_10px_24px_rgba(226,189,112,0.22)] dark:hover:bg-[#ECCD89] dark:hover:shadow-[0_4px_0_#B48F43,0_14px_28px_rgba(226,189,112,0.3)] dark:active:shadow-[0_1px_0_#B48F43,0_4px_10px_rgba(226,189,112,0.2)] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B4929]/50 dark:focus-visible:ring-[#E2BD70]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EB] dark:focus-visible:ring-offset-[#0A1A14]"
              >
                Get a Free Consultation
              </button>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("work");
                }}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-[#F7F4EB] text-[#3B4929] border border-[#3B4929]/35 font-semibold text-base whitespace-nowrap cursor-pointer shadow-[0_3px_0_rgba(59,73,41,0.22),0_6px_14px_rgba(36,61,39,0.08)] hover:bg-[#E8E0C9] hover:border-[#3B4929]/50 hover:-translate-y-0.5 hover:shadow-[0_4px_0_rgba(59,73,41,0.28),0_10px_20px_rgba(36,61,39,0.12)] active:translate-y-[1px] active:shadow-[0_1px_0_rgba(59,73,41,0.2),0_2px_6px_rgba(36,61,39,0.08)] dark:bg-[#11261E] dark:text-[#F4F2EA] dark:border-[#7BA895]/35 dark:shadow-[0_3px_0_rgba(0,0,0,0.45),0_6px_18px_rgba(0,0,0,0.3)] dark:hover:bg-[#173328] dark:hover:border-[#E2BD70]/55 dark:hover:shadow-[0_4px_0_rgba(0,0,0,0.5),0_10px_22px_rgba(0,0,0,0.35)] dark:active:shadow-[0_1px_0_rgba(0,0,0,0.4),0_2px_8px_rgba(0,0,0,0.25)] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B4929]/50 dark:focus-visible:ring-[#E2BD70]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EB] dark:focus-visible:ring-offset-[#0A1A14]"
              >
                Explore Our Work
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
