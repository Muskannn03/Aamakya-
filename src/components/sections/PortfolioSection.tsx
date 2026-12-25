"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { openEnquiryModal } from "@/components/EnquiryModal";
import { projects } from "@/data/projects";
import { LeafMotif, GeoSquaresMotif } from "@/components/BrandMotifs";

function getSafeExternalUrl(raw: string): string {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
  } catch {
    // Fall through to safe anchor
  }
  return "#";
}

export default function PortfolioSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="work"
      className="scroll-mt-20 relative py-12 lg:py-16 bg-beige/40 dark:bg-[#0A1A14]/70 border-y border-forest/10 dark:border-[#7BA895]/18 overflow-hidden"
    >
      <LeafMotif className="absolute top-6 right-4 lg:top-12 lg:right-56 w-16 h-16 lg:w-24 lg:h-24 opacity-20 lg:opacity-30 rotate-12 z-0" />
      <GeoSquaresMotif className="absolute bottom-4 left-2 lg:bottom-6 lg:left-8 w-20 h-16 lg:w-32 lg:h-28 opacity-20 lg:opacity-35 z-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#D9AD45]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-forest">
                Our Work
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-forest leading-[1.12]">
              Some of Our Work
            </h2>
            <p className="mt-4 text-base text-forest/75 leading-relaxed">
              Real-world digital platforms we have designed and delivered for
              businesses and professionals.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openEnquiryModal()}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-moss transition-colors shrink-0 cursor-pointer"
          >
            Discuss Your Project
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 24, scale: 0.97 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.01 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.08,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -8 }}
              whileTap={shouldReduceMotion ? undefined : { y: -6 }}
              className="group flex flex-col justify-between rounded-2xl bg-[#FAF7F0] dark:bg-[#11261E] border border-[#9BA889]/45 dark:border-[#244739] hover:border-[#D9AD45]/70 active:border-[#D9AD45]/70 dark:hover:border-[#E2BD70]/65 dark:active:border-[#E2BD70]/65 overflow-hidden shadow-[0_16px_36px_rgba(36,61,39,0.1)] dark:shadow-[0_20px_48px_rgba(0,0,0,0.45)] hover:shadow-[0_26px_54px_rgba(36,61,39,0.2)] active:shadow-[0_26px_54px_rgba(36,61,39,0.2)] transition-all duration-400"
            >
              <div>
                <div className="relative w-full overflow-hidden border-b border-forest/10">
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={project.name}
                      width={project.imageWidth ?? 1600}
                      height={project.imageHeight ?? 900}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-auto block scale-[1.02] transition-transform duration-500 group-hover:scale-105 group-active:scale-105"
                    />
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-moss dark:text-[#E2BD70]">
                    {project.category}
                  </p>
                  <h3 className="font-heading text-xl font-bold text-[#243D27] dark:text-[#F4F2EA] mt-1.5">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-forest/80 dark:text-[#9AB2A7] leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-1">
                <a
                  href={getSafeExternalUrl(project.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full py-3 px-5 rounded-2xl bg-[#243D27] text-[#F3EBDD] dark:bg-[#1B3A2E] dark:text-[#E2BD70] dark:border dark:border-[#2C5A48] text-sm font-semibold hover:bg-[#536747] active:bg-[#536747] dark:hover:bg-[#E2BD70] dark:hover:text-[#0A1A14] dark:active:bg-[#E2BD70] dark:active:text-[#0A1A14] transition-colors shadow-sm"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-active:translate-x-0.5 group-active:-translate-y-0.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
