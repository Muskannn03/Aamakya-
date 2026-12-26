"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";
import EnquiryModal, { ENQUIRY_MODAL_EVENT } from "@/components/EnquiryModal";
import RouteTransitionOverlay from "@/components/RouteTransition";
import {
  NAV_SCROLL_EVENT,
  scrollToSection,
  scrollToTop,
} from "@/lib/smooth-scroll";

const navLinks = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "Why Us", href: "/#why-us", id: "why-us" },
  { label: "Process", href: "/#process", id: "process" },
  { label: "Digital Card", href: "/card", id: "card" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryService, setEnquiryService] = useState("");
  const [activeSection, setActiveSection] = useState<string>("");
  const mobileOpenRef = useRef(false);
  const navScrollingRef = useRef(false);
  const prevPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    mobileOpenRef.current = mobileOpen;
  }, [mobileOpen]);

  useEffect(() => {
    let lastScrollY = Math.max(0, window.scrollY);

    const handleScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);
      setScrolled(currentScrollY > 24);

      if (
        currentScrollY > lastScrollY &&
        currentScrollY > 80 &&
        !mobileOpenRef.current &&
        !navScrollingRef.current
      ) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastScrollY = currentScrollY;
    };

    const handleNavScroll = (e: Event) => {
      const detail = (
        e as CustomEvent<{ active: boolean; sectionId: string | null }>
      ).detail;
      navScrollingRef.current = Boolean(detail?.active);
      if (detail?.active) {
        setHidden(false);
      }
      if (typeof detail?.sectionId === "string") {
        setActiveSection(detail.sectionId);
      }
      lastScrollY = Math.max(0, window.scrollY);
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    const handleOpenEnquiry = (e: Event) => {
      const detail = (e as CustomEvent<{ service?: string }>).detail;
      setEnquiryService(typeof detail?.service === "string" ? detail.service : "");
      setMobileOpen(false);
      setEnquiryOpen(true);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener(NAV_SCROLL_EVENT, handleNavScroll);
    window.addEventListener(ENQUIRY_MODAL_EVENT, handleOpenEnquiry);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener(NAV_SCROLL_EVENT, handleNavScroll);
      window.removeEventListener(ENQUIRY_MODAL_EVENT, handleOpenEnquiry);
    };
  }, []);

  useEffect(() => {
    const prevPath = prevPathnameRef.current;
    prevPathnameRef.current = pathname;

    // Only manage scroll when navigating between routes (not on initial page reload)
    if (prevPath === null || prevPath === pathname) return;

    const hash = window.location.hash.replace(/^#/, "");
    const timer = window.setTimeout(() => {
      setHidden(false);
      if (pathname === "/" && hash) {
        scrollToSection(hash, { updateHash: false });
      } else if (!hash) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionElements = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sectionElements.length === 0) return;

    const updateActiveFromScroll = () => {
      if (navScrollingRef.current) return;
      const probeY = window.scrollY + Math.min(220, window.innerHeight * 0.32);
      let current = "";
      for (const el of sectionElements) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= probeY) {
          current = el.id;
        }
      }
      setActiveSection(current);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveFromScroll);
    };
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    sectionId: string,
    closeMobile = false
  ) => {
    if (closeMobile) setMobileOpen(false);
    if (!href.startsWith("/#") || pathname !== "/") return;
    e.preventDefault();
    setHidden(false);
    setActiveSection(sectionId);
    scrollToSection(sectionId);
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    if (pathname !== "/") return;
    e.preventDefault();
    setHidden(false);
    setActiveSection("");
    scrollToTop();
  };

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
          onClick={handleLogoClick}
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
          {navLinks.map((link) => {
            const isServicesPage = pathname === "/services" && link.id === "services";
            const isWorkPage = pathname.startsWith("/work") && link.id === "work";
            const isCardPage = pathname === "/card" && link.id === "card";
            const isActive =
              (pathname === "/" && activeSection === link.id) ||
              isServicesPage ||
              isWorkPage ||
              isCardPage;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.id)}
                aria-current={
                  isServicesPage || isWorkPage || isCardPage
                    ? "page"
                    : isActive
                    ? "location"
                    : undefined
                }
                className={`text-sm whitespace-nowrap transition-colors relative py-1 ${
                  isActive
                    ? "font-semibold text-forest dark:text-[#E2BD70]"
                    : "font-medium text-forest/80 hover:text-forest after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-sage dark:after:bg-[#E2BD70] after:transition-all after:duration-300 hover:after:w-full"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-sage dark:bg-[#E2BD70]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA & Theme Toggle */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => {
              setEnquiryService("");
              setEnquiryOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#243D27] text-[#F3EBDD] text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer hover:bg-[#3B5237] dark:bg-[#E2BD70] dark:text-[#0A1A14] dark:hover:bg-[#ECCD89] dark:shadow-[0_4px_16px_rgba(226,189,112,0.2)] transition-all duration-300 shadow-sm hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50 focus-visible:ring-offset-2 focus-visible:ring-offset-offwhite"
          >
            Let&apos;s Work Together
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </button>
        </div>

        {/* Mobile & Tablet Actions */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => {
                const next = !prev;
                if (next) setHidden(false);
                return next;
              });
            }}
            className="p-2 rounded-lg text-forest hover:bg-beige/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50"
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
              {navLinks.map((link) => {
                const isServicesPage = pathname === "/services" && link.id === "services";
                const isWorkPage = pathname.startsWith("/work") && link.id === "work";
                const isCardPage = pathname === "/card" && link.id === "card";
                const isActive =
                  (pathname === "/" && activeSection === link.id) ||
                  isServicesPage ||
                  isWorkPage ||
                  isCardPage;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.id, true)}
                    aria-current={
                      isServicesPage || isWorkPage || isCardPage
                        ? "page"
                        : isActive
                        ? "location"
                        : undefined
                    }
                    className={`text-base py-2 border-b border-forest/5 transition-colors flex items-center justify-between ${
                      isActive
                        ? "font-semibold text-forest dark:text-[#E2BD70]"
                        : "font-medium text-forest/85 hover:text-moss"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-sage dark:bg-[#E2BD70]" />
                    )}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setEnquiryService("");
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
        defaultService={enquiryService}
        onClose={() => {
          setEnquiryOpen(false);
          setEnquiryService("");
        }}
      />
      <RouteTransitionOverlay />
    </header>
  );
}
