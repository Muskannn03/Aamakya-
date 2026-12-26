"use client";

import React from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { triggerRouteTransition } from "@/components/RouteTransition";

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

export default function VisitLiveSiteButton({
  href,
  label,
  className = "",
}: {
  href: string;
  label: string;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const safeUrl = getSafeExternalUrl(href);

  return (
    <a
      href={safeUrl}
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
        if (safeUrl === "#") return;
        e.preventDefault();
        triggerRouteTransition(safeUrl, label, {
          eyebrow: "Opening Live Site",
          external: true,
          durationMs: 1500,
        });
      }}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1A3022] text-[#F4F2EA] hover:bg-[#2C4E38] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:hover:bg-[#ECCD89] text-sm font-semibold transition-all duration-200 shadow-sm hover:-translate-y-0.5 ${className}`}
    >
      <span>Visit Live Site</span>
      <ArrowUpRight className="w-4 h-4 shrink-0" />
    </a>
  );
}
