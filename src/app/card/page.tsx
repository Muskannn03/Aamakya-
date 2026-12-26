import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, Globe, ArrowUpRight, MessageCircle } from "lucide-react";
import DigitalCardActions from "@/components/DigitalCardActions";

export const metadata: Metadata = {
  title: "Digital Business Card",
  description:
    "Connect with Aamakya Technologies — IT Services, Web Development & Digital Solutions.",
};

export default function DigitalCardPage() {
  return (
    <section className="min-h-screen pt-24 pb-16 px-4 sm:px-6 bg-gradient-to-b from-[#F3EBDD] via-[#F7F4EB] to-[#E8E0C9] flex items-center justify-center">
      <div className="w-full max-w-md rounded-[28px_52px_28px_52px] bg-[#FAF7F0] border border-[#9BA889]/50 shadow-[0_24px_60px_rgba(36,61,39,0.16)] overflow-hidden">
        {/* Top Brand Banner */}
        <div className="bg-[#243D27] px-7 py-8 text-center relative overflow-hidden">
          <div className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#9BA889]/15 blur-2xl" />
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative w-44 h-14 rounded-xl overflow-hidden border border-[#F3EBDD]/20 shadow-md mb-4">
              <Image
                src="/images/logo-full.jpg"
                alt="Aamakya Technologies - Build with us"
                fill
                className="object-cover"
                priority
              />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D9AD45]">
              IT Services &amp; Digital Solutions
            </p>
            <p className="mt-2 text-xs text-[#F3EBDD]/80">
              Founded by{" "}
              <span className="font-semibold text-[#F3EBDD]">
                Muskan Kapri &amp; Aman Yadav
              </span>
            </p>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-7 space-y-5">
          {/* Quick Contact Links */}
          <div className="space-y-3">
            <a
              href="tel:9920894980"
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#F3EBDD]/60 hover:bg-[#F3EBDD] border border-[#9BA889]/35 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#243D27] text-[#F3EBDD] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#536747]">
                  Call Us
                </p>
                <p className="text-sm font-bold text-[#243D27]">
                  +91 99208 94980
                </p>
              </div>
            </a>

            <a
              href="https://wa.me/919321144967"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#F3EBDD]/60 hover:bg-[#F3EBDD] border border-[#9BA889]/35 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#243D27] text-[#F3EBDD] flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#536747]">
                  WhatsApp
                </p>
                <p className="text-sm font-bold text-[#243D27]">
                  +91 93211 44967
                </p>
              </div>
            </a>

            <a
              href="mailto:aamakyatechnologies@gmail.com"
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#F3EBDD]/60 hover:bg-[#F3EBDD] border border-[#9BA889]/35 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#243D27] text-[#F3EBDD] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#536747]">
                  Email
                </p>
                <p className="text-sm font-bold text-[#243D27] truncate">
                  aamakyatechnologies@gmail.com
                </p>
              </div>
            </a>

            <Link
              href="/"
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#F3EBDD]/60 hover:bg-[#F3EBDD] border border-[#9BA889]/35 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#243D27] text-[#F3EBDD] flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#536747]">
                  Website
                </p>
                <p className="text-sm font-bold text-[#243D27]">
                  www.aamakya.com
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#536747] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* Save Contact & Share */}
          <DigitalCardActions />

          <div className="pt-2 text-center">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#536747] hover:text-[#243D27] transition-colors"
            >
              Start a Project Enquiry
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
