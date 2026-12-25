"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const emptySubscribe = () => () => {};

export const ROUTE_TRANSITION_EVENT = "aamakya-route-transition";

interface TransitionDetail {
  href: string;
  label: string;
}

export function triggerRouteTransition(href: string, label: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<TransitionDetail>(ROUTE_TRANSITION_EVENT, {
      detail: { href, label },
    })
  );
}

interface TransitionLinkProps {
  href: string;
  label?: string;
  className?: string;
  children: React.ReactNode;
}

export function TransitionLink({
  href,
  label = "Aamakya Technologies",
  className = "",
  children,
}: TransitionLinkProps) {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      shouldReduceMotion
    ) {
      return;
    }
    e.preventDefault();
    try {
      triggerRouteTransition(href, label);
    } catch {
      router.push(href);
    }
  };

  return (
    <Link href={href} scroll={true} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}

export default function RouteTransitionOverlay() {
  const router = useRouter();
  const pathname = usePathname();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [phase, setPhase] = useState<"idle" | "entering" | "exiting">("idle");
  const [label, setLabel] = useState("Our Services");
  const targetPathRef = useRef<string | null>(null);
  const hasNavigatedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const triggerExit = useCallback(() => {
    clearTimers();
    setPhase("exiting");
    const doneId = window.setTimeout(() => {
      setPhase("idle");
      targetPathRef.current = null;
      hasNavigatedRef.current = false;
    }, 450);
    timersRef.current.push(doneId);
  }, [clearTimers]);

  useEffect(() => {
    const handleStart = (e: Event) => {
      const detail = (e as CustomEvent<TransitionDetail>).detail;
      if (!detail?.href) return;

      const cleanTargetPath = detail.href.split("#")[0] || "/";
      clearTimers();
      targetPathRef.current = cleanTargetPath;
      hasNavigatedRef.current = false;
      setLabel(detail.label || "Aamakya Technologies");
      setPhase("entering");

      // Navigate once the curtain covers the viewport cleanly
      const navId = window.setTimeout(() => {
        hasNavigatedRef.current = true;
        if (!detail.href.includes("#")) {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
        router.push(detail.href, { scroll: false });
      }, 340);

      // Hard failsafe so the curtain can never remain stuck
      const failsafeId = window.setTimeout(() => {
        setPhase("idle");
        targetPathRef.current = null;
        hasNavigatedRef.current = false;
      }, 2200);

      timersRef.current.push(navId, failsafeId);
    };

    window.addEventListener(ROUTE_TRANSITION_EVENT, handleStart);
    return () => {
      window.removeEventListener(ROUTE_TRANSITION_EVENT, handleStart);
      clearTimers();
    };
  }, [router, clearTimers]);

  useEffect(() => {
    if (phase !== "entering" || !hasNavigatedRef.current) return;
    if (targetPathRef.current && pathname === targetPathRef.current) {
      const revealId = window.setTimeout(() => {
        triggerExit();
      }, 140);
      timersRef.current.push(revealId);
    }
  }, [phase, pathname, triggerExit]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {phase !== "idle" && (
        <motion.div
          key="route-curtain"
          initial={{ y: "100%" }}
          animate={{ y: phase === "entering" ? "0%" : "-100%" }}
          exit={{ y: "-100%" }}
          transition={{
            duration: phase === "entering" ? 0.34 : 0.42,
            ease: [0.76, 0, 0.24, 1],
          }}
          aria-hidden="true"
          className={`fixed inset-0 z-[130] flex flex-col items-center justify-center bg-gradient-to-br from-[#243D27] via-[#1C3320] to-[#112217] dark:from-[#0C2119] dark:via-[#0A1A14] dark:to-[#06110D] select-none ${
            phase === "exiting" ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          {/* Subtle golden top & bottom hairline accents */}
          <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#E2BD70]/75 to-transparent" />
          <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#E2BD70]/50 to-transparent" />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{
              opacity: phase === "entering" ? 1 : 0,
              scale: phase === "entering" ? 1 : 0.96,
              y: phase === "entering" ? 0 : -10,
            }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4 px-6 text-center"
          >
            <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-[#E2BD70]/45 shadow-[0_0_40px_rgba(226,189,112,0.22)]">
              <Image
                src="/images/logo-mark.jpg"
                alt=""
                fill
                sizes="64px"
                className="object-cover"
                priority
              />
            </div>
            <div className="space-y-1">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#E2BD70]">
                Aamakya Technologies
              </p>
              <p className="font-heading text-2xl sm:text-3xl font-bold text-[#F4F2EA] tracking-tight">
                {label}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
