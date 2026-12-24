"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  MessageSquare,
} from "lucide-react";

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
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-offwhite/85 via-offwhite/65 to-offwhite/40 md:bg-gradient-to-r md:from-offwhite/90 md:via-offwhite/55 md:to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-beige border border-forest/15 text-forest text-xs font-semibold tracking-wider uppercase"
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
              From powerful websites to innovative digital solutions, Aamakya
              Technologies helps businesses transform ideas into meaningful
              digital experiences.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-[600px] pt-2"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-forest text-beige font-semibold text-base whitespace-nowrap hover:bg-moss transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50 focus-visible:ring-offset-2 focus-visible:ring-offset-offwhite"
              >
                Let&apos;s Work Together
                <ArrowUpRight className="w-5 h-5 shrink-0" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-beige/70 text-forest border border-forest/20 font-semibold text-base whitespace-nowrap hover:bg-beige hover:border-forest/40 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50 focus-visible:ring-offset-2 focus-visible:ring-offset-offwhite"
              >
                Explore Our Services
                <ArrowRight className="w-5 h-5 shrink-0" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-moss text-beige font-semibold text-base whitespace-nowrap hover:bg-forest transition-all duration-300 shadow-sm hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-moss/60 focus-visible:ring-offset-2 focus-visible:ring-offset-offwhite"
              >
                Get a Free Consultation
                <MessageSquare className="w-4 h-4 shrink-0" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-offwhite/85 text-forest border border-forest/25 font-semibold text-base whitespace-nowrap hover:bg-beige hover:border-forest/45 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50 focus-visible:ring-offset-2 focus-visible:ring-offset-offwhite"
              >
                Explore Our Work
                <Briefcase className="w-4 h-4 shrink-0" />
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
