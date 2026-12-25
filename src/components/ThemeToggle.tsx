"use client";

import React, { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const THEME_STORAGE_KEY = "aamakya-theme";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY) callback();
  };
  const onThemeChange = () => callback();
  window.addEventListener("storage", onStorage);
  window.addEventListener("aamakya-theme-change", onThemeChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("aamakya-theme-change", onThemeChange);
  };
}

function getSnapshot(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot(): boolean {
  return false;
}

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    document.documentElement.style.colorScheme = nextDark ? "dark" : "light";
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    window.dispatchEvent(new Event("aamakya-theme-change"));
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border border-forest/20 bg-offwhite/70 text-forest hover:bg-beige hover:border-forest/35 dark:border-[#7BA895]/30 dark:bg-[#11261E] dark:hover:bg-[#173328] dark:hover:border-[#E2BD70]/55 active:scale-95 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50 focus-visible:ring-offset-2 focus-visible:ring-offset-offwhite shrink-0 ${className}`}
    >
      {isDark ? (
        <Sun className="w-[17px] h-[17px] text-[#D9AD45]" aria-hidden="true" />
      ) : (
        <Moon className="w-[17px] h-[17px]" aria-hidden="true" />
      )}
    </button>
  );
}
