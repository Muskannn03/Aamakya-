"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-offwhite">
      {/* Custom Hero Background Image */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Aamakya Technologies Hero Background"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center md:object-right pointer-events-none"
      />
      {/* Subtle readability gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-offwhite/85 via-offwhite/65 to-offwhite/40 md:bg-gradient-to-r md:from-offwhite/90 md:via-offwhite/55 md:to-transparent dark:from-[#08130F]/94 dark:via-[#0A1A14]/82 dark:to-[#0A1A14]/45 md:dark:from-[#08130F]/94 md:dark:via-[#0A1A14]/76 md:dark:to-[#0F291F]/28" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-beige border border-forest/15 dark:bg-[#132A22] dark:border-[#7BA895]/30 dark:text-[#E2BD70] text-forest text-xs font-semibold tracking-wider uppercase"
            >
              <span className="w-2 h-2 rounded-full bg-moss animate-pulse" />
              Technology That Moves Businesses Forward
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.1 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-forest leading-[1.08]"
            >
              Building Digital Experiences That Drive{" "}
              <span className="text-moss relative inline-block">
                Growth.
                <svg
                  className="absolute -bottom-2 left-0 w-full h-2.5 text-sage/60"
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
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.2 }}
              className="text-lg sm:text-xl text-forest/80 max-w-2xl leading-relaxed"
            >
              We design and build fast, mobile-first websites, booking portals,
              and custom web tools that turn visitors into customers.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-[#243D27] text-[#F3EBDD] border border-[#243D27] font-semibold text-base whitespace-nowrap cursor-pointer shadow-[0_3px_0_#162618,0_8px_18px_rgba(36,61,39,0.2)] hover:bg-[#3B5237] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:border-[#E2BD70] dark:shadow-[0_3px_0_#B48F43,0_10px_24px_rgba(226,189,112,0.22)] dark:hover:bg-[#ECCD89] dark:hover:shadow-[0_4px_0_#B48F43,0_14px_28px_rgba(226,189,112,0.28)] hover:-translate-y-0.5 hover:shadow-[0_4px_0_#162618,0_12px_24px_rgba(36,61,39,0.25)] active:translate-y-[1px] active:shadow-[0_1px_0_#162618,0_3px_8px_rgba(36,61,39,0.18)] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50 focus-visible:ring-offset-2 focus-visible:ring-offset-offwhite"
              >
                Get a Free Consultation
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-offwhite text-forest border border-forest/35 font-semibold text-base whitespace-nowrap cursor-pointer shadow-[0_3px_0_rgba(59,73,41,0.22),0_6px_14px_rgba(36,61,39,0.08)] dark:bg-[#11261E] dark:text-[#F4F2EA] dark:border-[#7BA895]/35 dark:shadow-[0_3px_0_rgba(0,0,0,0.45),0_6px_18px_rgba(0,0,0,0.3)] dark:hover:bg-[#173328] dark:hover:border-[#E2BD70]/50 hover:bg-beige hover:border-forest/50 hover:-translate-y-0.5 hover:shadow-[0_4px_0_rgba(59,73,41,0.28),0_10px_20px_rgba(36,61,39,0.12)] active:translate-y-[1px] active:shadow-[0_1px_0_rgba(59,73,41,0.2),0_2px_6px_rgba(36,61,39,0.08)] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50 focus-visible:ring-offset-2 focus-visible:ring-offset-offwhite"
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
