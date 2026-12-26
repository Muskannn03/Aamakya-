import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, Globe } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import DigitalCardActions from "@/components/DigitalCardActions";

export const metadata: Metadata = {
  title: "Digital Business Card",
  description:
    "Connect with Aamakya Technologies — IT Services, Web Development & Digital Solutions.",
  alternates: {
    canonical: "/card",
  },
  openGraph: {
    title: "Digital Business Card | Aamakya Technologies",
    description:
      "Connect with Aamakya Technologies — IT Services, Web Development & Digital Solutions.",
    url: "/card",
    type: "website",
  },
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
    <section className="min-h-screen pt-20 pb-6 px-4 sm:px-6 bg-[#E8E0C9]/55 dark:bg-[#0A1A14] flex flex-col items-center justify-center gap-3.5 transition-colors duration-300">
      {/* Digital Card matching official Aamakya card design */}
      <div className="w-full max-w-[490px] rounded-2xl bg-[#F3EBDD] dark:bg-[#11261E] border-2 border-[#243D27] dark:border-[#2C5A48] shadow-[0_24px_60px_rgba(36,61,39,0.18)] dark:shadow-[0_28px_72px_rgba(0,0,0,0.5)] overflow-hidden">
        {/* Top Curved Forest Green Header */}
        <div className="relative bg-[#8D9B6D] dark:bg-[#2F5B48] pt-1.5 overflow-hidden">
          <div className="bg-[#51603D] dark:bg-[#193A2C] rounded-t-[100px] pt-1.5">
            <div className="bg-[#243D27] dark:bg-[#0D2119] rounded-t-[90px] px-6 py-4 sm:py-5 flex items-center justify-center">
              <div className="relative w-44 h-12 sm:w-52 sm:h-14 rounded-xl overflow-hidden">
                <Image
                  src="/images/logo-full.jpg"
                  alt="Aamakya Technologies - Build with us"
                  fill
                  sizes="(max-width: 640px) 176px, 208px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="px-5 sm:px-7 py-4 sm:py-5 text-center">
          <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#243D27]/85 dark:text-[#E2BD70]">
            Technology That Moves Businesses Forward
          </p>

          <div className="my-2.5 h-[1px] bg-[#9BA889]/45 dark:bg-[#2C5A48]" />

          <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#243D27] dark:text-[#F4F2EA] leading-snug">
            Building Digital Experiences
            <br />
            That Drive Growth.
          </h1>

          <div className="mt-2.5 inline-block px-4 py-1 rounded-full bg-[#9BA889]/40 dark:bg-[#173328] text-xs font-medium text-[#243D27] dark:text-[#DCEAE4] border border-transparent dark:border-[#2C5A48]">
            Founded by Muskan Kapri &amp; Aman Yadav
          </div>

          {/* 2-Column Services List */}
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-left max-w-md mx-auto text-xs sm:text-sm text-[#243D27] dark:text-[#DCEAE4] font-medium">
            {cardServices.map((service) => (
              <li key={service} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#51603D] dark:bg-[#E2BD70] shrink-0" />
                <span>{service}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2">
            <Link
              href="/services"
              className="inline-block text-xs font-medium italic text-[#51603D] dark:text-[#9AB2A7] hover:text-[#243D27] dark:hover:text-[#F3EBDD] underline underline-offset-4 decoration-[#9BA889]/60 transition-colors"
            >
              &amp; many more...
            </Link>
          </div>

          <div className="my-4 h-[1px] bg-[#9BA889]/45 dark:bg-[#2C5A48]" />

          {/* Bottom Contact Info */}
          <div className="flex flex-col items-start text-left">
            <div className="space-y-1.5 text-xs sm:text-sm text-[#243D27] dark:text-[#DCEAE4]">
              <a
                href="tel:+919920894980"
                className="flex items-center gap-2.5 hover:text-[#51603D] dark:hover:text-[#E2BD70] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#51603D] dark:text-[#E2BD70] shrink-0" />
                <span>+91 99208 94980</span>
              </a>
              <a
                href="mailto:aamakyatechnologies@gmail.com"
                className="flex items-center gap-2.5 hover:text-[#51603D] dark:hover:text-[#E2BD70] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#51603D] dark:text-[#E2BD70] shrink-0" />
                <span className="break-all">aamakyatechnologies@gmail.com</span>
              </a>
              <Link
                href="/"
                className="flex items-center gap-2.5 hover:text-[#51603D] dark:hover:text-[#E2BD70] transition-colors"
              >
                <Globe className="w-4 h-4 text-[#51603D] dark:text-[#E2BD70] shrink-0" />
                <span>www.aamakya.com</span>
              </Link>
              <a
                href="https://www.instagram.com/aamakya/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#51603D] dark:hover:text-[#E2BD70] transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#51603D] dark:text-[#E2BD70] shrink-0" />
                <span>@aamakya</span>
              </a>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#9BA889]/45 dark:border-[#2C5A48] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#243D27]/80 dark:text-[#9AB2A7]">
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
