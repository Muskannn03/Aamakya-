import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, Globe, QrCode } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import DigitalCardActions from "@/components/DigitalCardActions";

export const metadata: Metadata = {
  title: "Digital Business Card",
  description:
    "Connect with Aamakya Technologies — IT Services, Web Development & Digital Solutions.",
};

const cardServices = [
  "Web Design & Development",
  "App Development",
  "Custom Software & ERP",
  "Booking Portals",
  "E-Commerce Stores",
  "UI/UX & SEO",
];

export default function DigitalCardPage() {
  return (
    <section className="min-h-screen pt-20 pb-6 px-4 sm:px-6 bg-[#E8E0C9]/55 flex flex-col items-center justify-center gap-3.5">
      {/* Digital Card matching official Aamakya card design */}
      <div className="w-full max-w-[490px] rounded-2xl bg-[#F3EBDD] border-2 border-[#243D27] shadow-[0_24px_60px_rgba(36,61,39,0.18)] overflow-hidden">
        {/* Top Curved Forest Green Header */}
        <div className="relative bg-[#8D9B6D] pt-1.5 overflow-hidden">
          <div className="bg-[#51603D] rounded-t-[100px] pt-1.5">
            <div className="bg-[#243D27] rounded-t-[90px] px-6 py-4 sm:py-5 flex items-center justify-center">
              <div className="relative w-44 h-12 sm:w-52 sm:h-14 rounded-xl overflow-hidden">
                <Image
                  src="/images/logo-full.jpg"
                  alt="Aamakya Technologies - Build with us"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="px-5 sm:px-7 py-4 sm:py-5 text-center">
          <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#243D27]/85">
            Technology That Moves Businesses Forward
          </p>

          <div className="my-2.5 h-[1px] bg-[#9BA889]/45" />

          <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#243D27] leading-snug">
            Building Digital Experiences
            <br />
            That Drive Growth.
          </h1>

          <div className="mt-2.5 inline-block px-4 py-1 rounded-full bg-[#9BA889]/40 text-xs font-medium text-[#243D27]">
            Founded by Muskan Kapri &amp; Aman Yadav
          </div>

          {/* 2-Column Services List */}
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-left max-w-md mx-auto text-xs sm:text-sm text-[#243D27] font-medium">
            {cardServices.map((service) => (
              <li key={service} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#51603D] shrink-0" />
                <span>{service}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs font-medium italic text-[#51603D]">
            &amp; many more...
          </p>

          <div className="my-4 h-[1px] bg-[#9BA889]/45" />

          {/* Bottom Contact Info + QR Block */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left">
            <div className="space-y-1.5 text-xs sm:text-sm text-[#243D27]">
              <a
                href="tel:9920894980"
                className="flex items-center gap-2.5 hover:text-[#51603D] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#51603D] shrink-0" />
                <span>+91 99208 94980</span>
              </a>
              <a
                href="mailto:aamakyatechnologies@gmail.com"
                className="flex items-center gap-2.5 hover:text-[#51603D] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#51603D] shrink-0" />
                <span className="break-all">aamakyatechnologies@gmail.com</span>
              </a>
              <Link
                href="/"
                className="flex items-center gap-2.5 hover:text-[#51603D] transition-colors"
              >
                <Globe className="w-4 h-4 text-[#51603D] shrink-0" />
                <span>www.aamakya.com</span>
              </Link>
              <a
                href="https://www.instagram.com/aamakya"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#51603D] transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#51603D] shrink-0" />
                <span>@aamakya</span>
              </a>
            </div>

            {/* Scan to Connect QR */}
            <div className="flex flex-col items-center self-center sm:self-end shrink-0">
              <div className="w-20 h-20 rounded-xl bg-white border-2 border-[#243D27] flex items-center justify-center shadow-sm">
                <QrCode className="w-14 h-14 text-[#243D27]" />
              </div>
              <span className="mt-1.5 text-[9px] font-bold uppercase tracking-widest text-[#243D27]/80">
                Scan to Connect
              </span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#9BA889]/45 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#243D27]/80">
            Digital Experience Lab &bull; www.aamakya.com
          </div>
        </div>
      </div>

      {/* Interactive Save & Share Actions */}
      <div className="w-full max-w-[490px]">
        <DigitalCardActions />
      </div>
    </section>
  );
}
