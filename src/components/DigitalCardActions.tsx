"use client";

import React, { useEffect, useRef, useState } from "react";
import { Download, Share2, Check } from "lucide-react";

export default function DigitalCardActions() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleDownloadVCard = () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "FN:Aamakya Technologies",
      "ORG:Aamakya Technologies",
      "TITLE:IT Services, Web Development & Digital Solutions",
      "TEL;TYPE=WORK,VOICE:+919920894980",
      "TEL;TYPE=CELL,VOICE:+919321144967",
      "EMAIL;TYPE=PREF,INTERNET:aamakyatechnologies@gmail.com",
      "URL:https://www.aamakya.com",
      "NOTE:Founded by Muskan Kapri & Aman Yadav. Technology That Moves Businesses Forward.",
      "END:VCARD",
    ].join("\r\n");

    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Aamakya-Technologies.vcf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    // Delay revocation so Safari/Firefox finish reading the blob before cleanup.
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleShare = async () => {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : "https://www.aamakya.com/card";
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "Aamakya Technologies — Digital Card",
          text: "Technology That Moves Businesses Forward.",
          url: shareUrl,
        });
        return;
      } catch (err) {
        // Ignore user cancelling the native share dialog instead of overwriting clipboard.
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={handleDownloadVCard}
        className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#243D27] text-[#F3EBDD] dark:bg-[#E2BD70] dark:text-[#0A1A14] text-sm font-semibold hover:bg-[#536747] dark:hover:bg-[#ECCD89] transition-colors shadow-sm cursor-pointer"
      >
        <Download className="w-4 h-4" />
        Save Contact
      </button>
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#F3EBDD] text-[#243D27] border border-[#9BA889]/50 dark:bg-[#173328] dark:text-[#F4F2EA] dark:border-[#2C5A48] text-sm font-semibold hover:bg-[#E8E0C9] dark:hover:bg-[#1E4032] transition-colors cursor-pointer"
      >
        {copied ? (
          <Check className="w-4 h-4 text-[#536747] dark:text-[#E2BD70]" />
        ) : (
          <Share2 className="w-4 h-4" />
        )}
        {copied ? "Link Copied" : "Share Card"}
      </button>
    </div>
  );
}
