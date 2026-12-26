"use client";

import React from "react";
import { RefreshCw, ShieldCheck } from "lucide-react";

interface SpamCheckFieldProps {
  id: string;
  question: string;
  value: string;
  loading: boolean;
  error?: string;
  variant: "dark" | "card";
  onChange: (value: string) => void;
  onRefresh: () => void;
}

export default function SpamCheckField({
  id,
  question,
  value,
  loading,
  error,
  variant,
  onChange,
  onRefresh,
}: SpamCheckFieldProps) {
  if (variant === "dark") {
    return (
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label
            htmlFor={id}
            className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C0D2C9]"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#6BE2B0]" aria-hidden="true" />
            <span>
              Spam Check:{" "}
              {question ? (
                <span className="text-white font-bold tracking-normal">
                  {question} = ?
                </span>
              ) : (
                "Loading..."
              )}{" "}
              <span className="text-[#E39C5C]">*</span>
            </span>
          </label>
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            aria-label="Get a new verification question"
            title="New question"
            className="inline-flex items-center gap-1 text-[10px] font-medium text-[#9CB2A8] hover:text-[#6BE2B0] transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>
        <input
          id={id}
          name="captchaAnswer"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          required
          maxLength={3}
          aria-invalid={Boolean(error)}
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
          placeholder="Enter answer"
          className={`w-full sm:w-44 px-4 py-2.5 rounded-xl bg-white/[0.085] border text-sm text-[#F5F8F6] placeholder:text-[#9CB2A8] focus:outline-none focus:bg-white/[0.12] focus:ring-2 transition-all ${
            error
              ? "border-red-400/75 focus:border-red-400 focus:ring-red-400/20"
              : "border-white/[0.17] focus:border-[#49C58D]/75 focus:ring-[#38C988]/20"
          }`}
        />
        {error && <p className="mt-1.5 text-[11.5px] text-red-200">{error}</p>}
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-[#F3EFE6] dark:bg-[#0F231B] border border-[#DDD5C5] dark:border-[#2C5A48] px-3 py-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#1E3626] dark:text-[#DCEAE4]"
        >
          <ShieldCheck
            className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#E2BD70] shrink-0"
            aria-hidden="true"
          />
          <span>
            Spam Check:{" "}
            {question ? (
              <strong className="text-[#142219] dark:text-[#E2BD70]">
                {question} = ?
              </strong>
            ) : (
              "Loading..."
            )}
          </span>
        </label>
        <div className="flex items-center gap-1.5">
          <input
            id={id}
            name="captchaAnswer"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            required
            maxLength={3}
            aria-invalid={Boolean(error)}
            value={value}
            onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
            placeholder="Ans"
            className={`w-16 px-2.5 py-1 rounded-lg bg-[#FCFBF7] dark:bg-[#152E24] border text-center text-xs font-semibold text-[#142219] dark:text-[#F4F2EA] placeholder:text-[#738277] focus:outline-none focus:ring-2 ${
              error
                ? "border-red-400 focus:ring-red-400/25"
                : "border-[#CFC7B7] dark:border-[#2C5A48] focus:ring-[#243D27]/35 dark:focus:ring-[#E2BD70]/45"
            }`}
          />
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            aria-label="Get a new verification question"
            title="New question"
            className="w-7 h-7 rounded-lg bg-[#E7E1D4] hover:bg-[#DBD4C5] dark:bg-[#193A2C] dark:hover:bg-[#214B39] text-[#1F3A26] dark:text-[#E2BD70] flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>
      {error && (
        <p className="mt-1 text-[10.5px] font-medium text-[#A33128] dark:text-[#F8A59E]">
          {error}
        </p>
      )}
    </div>
  );
}
