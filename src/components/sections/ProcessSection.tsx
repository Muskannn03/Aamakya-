"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import AamakyaArch from "@/components/AamakyaArch";
import { LeafMotif } from "@/components/BrandMotifs";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the client's requirements and business goals.",
    offset: "lg:translate-y-0",
  },
  {
    number: "02",
    title: "Design",
    description: "Create a strategic and visually appealing design.",
    offset: "lg:translate-y-0",
  },
  {
    number: "03",
    title: "Develop",
    description: "Build responsive, functional, and scalable solutions.",
    offset: "lg:translate-y-0",
  },
  {
    number: "04",
    title: "Deliver",
    description: "Test, launch, and provide ongoing support.",
    offset: "lg:translate-y-0",
  },
];

export default function ProcessSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="process" className="scroll-mt-20 relative py-8 lg:py-10 bg-offwhite overflow-hidden">
      <LeafMotif className="hidden lg:block absolute top-10 right-44 w-20 h-20 opacity-25 -rotate-12 z-0" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-[2px] bg-[#D9AD45]" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-forest">
              Our Process
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-forest leading-[1.12]">
            Our 4-Step Process
          </h2>
        </motion.div>

        {/* Arch-Pillar Timeline */}
        <div className="mt-8 lg:mt-10 relative">
          {/* Desktop Connecting Line */}
          <div
            className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-[1.5px] border-t-2 border-dashed border-[#9BA889]/50 z-0"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10 [perspective:1200px]">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 24, scale: 0.96 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={step.offset}
              >
                <motion.div
                  style={{ transformStyle: "preserve-3d" }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -10,
                          rotateX: 5,
                          rotateY: index % 2 === 0 ? -5 : 5,
                        }
                  }
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="group h-full min-h-[270px] rounded-t-full rounded-b-[28px] bg-gradient-to-b from-[#F7F1E5] via-[#F3EBDD] to-[#E5DBC6] hover:from-[#2A472D] hover:via-[#243D27] hover:to-[#1B2F1E] text-[#243D27] hover:text-[#F3EBDD] border border-[#9BA889]/55 hover:border-[#D9AD45]/70 px-7 pt-10 pb-9 flex flex-col items-center text-center justify-between shadow-[0_18px_38px_rgba(36,61,39,0.14),inset_0_2px_2px_rgba(255,255,255,0.85)] hover:shadow-[0_28px_56px_rgba(36,61,39,0.32),inset_0_1px_2px_rgba(243,235,221,0.22)] transition-colors duration-500"
                >
                  {/* Phase Pill */}
                  <span className="px-3.5 py-1 rounded-full bg-[#243D27]/10 group-hover:bg-[#F3EBDD]/15 border border-[#9BA889]/40 font-mono text-[11px] font-bold uppercase tracking-[0.18em] transition-colors duration-300">
                    Phase {step.number}
                  </span>

                  {/* Step Medallion */}
                  <div className="mt-4 w-14 h-14 rounded-full bg-[#243D27] group-hover:bg-[#F3EBDD] text-[#F3EBDD] group-hover:text-[#243D27] border-2 border-[#D9AD45]/70 flex items-center justify-center font-mono text-lg font-extrabold shadow-md transition-colors duration-300">
                    {step.number}
                  </div>

                  <div className="mt-6">
                    <h3 className="font-heading text-2xl font-bold tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm opacity-80 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Subtle Gold Dot Accent */}
                  <span className="mt-5 w-2 h-2 rounded-full bg-[#D9AD45]/70 group-hover:scale-125 transition-transform duration-300" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
