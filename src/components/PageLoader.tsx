"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [zooming, setZooming] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const dismiss = () => {
    try {
      window.sessionStorage.setItem("aamakya_intro_seen", "1");
    } catch {
      // sessionStorage may be blocked in restricted browsing contexts
    }
    setVisible(false);
  };

  useEffect(() => {
    const isFreshHomeLoad =
      window.location.pathname === "/" && !window.location.hash;

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem("aamakya_intro_seen") === "1";
    } catch {
      alreadySeen = false;
    }

    if (!isFreshHomeLoad || alreadySeen || shouldReduceMotion) {
      const immediateTimer = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(immediateTimer);
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    const zoomTimer = setTimeout(() => {
      setZooming(true);
    }, 1150);

    const hideTimer = setTimeout(() => {
      dismiss();
    }, 2350);

    // Hard failsafe so the overlay can never remain stuck over the page
    const failsafeTimer = setTimeout(() => {
      setVisible(false);
    }, 3000);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(zoomTimer);
      clearTimeout(hideTimer);
      clearTimeout(failsafeTimer);
    };
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: zooming ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: zooming ? 0.65 : 0.4,
            delay: zooming ? 0.65 : 0,
            ease: [0.4, 0, 0.2, 1],
          }}
          onClick={dismiss}
          className={`fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#F3EBDD] via-[#EDE3D0] to-[#E2D6BE] dark:from-[#08130F] dark:via-[#0A1A14] dark:to-[#11261E] select-none ${
            zooming ? "pointer-events-none" : "pointer-events-auto cursor-pointer"
          }`}
          aria-hidden="true"
        >
          {/* Realistic Workspace Desk Surface & Ambient Props */}
          <motion.div
            animate={{ opacity: zooming ? 0 : 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            {/* Desk Mat */}
            <div className="w-[92vw] max-w-[820px] h-[300px] sm:h-[380px] mt-24 rounded-3xl bg-[#243D27]/[0.06] border border-[#536747]/15 shadow-inner" />

            {/* Minimalist Notebook & Pen (Left of Laptop) */}
            <div className="hidden lg:flex flex-col items-start gap-2 absolute left-[calc(50%-420px)] top-[56%] -rotate-6 opacity-85">
              <div className="w-28 h-36 rounded-lg bg-[#536747] border border-[#243D27]/30 shadow-lg p-3 flex flex-col justify-between">
                <div className="w-10 h-1 rounded-full bg-[#F3EBDD]/40" />
                <div className="space-y-1.5">
                  <div className="w-full h-[1px] bg-[#F3EBDD]/20" />
                  <div className="w-3/4 h-[1px] bg-[#F3EBDD]/20" />
                </div>
              </div>
              <div className="w-24 h-1.5 rounded-full bg-[#243D27] shadow-sm ml-2" />
            </div>

            {/* Minimalist Ceramic Coffee Mug (Right of Laptop) */}
            <div className="hidden lg:flex items-center absolute right-[calc(50%-390px)] top-[58%] opacity-90">
              <div className="relative w-14 h-14 rounded-full bg-[#F3EBDD] border-2 border-[#9BA889]/50 shadow-lg flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-[#243D27]/85 shadow-inner" />
                <div className="absolute -right-3 w-4 h-6 rounded-r-full border-2 border-[#9BA889]/50 bg-[#F3EBDD]" />
              </div>
            </div>
          </motion.div>

          {/* Realistic Laptop Assembly */}
          <motion.div
            initial={{ scale: 1 }}
            animate={{
              scale: zooming && !shouldReduceMotion ? 5.8 : 1,
            }}
            transition={{
              duration: 1.25,
              ease: [0.65, 0, 0.35, 1],
            }}
            style={{ transformOrigin: "50% 42%" }}
            className="relative flex flex-col items-center w-[290px] sm:w-[420px] md:w-[500px] will-change-transform z-10"
          >
            {/* Laptop Lid / Bezel */}
            <motion.div
              animate={{
                borderColor: zooming ? "rgba(36, 61, 39, 0)" : "rgba(83, 103, 71, 0.6)",
              }}
              transition={{ duration: 0.5 }}
              className="relative w-full aspect-[16/10] rounded-t-2xl bg-[#1A2B1C] p-2 sm:p-3 border-[3px] border-[#536747]/60 shadow-[0_20px_50px_rgba(36,61,39,0.28)] overflow-hidden flex items-center justify-center"
            >
              {/* Webcam & Sensor */}
              <motion.div
                animate={{ opacity: zooming ? 0 : 1 }}
                transition={{ duration: 0.25 }}
                className="absolute top-1.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#9BA889]/70" />
                <span className="w-1 h-1 rounded-full bg-[#536747]" />
              </motion.div>

              {/* Inner Glass Display */}
              <div className="relative w-full h-full rounded-lg bg-[#F3EBDD] overflow-hidden flex items-center justify-center">
                {/* Subtle Glass Reflection Sheen */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25" />

                {/* Screen Content: Aamakya Branding */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{
                    opacity: zooming ? 0 : 1,
                    y: 0,
                  }}
                  transition={{
                    duration: zooming ? 0.35 : 0.7,
                    ease: "easeOut",
                  }}
                  className="relative z-10 flex flex-col items-center gap-3 sm:gap-4"
                >
                  <div className="relative w-52 h-18 sm:w-68 sm:h-24 rounded-xl overflow-hidden border border-[#243D27]/20 shadow-lg">
                    <Image
                      src="/images/logo-full.jpg"
                      alt="Aamakya Technologies - Build with us"
                      fill
                      sizes="(max-width: 640px) 208px, 272px"
                      className="object-cover"
                      priority
                    />
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Realistic Laptop Keyboard Deck & Chassis */}
            <motion.div
              animate={{ opacity: zooming ? 0 : 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative w-[114%] h-7 sm:h-9 rounded-b-2xl bg-gradient-to-b from-[#6B7E5E] via-[#536747] to-[#243D27] shadow-[0_18px_35px_rgba(36,61,39,0.32)] flex flex-col items-center justify-between py-1.5 px-8 border-t border-[#9BA889]/40"
            >
              {/* Subtle Keyboard Rows */}
              <div className="w-full flex flex-col gap-0.5 opacity-45">
                <div className="w-full h-1 rounded-sm bg-[#1A2B1C]" />
                <div className="w-[96%] mx-auto h-1 rounded-sm bg-[#1A2B1C]" />
              </div>
              {/* Trackpad & Front Lip Notch */}
              <div className="w-16 sm:w-20 h-1.5 rounded-full bg-[#1A2B1C]/60 border border-[#9BA889]/30" />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
