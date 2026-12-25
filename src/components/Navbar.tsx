"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";
import EnquiryModal from "@/components/EnquiryModal";

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Why Us", href: "/#why-us" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const mobileOpenRef = useRef(false);
  const overLightHero = pathname === "/" && !scrolled && !mobileOpen;

  useEffect(() => {
    mobileOpenRef.current = mobileOpen;
  }, [mobileOpen]);

  useEffect(() => {
    let lastScrollY = Math.max(0, window.scrollY);

    const handleScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);
      setScrolled(currentScrollY > 24);

      if (currentScrollY > lastScrollY && currentScrollY > 80 && !mobileOpenRef.current) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastScrollY = currentScrollY;
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled
          ? "bg-offwhite/90 dark:bg-[#091712]/90 backdrop-blur-md border-b border-forest/10 dark:border-[#7BA895]/20 shadow-sm py-1.5"
          : "bg-transparent py-2"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50 focus-visible:ring-offset-2 focus-visible:ring-offset-offwhite"
          aria-label="Aamakya Technologies Home"
        >
          <div className="relative w-32 h-9 sm:w-36 sm:h-10 rounded-lg overflow-hidden border border-forest/15 shadow-sm transition-transform duration-300 group-hover:scale-[1.02] shrink-0">
            <Image
              src="/images/logo-full.jpg"
              alt="Aamakya Technologies - Build with us"
              fill
              sizes="(max-width: 640px) 128px, 144px"
              className="object-cover"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium whitespace-nowrap transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:transition-all after:duration-300 hover:after:w-full ${
                overLightHero
                  ? "text-[#3B4929]/85 hover:text-[#3B4929] after:bg-[#8D9B6D]"
                  : "text-forest/80 hover:text-forest after:bg-sage"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA & Theme Toggle */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle
            className={
              overLightHero
                ? "!border-[#3B4929]/20 !bg-[#F7F4EB]/80 !text-[#3B4929] [&_svg]:!text-[#3B4929] hover:!bg-[#E8E0C9] hover:!border-[#3B4929]/35 focus-visible:!ring-offset-[#F7F4EB]"
                : ""
            }
          />
          <button
            type="button"
            onClick={() => setEnquiryOpen(true)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              overLightHero
                ? "bg-[#243D27] text-[#F3EBDD] hover:bg-[#3B5237] focus-visible:ring-[#3B4929]/50 focus-visible:ring-offset-[#F7F4EB]"
                : "bg-[#243D27] text-[#F3EBDD] hover:bg-[#3B5237] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:hover:bg-[#ECCD89] dark:shadow-[0_4px_16px_rgba(226,189,112,0.2)] focus-visible:ring-forest/50 focus-visible:ring-offset-offwhite"
            }`}
          >
            Let&apos;s Work Together
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </button>
        </div>

        {/* Mobile & Tablet Actions */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle
            className={
              overLightHero
                ? "!border-[#3B4929]/20 !bg-[#F7F4EB]/80 !text-[#3B4929] [&_svg]:!text-[#3B4929] hover:!bg-[#E8E0C9] hover:!border-[#3B4929]/35 focus-visible:!ring-offset-[#F7F4EB]"
                : ""
            }
          />
          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => {
                const next = !prev;
                if (next) setHidden(false);
                return next;
              });
            }}
            className={`p-2 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 ${
              overLightHero
                ? "text-[#3B4929] hover:bg-[#E8E0C9]/70 focus-visible:ring-[#3B4929]/50"
                : "text-forest hover:bg-beige/60 focus-visible:ring-forest/50"
            }`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-offwhite border-b border-forest/10 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-forest hover:text-moss py-2 border-b border-forest/5"
                >
                  {link.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setEnquiryOpen(true);
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#243D27] text-[#F3EBDD] text-sm font-semibold cursor-pointer hover:bg-[#3B5237] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:hover:bg-[#ECCD89] transition-colors"
              >
                Let&apos;s Work Together
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
      />
    </header>
  );
}
