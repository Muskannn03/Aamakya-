"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const emptySubscribe = () => () => {};

export const ROUTE_TRANSITION_EVENT = "aamakya-route-transition";

interface TransitionDetail {
  href: string;
  label: string;
  eyebrow?: string;
  external?: boolean;
  durationMs?: number;
}

export function triggerRouteTransition(
  href: string,
  label: string,
  options?: { eyebrow?: string; external?: boolean; durationMs?: number }
) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<TransitionDetail>(ROUTE_TRANSITION_EVENT, {
      detail: {
        href,
        label,
        eyebrow: options?.eyebrow,
        external: options?.external,
        durationMs: options?.durationMs,
      },
    })
  );
}

interface TransitionLinkProps {
  href: string;
  label?: string;
  eyebrow?: string;
  className?: string;
  children: React.ReactNode;
}

export function TransitionLink({
  href,
  label = "Aamakya Technologies",
  eyebrow,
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
      triggerRouteTransition(href, label, eyebrow ? { eyebrow } : undefined);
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
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [phase, setPhase] = useState<"idle" | "entering" | "exiting">("idle");
  const [label, setLabel] = useState("Our Services");
  const [eyebrow, setEyebrow] = useState("Aamakya Technologies");
  const [timings, setTimings] = useState({ enter: 0.38, exit: 0.4 });
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const triggerExit = useCallback(
    (exitMs: number) => {
      clearTimers();
      setPhase("exiting");
      const doneId = window.setTimeout(() => {
        setPhase("idle");
      }, exitMs + 20);
      timersRef.current.push(doneId);
    },
    [clearTimers]
  );

  useEffect(() => {
    const resetOverlay = () => {
      clearTimers();
      setPhase("idle");
    };

    const handleStart = (e: Event) => {
      const detail = (e as CustomEvent<TransitionDetail>).detail;
      if (!detail?.href) return;

      const isExternal = Boolean(detail.external);
      const totalMs = detail.durationMs ?? 1500;
      const enterMs = isExternal ? 280 : 380;
      const exitMs = isExternal ? 300 : 400;
      const holdMs = Math.max(200, totalMs - enterMs - exitMs);

      clearTimers();
      setLabel(detail.label || "Aamakya Technologies");
      setEyebrow(
        detail.eyebrow || (isExternal ? "Opening Live Site" : "Aamakya Technologies")
      );
      setTimings({ enter: enterMs / 1000, exit: exitMs / 1000 });
      setPhase("entering");

      if (isExternal) {
        const goId = window.setTimeout(() => {
          try {
            const parsed = new URL(detail.href);
            if (parsed.protocol === "https:" || parsed.protocol === "http:") {
              const newTab = window.open(parsed.href, "_blank");
              if (newTab) {
                try {
                  newTab.opener = null;
                } catch {
                  // Ignore cross-origin opener assignment errors
                }
                triggerExit(exitMs);
              } else {
                // Fallback if a strict popup blocker prevented a new tab
                window.location.assign(parsed.href);
              }
            } else {
              triggerExit(exitMs);
            }
          } catch {
            triggerExit(exitMs);
          }
        }, enterMs + holdMs);

        // Failsafe if navigation is cancelled or blocked
        const failsafeId = window.setTimeout(() => {
          triggerExit(exitMs);
        }, totalMs + 1500);

        timersRef.current.push(goId, failsafeId);
        return;
      }

      // Internal route navigation: navigate once curtain covers viewport
      const navId = window.setTimeout(() => {
        if (!detail.href.includes("#")) {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
        router.push(detail.href, { scroll: false });
      }, enterMs);

      const holdExitId = window.setTimeout(() => {
        triggerExit(exitMs);
      }, enterMs + holdMs);

      const failsafeId = window.setTimeout(() => {
        setPhase("idle");
      }, totalMs + 2500);

      timersRef.current.push(navId, holdExitId, failsafeId);
    };

    window.addEventListener(ROUTE_TRANSITION_EVENT, handleStart);
    window.addEventListener("pageshow", resetOverlay);
    return () => {
      window.removeEventListener(ROUTE_TRANSITION_EVENT, handleStart);
      window.removeEventListener("pageshow", resetOverlay);
      clearTimers();
    };
  }, [router, clearTimers, triggerExit]);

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
            duration: phase === "entering" ? timings.enter : timings.exit,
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
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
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
                {eyebrow}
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
