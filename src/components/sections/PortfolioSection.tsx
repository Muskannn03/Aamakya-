"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseMedical,
  Building2,
  Factory,
} from "lucide-react";
import { openEnquiryModal } from "@/components/EnquiryModal";
import CaseStudyModal from "@/components/CaseStudyModal";
import { triggerRouteTransition } from "@/components/RouteTransition";
import { projects, type ProjectItem } from "@/data/projects";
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

function ProjectCategoryIcon({ type }: { type: ProjectItem["categoryIcon"] }) {
  if (type === "factory") {
    return <Factory className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
  if (type === "medical") {
    return <BriefcaseMedical className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
  return <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
}

export default function PortfolioSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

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

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 24, scale: 0.98 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.01 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.08,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              className="group flex flex-col justify-between rounded-2xl bg-[#FAF8F4] dark:bg-[#11261E] border border-[#E2DCD0] dark:border-[#244739] hover:border-[#D9AD45]/65 dark:hover:border-[#E2BD70]/65 overflow-hidden shadow-[0_12px_32px_rgba(36,61,39,0.08)] dark:shadow-[0_20px_48px_rgba(0,0,0,0.45)] hover:shadow-[0_22px_48px_rgba(36,61,39,0.16)] transition-all duration-300"
            >
              <div>
                {/* Full-bleed Screenshot Preview */}
                <div className="relative w-full overflow-hidden border-b border-[#E5DFD3] dark:border-[#244739]">
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={project.name}
                      width={project.imageWidth ?? 1600}
                      height={project.imageHeight ?? 900}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 pb-4">
                  {/* Category Icon + Label */}
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#58675B] dark:text-[#E2BD70]">
                    <ProjectCategoryIcon type={project.categoryIcon} />
                    <span>{project.category}</span>
                  </div>

                  {/* Compact Service Tag Pills */}
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#ECE8DF] dark:bg-[#173328] text-[#354438] dark:text-[#DCEAE4] border border-[#DBD5C8] dark:border-[#2C5A48]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-heading text-xl font-bold text-[#1B2B20] dark:text-[#F4F2EA] mt-3.5 leading-snug">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-[#4E5E52] dark:text-[#9AB2A7] leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Highlight Strip + Action Row */}
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 space-y-4">
                <div className="inline-flex max-w-full items-center px-3 py-1.5 rounded-lg bg-[#ECE8DF]/85 dark:bg-[#173328] border border-[#DFD8C9] dark:border-[#2C5A48] text-[11.5px] font-medium text-[#2A3B2E] dark:text-[#E2BD70] leading-snug">
                  <span>{project.highlight}</span>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={getSafeExternalUrl(project.href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (
                        e.metaKey ||
                        e.ctrlKey ||
                        e.shiftKey ||
                        e.altKey ||
                        e.button !== 0 ||
                        shouldReduceMotion
                      ) {
                        return;
                      }
                      const safeUrl = getSafeExternalUrl(project.href);
                      if (safeUrl === "#") return;
                      e.preventDefault();
                      triggerRouteTransition(safeUrl, project.name, {
                        eyebrow: "Opening Live Site",
                        external: true,
                        durationMs: 1300,
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#1F3A26] text-[#F4F2EA] hover:bg-[#31543A] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:hover:bg-[#ECCD89] text-xs sm:text-[13px] font-semibold transition-colors shadow-sm"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs sm:text-[13px] font-semibold text-[#233628] dark:text-[#DCEAE4] hover:text-[#536747] dark:hover:text-[#E2BD70] transition-colors cursor-pointer"
                  >
                    View Case Study
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
