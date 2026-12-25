"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Users,
  Cpu,
  Sliders,
  MessageSquare,
  CheckSquare,
  Headphones,
  ArrowRight,
} from "lucide-react";
import { DotGridMotif } from "@/components/BrandMotifs";

const reasons = [
  {
    number: "01",
    icon: Users,
    title: "Client-First Approach",
    description:
      "Every decision starts with your business objectives, ensuring technology serves your real-world goals.",
  },
  {
    number: "02",
    icon: Cpu,
    title: "Modern Technology",
    description:
      "We build with proven, modern frameworks and clean architecture for speed, reliability, and longevity.",
  },
  {
    number: "03",
    icon: Sliders,
    title: "Customized Solutions",
    description:
      "No one-size-fits-all templates. Every product is tailored to your brand identity and operational needs.",
  },
  {
    number: "04",
    icon: MessageSquare,
    title: "Transparent Communication",
    description:
      "Clear timelines, regular progress updates, and direct collaboration from discovery to launch.",
  },
  {
    number: "05",
    icon: CheckSquare,
    title: "Quality-Driven Development",
    description:
      "Rigorous testing, responsive precision, and attention to detail across every screen and interaction.",
  },
  {
    number: "06",
    icon: Headphones,
    title: "Reliable Support",
    description:
      "Long-term partnership with dependable maintenance, security updates, and ongoing technical assistance.",
  },
];

export default function WhyChooseUsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const handleSelect = (newIndex: number) => {
    if (newIndex === activeIndex) return;
    setActiveIndex(newIndex);
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIndex = (index + 1) % reasons.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIndex = (index - 1 + reasons.length) % reasons.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = reasons.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      handleSelect(nextIndex);
      document.getElementById(`why-tab-${nextIndex}`)?.focus();
    }
  };

  const active = reasons[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section
      id="why-us"
      className="scroll-mt-20 py-8 lg:py-10 bg-[#51603D] dark:bg-[#0D211A] text-[#E8E0C9] relative overflow-hidden transition-colors duration-300"
    >
      <div className="absolute inset-0 bg-tech-grid-light opacity-30 pointer-events-none" />
      <DotGridMotif className="absolute top-6 right-4 lg:top-14 lg:right-52 w-20 h-14 lg:w-28 lg:h-20 opacity-15 lg:opacity-25 brightness-200 z-0" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-[2px] bg-[#D9AD45]" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#F3EBDD]">
              Why Choose Us
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F3EBDD] leading-[1.12]">
            Why Businesses Choose Aamakya
          </h2>
        </motion.div>

        {/* Two-Column Dynamic Card Morphing Layout */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: 6 Benefits List */}
          <div
            role="tablist"
            aria-label="Reasons to choose Aamakya"
            aria-orientation="vertical"
            className="lg:col-span-5 divide-y divide-beige/15 border-y border-beige/15"
          >
            {reasons.map((reason, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={reason.number}
                  id={`why-tab-${index}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls="why-tabpanel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => handleSelect(index)}
                  onMouseEnter={() => handleSelect(index)}
                  onFocus={() => handleSelect(index)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`w-full text-left py-4 px-4 flex items-center justify-between gap-4 transition-all duration-300 cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9AD45] ${isActive
                    ? "bg-[#F3EBDD] text-[#243D27] dark:bg-[#173328] dark:text-[#F4F2EA] dark:border dark:border-[#E2BD70]/45 shadow-md"
                    : "text-[#F3EBDD] hover:bg-[#3B4929]/35 dark:hover:bg-[#122920]"
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs font-bold tracking-widest transition-colors ${isActive ? "text-[#536747] dark:text-[#D9AD45]" : "text-[#D9AD45]"
                        }`}
                    >
                      {reason.number}
                    </span>
                    <span className="text-base sm:text-lg font-bold">
                      {reason.title}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-300 ${isActive
                      ? "translate-x-0 text-[#243D27] dark:text-[#EFE9DA] opacity-100"
                      : "-translate-x-2 opacity-0"
                      }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Main Large Cream Card (stays mounted, no blink) */}
          <div
            id="why-tabpanel"
            role="tabpanel"
            aria-labelledby={`why-tab-${activeIndex}`}
            className="lg:col-span-7"
          >
            <div className="relative w-full min-h-[280px] sm:min-h-[300px] rounded-[32px_64px_32px_64px] bg-[#F3EBDD] dark:bg-[#11261E] text-[#243D27] dark:text-[#F4F2EA] border border-[#9BA889]/50 dark:border-[#244739] p-8 sm:p-10 shadow-[0_28px_60px_rgba(0,0,0,0.28)] flex flex-col justify-between overflow-hidden transition-colors duration-300">
              <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#9BA889]/20 blur-2xl" />
              <div className="pointer-events-none absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#D9AD45] via-[#536747]/40 to-transparent" />

              <div className="relative z-10 flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-[#243D27] dark:bg-[#E2BD70] text-[#F3EBDD] dark:text-[#0A1A14] flex items-center justify-center shadow-md transition-transform duration-300">
                  <ActiveIcon className="w-7 h-7" />
                </div>
                <span className="font-mono text-4xl sm:text-5xl font-extrabold text-[#243D27]/15 dark:text-[#EFE9DA]/15">
                  {active.number}
                </span>
              </div>

              <div className="relative z-10 mt-6">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#243D27] dark:text-[#EFE9DA]">
                  {active.title}
                </h3>
                <p className="mt-3 text-base sm:text-lg text-[#243D27]/90 dark:text-[#EFE9DA]/85 leading-relaxed">
                  {active.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
