import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import InstagramIcon from "@/components/InstagramIcon";
import { CUSTOM_SERVICE_OPTION, SERVICE_OPTIONS } from "@/lib/enquiry";

const quickLinks = [
  { label: "About Us", href: "/#about" },
  { label: "Why Choose Us", href: "/#why-us" },
  { label: "Our Work", href: "/#work" },
  { label: "Our Process", href: "/#process" },
  { label: "Contact Us", href: "/#contact" },
];

const serviceLinks = SERVICE_OPTIONS.filter(
  (service) => service !== CUSTOM_SERVICE_OPTION
).map((label) => ({
  label,
  href: "/#services",
}));

export default function Footer() {
  return (
    <footer className="bg-[#3B4929] dark:bg-[#08130F] text-[#E8E0C9] dark:text-[#D9E5DF] border-t border-[#8D9B6D]/20 dark:border-[#7BA895]/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-5">
            <Link href="/" className="inline-block">
              <div className="relative w-48 h-16 rounded-lg overflow-hidden border border-[#E8E0C9]/15">
                <Image
                  src="/images/logo-full.jpg"
                  alt="Aamakya Technologies"
                  fill
                  sizes="192px"
                  className="object-cover scale-110"
                />
              </div>
            </Link>
            <p className="text-sm text-[#E8E0C9]/80 leading-relaxed">
              Aamakya Technologies helps businesses establish, strengthen, and
              grow their digital presence through innovative technology
              solutions.
            </p>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9AB089]">
              Technology That Moves Businesses Forward.
            </p>
            <p className="text-xs text-[#E8E0C9]/75">
              Founded by <span className="font-semibold text-[#F3EBDD]">Muskan Kapri &amp; Aman Yadav</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F3EBDD] mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#E8E0C9]/75 hover:text-[#F3EBDD] transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-2 lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F3EBDD] mb-5">
              Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="text-sm text-[#E8E0C9]/75 hover:text-[#F3EBDD] transition-colors leading-snug inline-block"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-2 lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F3EBDD] mb-5">
              Get in Touch
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:aamakyatechnologies@gmail.com"
                  className="flex items-start gap-3 text-sm text-[#E8E0C9]/80 hover:text-[#F3EBDD] transition-colors group"
                >
                  <Mail className="w-4 h-4 mt-0.5 text-[#9AB089] group-hover:text-[#F3EBDD] transition-colors shrink-0" />
                  <span className="break-all">aamakyatechnologies@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919920894980"
                  className="flex items-center gap-3 text-sm text-[#E8E0C9]/80 hover:text-[#F3EBDD] transition-colors group"
                >
                  <Phone className="w-4 h-4 text-[#9AB089] group-hover:text-[#F3EBDD] transition-colors shrink-0" />
                  <span>+91 99208 94980</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919321144967?text=Hi%20Aamakya%20Technologies%2C%20I%27m%20%5BYour%20Name%5D%20and%20I%27m%20interested%20in%20talking%20with%20you%20about%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-[#E8E0C9]/80 hover:text-[#F3EBDD] transition-colors group"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#9AB089] group-hover:text-[#F3EBDD] transition-colors shrink-0" />
                  <span>+91 93211 44967 (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/aamakya/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-[#E8E0C9]/80 hover:text-[#F3EBDD] transition-colors group"
                >
                  <InstagramIcon className="w-4 h-4 text-[#9AB089] group-hover:text-[#F3EBDD] transition-colors shrink-0" />
                  <span>@aamakya (Instagram)</span>
                </a>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-[#E8E0C9]/10">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F3EBDD] hover:text-[#D9AD45] transition-colors"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#E8E0C9]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8E0C9]/70">
          <p>Copyright © 2026 Aamakya Technologies. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-[#F3EBDD] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-[#F3EBDD] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
