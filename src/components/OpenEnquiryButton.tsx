"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { openEnquiryModal } from "@/components/EnquiryModal";

export default function OpenEnquiryButton({
  label = "Start a Project",
  variant = "primary",
  service,
  className = "",
}: {
  label?: string;
  variant?: "primary" | "light" | "outline";
  service?: string;
  className?: string;
}) {
  const variantClasses =
    variant === "light"
      ? "px-7 py-3.5 text-sm sm:text-base bg-[#F3EBDD] text-[#243D27] border-[#F3EBDD] shadow-[0_3px_0_#C9BEA4,0_8px_18px_rgba(0,0,0,0.18)] hover:bg-[#D9AD45] hover:border-[#D9AD45] hover:text-[#243D27] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:border-[#E2BD70] dark:shadow-[0_3px_0_#B48F43,0_10px_24px_rgba(226,189,112,0.22)] dark:hover:bg-[#ECCD89]"
      : variant === "outline"
      ? "px-5 py-3 text-sm bg-[#FFFFFF] text-[#1A3022] border-[#243D27]/20 shadow-none hover:bg-[#ECE7DC] dark:bg-[#173328] dark:text-[#F4F2EA] dark:border-[#E2BD70]/50 dark:hover:bg-[#1E4032]"
      : "px-7 py-3.5 text-sm sm:text-base bg-[#243D27] text-[#F3EBDD] border-[#243D27] shadow-[0_3px_0_#162618,0_8px_18px_rgba(36,61,39,0.2)] hover:bg-[#3B5237] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:border-[#E2BD70] dark:shadow-[0_3px_0_#B48F43,0_10px_24px_rgba(226,189,112,0.22)] dark:hover:bg-[#ECCD89]";

  return (
    <button
      type="button"
      onClick={() => openEnquiryModal(service)}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border font-semibold whitespace-nowrap cursor-pointer hover:-translate-y-0.5 active:translate-y-[1px] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B4929]/50 dark:focus-visible:ring-[#E2BD70]/60 ${variantClasses} ${className}`}
    >
      {label}
      <ArrowUpRight className="w-4 h-4 shrink-0" />
    </button>
  );
}
