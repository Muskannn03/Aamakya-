"use client";

import React, { useState } from "react";
import { Download, Share2, Check } from "lucide-react";

export default function DigitalCardActions() {
  const [copied, setCopied] = useState(false);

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
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : "https://www.aamakya.com/card";
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Aamakya Technologies — Digital Card",
          text: "Technology That Moves Businesses Forward.",
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={handleDownloadVCard}
        className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#243D27] text-[#F3EBDD] text-sm font-semibold hover:bg-[#536747] transition-colors shadow-sm cursor-pointer"
      >
        <Download className="w-4 h-4" />
        Save Contact
      </button>
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#F3EBDD] text-[#243D27] border border-[#9BA889]/50 text-sm font-semibold hover:bg-[#E8E0C9] transition-colors cursor-pointer"
      >
        {copied ? <Check className="w-4 h-4 text-[#536747]" /> : <Share2 className="w-4 h-4" />}
        {copied ? "Link Copied" : "Share Card"}
      </button>
    </div>
  );
}
