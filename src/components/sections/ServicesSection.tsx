"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FEATURED_SERVICES } from "@/data/services";
import ServiceCardGrid from "@/components/ServiceCardGrid";
import { TransitionLink } from "@/components/RouteTransition";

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
            viewport={{ once: true, amount: 0.01 }}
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

        {/* 6 Core Services Grid */}
        <ServiceCardGrid items={FEATURED_SERVICES} />

        {/* Explore More Services CTA */}
        <div className="mt-12 flex justify-center">
          <TransitionLink
            href="/services"
            label="Explore More Services"
            className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#243D27] text-[#F3EBDD] border border-[#243D27] font-semibold text-base whitespace-nowrap shadow-[0_3px_0_#162618,0_10px_24px_rgba(36,61,39,0.22)] hover:bg-[#3B5237] hover:-translate-y-0.5 hover:shadow-[0_4px_0_#162618,0_14px_28px_rgba(36,61,39,0.28)] active:translate-y-[1px] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:border-[#E2BD70] dark:shadow-[0_3px_0_#B48F43,0_10px_26px_rgba(226,189,112,0.22)] dark:hover:bg-[#ECCD89] dark:hover:shadow-[0_4px_0_#B48F43,0_14px_30px_rgba(226,189,112,0.3)] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B4929]/50 dark:focus-visible:ring-[#E2BD70]/60 focus-visible:ring-offset-2"
          >
            <span>Explore More Services</span>
            <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
