"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { openEnquiryModal } from "@/components/EnquiryModal";
import { DotGridMotif, OrbitDotMotif } from "@/components/BrandMotifs";

export default function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="scroll-mt-20 relative py-8 lg:py-10 bg-beige/45 border-y border-forest/10 overflow-hidden"
    >
      {/* Subtle Background Brand Motifs */}
      <DotGridMotif className="absolute top-4 right-4 w-20 h-14 md:w-28 md:h-20 opacity-35 md:opacity-45 z-0" />
      <OrbitDotMotif className="hidden lg:block absolute bottom-6 left-6 w-36 h-28 opacity-40 z-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-[2px] bg-[#D9AD45]" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-forest">
              About Us
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-forest leading-[1.12]">
            Technology With Purpose. Innovation With Impact.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-forest/80 leading-relaxed">
            We combine creativity, technology, and strategy to build digital
            solutions that simplify operations and drive business growth.
          </p>
        </motion.div>

        {/* Architectural Bento Layout with Logo Arch Motifs */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 [perspective:1200px]">
          {/* 01 - Who We Are (Featured Dark Forest Block with Aamakya Arch) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
            style={{ transformStyle: "preserve-3d" }}
            whileHover={shouldReduceMotion ? undefined : { y: -8, rotateX: 4, rotateY: -4 }}
            whileTap={shouldReduceMotion ? undefined : { y: -6, rotateX: 3, rotateY: -3 }}
            className="lg:col-span-7 relative p-8 sm:p-10 rounded-[28px_56px_28px_56px] bg-gradient-to-br from-[#2A472D] via-[#243D27] to-[#1B2F1E] dark:from-[#16382B] dark:via-[#112B21] dark:to-[#0C1F18] text-[#E8E0C9] overflow-hidden flex flex-col justify-between min-h-[250px] shadow-[0_20px_44px_rgba(36,61,39,0.24),inset_0_1px_1px_rgba(243,235,221,0.2)] hover:shadow-[0_28px_60px_rgba(36,61,39,0.34),inset_0_1px_2px_rgba(243,235,221,0.28)] active:shadow-[0_28px_60px_rgba(36,61,39,0.34),inset_0_1px_2px_rgba(243,235,221,0.28)] border border-[#8D9B6D]/30 dark:border-[#2C5A48]/70 transition-shadow duration-500"
          >
            <div className="absolute inset-0 bg-tech-grid-light opacity-25 pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-[#D9AD45]">
                01 / Identity
              </span>
              <span className="w-8 h-[1px] bg-sage/60" />
            </div>
            <div className="relative z-10 mt-6">
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F3EBDD]">
                Who We Are
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#E8E0C9]/85 leading-relaxed max-w-xl">
                Founded by <strong className="text-[#F3EBDD] font-semibold">Muskan Kapri &amp; Aman Yadav</strong>, Aamakya Technologies is a dedicated team of engineers, designers, and strategists crafting reliable digital products for modern businesses.
              </p>
            </div>
          </motion.div>

          {/* 02 - Our Mission (Editorial Off-White with Arch Badge) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: shouldReduceMotion ? 0 : 0.08 }}
            style={{ transformStyle: "preserve-3d" }}
            whileHover={shouldReduceMotion ? undefined : { y: -8, rotateX: 4, rotateY: 4 }}
            whileTap={shouldReduceMotion ? undefined : { y: -6, rotateX: 3, rotateY: 3 }}
            className="lg:col-span-5 relative p-8 sm:p-10 rounded-[56px_28px_56px_28px] bg-gradient-to-br from-[#FAF7F0] via-[#F7F4EB] to-[#EBE3D1] dark:from-[#132B22] dark:via-[#10241C] dark:to-[#0D1E17] border border-forest/15 dark:border-[#244739] border-l-4 border-l-moss dark:border-l-[#E2BD70] flex flex-col justify-between min-h-[250px] shadow-[0_18px_38px_rgba(36,61,39,0.12),inset_0_1px_1px_rgba(255,255,255,0.85)] dark:shadow-[0_18px_38px_rgba(0,0,0,0.4)] hover:shadow-[0_28px_56px_rgba(36,61,39,0.22)] active:shadow-[0_28px_56px_rgba(36,61,39,0.22)] transition-shadow duration-500"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-moss">
                02 / Purpose
              </span>
              <div className="w-7 h-9 rounded-t-full bg-[#3B4929] dark:bg-[#2B4B31] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D9AD45] translate-x-1" />
              </div>
            </div>
            <div className="mt-6">
              <h3 className="font-heading text-2xl font-bold text-forest">
                Our Mission
              </h3>
              <p className="mt-3 text-sm sm:text-base text-forest/80 leading-relaxed">
                To empower organizations with scalable technology, intuitive
                design, and strategic digital solutions that simplify operations
                and accelerate growth.
              </p>
            </div>
          </motion.div>

          {/* 03 - Our Vision (Warm Beige Minimal Block with Arch Badge) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: shouldReduceMotion ? 0 : 0.14 }}
            style={{ transformStyle: "preserve-3d" }}
            whileHover={shouldReduceMotion ? undefined : { y: -8, rotateX: 4, rotateY: -4 }}
            whileTap={shouldReduceMotion ? undefined : { y: -6, rotateX: 3, rotateY: -3 }}
            className="lg:col-span-5 relative p-8 sm:p-10 rounded-[28px_56px_28px_56px] bg-gradient-to-br from-[#F3EBDD] via-[#E8E0C9] to-[#DDD2B8] dark:from-[#173328] dark:via-[#132A21] dark:to-[#0F221A] border border-forest/15 dark:border-[#244739] flex flex-col justify-between min-h-[240px] shadow-[0_18px_38px_rgba(36,61,39,0.12),inset_0_1px_1px_rgba(255,255,255,0.75)] dark:shadow-[0_18px_38px_rgba(0,0,0,0.4)] hover:shadow-[0_28px_56px_rgba(36,61,39,0.22)] active:shadow-[0_28px_56px_rgba(36,61,39,0.22)] transition-shadow duration-500"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-moss">
                03 / Direction
              </span>
              <div className="w-7 h-9 rounded-t-full border-2 border-forest/40 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D9AD45] translate-x-1" />
              </div>
            </div>
            <div className="mt-6">
              <h3 className="font-heading text-2xl font-bold text-forest">
                Our Vision
              </h3>
              <p className="mt-3 text-sm sm:text-base text-forest/80 leading-relaxed">
                To be a trusted technology partner recognized for engineering
                excellence, transparent collaboration, and measurable business
                impact.
              </p>
            </div>
          </motion.div>

          {/* 04 - Why Choose Aamakya (Halftone Moss Feature Block with Arch Accent) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: shouldReduceMotion ? 0 : 0.2 }}
            style={{ transformStyle: "preserve-3d" }}
            whileHover={shouldReduceMotion ? undefined : { y: -8, rotateX: 4, rotateY: 4 }}
            whileTap={shouldReduceMotion ? undefined : { y: -6, rotateX: 3, rotateY: 3 }}
            className="lg:col-span-7 relative p-8 sm:p-10 rounded-[56px_28px_56px_28px] bg-gradient-to-br from-[#5C6F49] via-[#51603D] to-[#3F4C2F] dark:from-[#194032] dark:via-[#143327] dark:to-[#0F261D] text-[#E8E0C9] flex flex-col justify-between min-h-[240px] shadow-[0_20px_44px_rgba(36,61,39,0.22),inset_0_1px_1px_rgba(243,235,221,0.2)] hover:shadow-[0_28px_60px_rgba(36,61,39,0.32)] active:shadow-[0_28px_60px_rgba(36,61,39,0.32)] dark:border dark:border-[#2C5A48]/70 overflow-hidden transition-shadow duration-500"
          >
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-[#E8E0C9]/80">
                04 / Advantage
              </span>
              <button
                type="button"
                onClick={openEnquiryModal}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F3EBDD] hover:text-[#D9AD45] active:text-[#D9AD45] transition-colors cursor-pointer"
              >
                Work With Us
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
            <div className="relative z-10 mt-6">
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F3EBDD]">
                Why Choose Aamakya
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#E8E0C9]/85 leading-relaxed max-w-xl">
                We combine clean architecture with business-first
                thinking—delivering tailored solutions without unnecessary
                complexity.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
