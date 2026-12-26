"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseMedical,
  Building2,
  CheckCircle2,
  Factory,
  X,
} from "lucide-react";
import { openEnquiryModal } from "@/components/EnquiryModal";
import { triggerRouteTransition } from "@/components/RouteTransition";
import type { ProjectItem } from "@/data/projects";

const emptySubscribe = () => () => {};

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

function CategoryIcon({
  type,
  className = "w-3.5 h-3.5",
}: {
  type: ProjectItem["categoryIcon"];
  className?: string;
}) {
  if (type === "factory") return <Factory className={className} aria-hidden="true" />;
  if (type === "medical") return <BriefcaseMedical className={className} aria-hidden="true" />;
  return <Building2 className={className} aria-hidden="true" />;
}

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[105] flex items-center justify-center p-4 sm:p-6 bg-[#040D0A]/75 backdrop-blur-sm overflow-y-auto"
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 14 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl my-auto rounded-3xl bg-[#FAF8F4] dark:bg-[#11261E] border border-[#DFD8C9] dark:border-[#244739] shadow-[0_32px_90px_rgba(0,0,0,0.45)] overflow-hidden"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#1B2F22]/85 text-[#F4F2EA] hover:bg-[#1B2F22] dark:bg-[#0A1A14]/85 dark:border dark:border-[#7BA895]/30 dark:hover:border-[#E2BD70]/60 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Full-bleed Preview Image */}
            {project.image && (
              <div className="relative w-full overflow-hidden border-b border-[#E2DCD0] dark:border-[#244739]">
                <Image
                  src={project.image}
                  alt={project.name}
                  width={project.imageWidth ?? 1600}
                  height={project.imageHeight ?? 900}
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="w-full h-auto block"
                />
              </div>
            )}

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A675D] dark:text-[#E2BD70]">
                  <CategoryIcon type={project.categoryIcon} className="w-3.5 h-3.5" />
                  <span>{project.category}</span>
                </div>
                <h3
                  id="case-study-title"
                  className="font-heading text-2xl sm:text-3xl font-bold text-[#1B2B20] dark:text-[#F4F2EA] mt-1.5"
                >
                  {project.name}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-[11.5px] font-medium bg-[#ECE8DF] dark:bg-[#173328] text-[#354438] dark:text-[#DCEAE4] border border-[#DBD5C8] dark:border-[#2C5A48]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="inline-block px-3.5 py-1.5 rounded-lg bg-[#ECE8DF]/85 dark:bg-[#173328] border border-[#DFD8C9] dark:border-[#2C5A48] text-xs font-medium text-[#2A3B2E] dark:text-[#E2BD70]">
                {project.highlight}
              </div>

              <p className="text-sm sm:text-[15px] text-[#425246] dark:text-[#9AB2A7] leading-relaxed">
                {project.caseStudy.overview}
              </p>

              <div className="space-y-2">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5A675D] dark:text-[#7BA895]">
                  Key Deliverables
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.caseStudy.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#2A3B2E] dark:text-[#DCEAE4]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2D6A4F] dark:text-[#E2BD70] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E6E0D4] dark:border-[#244739]">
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
                    onClose();
                    triggerRouteTransition(safeUrl, project.name, {
                      eyebrow: "Opening Live Site",
                      external: true,
                      durationMs: 1500,
                    });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1F3A26] text-[#F4F2EA] hover:bg-[#31543A] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:hover:bg-[#ECCD89] text-sm font-semibold transition-colors shadow-sm"
                >
                  Visit Live Site
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const service = project.caseStudy.enquiryService;
                    onClose();
                    window.setTimeout(() => openEnquiryModal(service), 160);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#1F3A26]/25 dark:border-[#7BA895]/35 text-[#1F3A26] dark:text-[#F4F2EA] hover:bg-[#ECE8DF] dark:hover:bg-[#173328] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Build Something Similar
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
