"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Leaf } from "lucide-react";
import {
  BotanicalBranch,
  DeliverIllustration,
  DesignIllustration,
  DevelopIllustration,
  DiscoverIllustration,
  ProcessConnector,
} from "@/components/ProcessIllustrations";

const steps = [
  {
    number: "01",
    phase: "PHASE 01 • RESEARCH",
    title: "Discover",
    description:
      "We dive deep to understand your requirements, business goals, and target audience.",
    deliverables: "User Research • Strategy • Competitive Analysis",
    Illustration: DiscoverIllustration,
  },
  {
    number: "02",
    phase: "PHASE 02 • UI/UX & IDENTITY",
    title: "Design",
    description:
      "Crafting a strategic, intuitive, and visually breathtaking user experience.",
    deliverables: "Wireframes • Visual Systems • Prototypes",
    Illustration: DesignIllustration,
  },
  {
    number: "03",
    phase: "PHASE 03 • ENGINEERING",
    title: "Develop",
    description:
      "Building responsive, functional, secure, and highly scalable digital solutions.",
    deliverables: "Clean Code • Performance • Full-Stack Build",
    Illustration: DevelopIllustration,
  },
  {
    number: "04",
    phase: "PHASE 04 • LAUNCH & GROW",
    title: "Deliver",
    description:
      "Rigorous testing, smooth deployment, and ongoing support to ensure lasting success.",
    deliverables: "QA Testing • Deployment • Continuous Support",
    Illustration: DeliverIllustration,
  },
];

export default function ProcessSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState<string | null>(null);

  return (
    <section
      id="process"
      className="scroll-mt-20 relative py-14 lg:py-20 bg-[#FAF7F0] overflow-hidden"
    >
      {/* Subtle botanical background branches (shown on phone and desktop) */}
      <BotanicalBranch className="absolute -bottom-8 -left-6 sm:-bottom-10 sm:-left-8 w-28 sm:w-44 lg:w-56 h-auto opacity-55 sm:opacity-75 z-0" />
      <BotanicalBranch className="absolute top-6 -right-6 sm:top-10 sm:-right-10 w-28 sm:w-44 lg:w-56 h-auto opacity-50 sm:opacity-70 scale-x-[-1] rotate-6 z-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <span className="w-10 sm:w-12 h-[1px] bg-[#C9A66B]/80" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/90 border border-[#9BA889]/35 shadow-[0_4px_14px_rgba(36,61,39,0.08)]">
              <Leaf className="w-3.5 h-3.5 text-[#536747]" aria-hidden="true" />
              <span className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-[#243D27]">
                Our Process
              </span>
            </span>
            <span className="w-10 sm:w-12 h-[1px] bg-[#C9A66B]/80" aria-hidden="true" />
          </div>

          <h2 className="font-tagline text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#1B3322] leading-[1.08]">
            Our 4-Step Process
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-[#243D27]/75 max-w-xl mx-auto leading-relaxed">
            How we turn your vision into impact, from initial concept to launch
            and beyond.
          </p>
        </motion.div>

        {/* 4 Arched Process Cards */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7 relative">
          {steps.map((step, index) => {
            const Illustration = step.Illustration;
            const isActive = activeStep === step.number;
            return (
              <div key={step.number} className="relative flex flex-col">
                {/* Curved dashed golden connector to next card (desktop) */}
                {index < steps.length - 1 && (
                  <ProcessConnector className="hidden lg:block absolute top-[44px] -right-[42px] w-[58px] h-auto z-20" />
                )}

                <motion.article
                  data-active={isActive}
                  onClick={() =>
                    setActiveStep((prev) =>
                      prev === step.number ? null : step.number
                    )
                  }
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 22 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.45,
                    delay: shouldReduceMotion ? 0 : index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  animate={
                    !shouldReduceMotion && isActive ? { y: -5 } : { y: 0 }
                  }
                  whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                  whileTap={shouldReduceMotion ? undefined : { y: -5 }}
                  className="group relative h-full overflow-hidden rounded-t-[160px] rounded-b-[26px] bg-[#FFFEFB] border border-[#9BA889]/30 px-5 sm:px-6 pt-8 pb-6 flex flex-col items-center text-center shadow-[0_14px_34px_-12px_rgba(36,61,39,0.12),0_2px_8px_rgba(36,61,39,0.04)] hover:shadow-[0_28px_56px_rgba(36,61,39,0.32),inset_0_1px_2px_rgba(243,235,221,0.22)] active:shadow-[0_28px_56px_rgba(36,61,39,0.32),inset_0_1px_2px_rgba(243,235,221,0.22)] data-[active=true]:shadow-[0_28px_56px_rgba(36,61,39,0.32),inset_0_1px_2px_rgba(243,235,221,0.22)] hover:border-[#D9AD45]/70 active:border-[#D9AD45]/70 data-[active=true]:border-[#D9AD45]/70 transition-all duration-500 cursor-pointer"
                >
                  {/* Smooth matching dark-green hover / tap background */}
                  <span
                    className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-b from-[#2A472D] via-[#243D27] to-[#1B2F1E] opacity-0 group-hover:opacity-100 group-active:opacity-100 group-data-[active=true]:opacity-100 transition-opacity duration-500"
                    aria-hidden="true"
                  />

                  {/* Phase eyebrow pill */}
                  <span className="relative z-10 inline-flex items-center px-3 py-1 rounded-full bg-[#EBF0E6] border border-[#8DA589]/40 text-[10px] font-bold uppercase tracking-[0.09em] text-[#243D27] whitespace-nowrap shadow-[0_2px_6px_rgba(36,61,39,0.05)] group-hover:bg-[#F3EBDD]/15 group-hover:border-[#F3EBDD]/25 group-hover:text-[#F3EBDD] group-active:bg-[#F3EBDD]/15 group-active:border-[#F3EBDD]/25 group-active:text-[#F3EBDD] group-data-[active=true]:bg-[#F3EBDD]/15 group-data-[active=true]:border-[#F3EBDD]/25 group-data-[active=true]:text-[#F3EBDD] transition-colors duration-500">
                    {step.phase}
                  </span>

                  {/* Step Number Medallion */}
                  <div className="relative z-10 mt-4 w-13 h-13 rounded-full bg-[#1B3322] text-[#F7F4EB] border-2 border-[#C8A458] ring-2 ring-[#C8A458]/20 flex items-center justify-center font-tagline text-xl font-bold shadow-[0_6px_14px_rgba(27,51,34,0.22)] group-hover:bg-[#F3EBDD] group-hover:text-[#243D27] group-hover:border-[#D9AD45] group-hover:scale-105 group-active:bg-[#F3EBDD] group-active:text-[#243D27] group-active:border-[#D9AD45] group-active:scale-105 group-data-[active=true]:bg-[#F3EBDD] group-data-[active=true]:text-[#243D27] group-data-[active=true]:border-[#D9AD45] group-data-[active=true]:scale-105 transition-all duration-300">
                    {step.number}
                  </div>

                  {/* Custom Illustration */}
                  <div className="relative z-10 mt-3 w-full max-w-[210px] aspect-[220/155] flex items-center justify-center">
                    <Illustration className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03] group-active:scale-[1.03] group-data-[active=true]:scale-[1.03]" />
                  </div>

                  {/* Title & Copy */}
                  <h3 className="relative z-10 mt-2 font-tagline text-2xl sm:text-[26px] font-bold text-[#1B3322] group-hover:text-[#F3EBDD] group-active:text-[#F3EBDD] group-data-[active=true]:text-[#F3EBDD] tracking-tight leading-tight transition-colors duration-500">
                    {step.title}
                  </h3>
                  <p className="relative z-10 mt-2.5 text-[13px] sm:text-sm text-[#243D27]/78 group-hover:text-[#F3EBDD]/85 group-active:text-[#F3EBDD]/85 group-data-[active=true]:text-[#F3EBDD]/85 leading-relaxed max-w-[240px] transition-colors duration-500">
                    {step.description}
                  </p>

                  {/* Deliverables Pill */}
                  <div className="relative z-10 mt-auto pt-5 w-full flex flex-col items-center gap-3">
                    <span className="inline-block px-3.5 py-1.5 rounded-2xl bg-[#F1EBD9] border border-[#C9A66B]/30 text-[10.5px] font-semibold text-[#243D27]/90 leading-snug group-hover:bg-[#F3EBDD]/15 group-hover:border-[#D9AD45]/45 group-hover:text-[#F3EBDD] group-active:bg-[#F3EBDD]/15 group-active:border-[#D9AD45]/45 group-active:text-[#F3EBDD] group-data-[active=true]:bg-[#F3EBDD]/15 group-data-[active=true]:border-[#D9AD45]/45 group-data-[active=true]:text-[#F3EBDD] transition-colors duration-500">
                      {step.deliverables}
                    </span>
                    {/* Subtle Gold Dot Accent */}
                    <span
                      className="w-2 h-2 rounded-full bg-[#D9AD45]/80 group-hover:bg-[#D9AD45] group-hover:scale-125 group-active:bg-[#D9AD45] group-active:scale-125 group-data-[active=true]:bg-[#D9AD45] group-data-[active=true]:scale-125 transition-all duration-300"
                      aria-hidden="true"
                    />
                  </div>
                </motion.article>

                {/* Subtle vertical golden connector between stacked cards on mobile */}
                {index < steps.length - 1 && (
                  <div
                    className="sm:hidden flex flex-col items-center my-1"
                    aria-hidden="true"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A66B]" />
                    <span className="h-5 border-l-2 border-dashed border-[#C9A66B]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A66B]/80" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
