export const NAV_SCROLL_EVENT = "aamakya-nav-scroll";

let activeRafId: number | null = null;
let cleanupListeners: (() => void) | null = null;
let arrivalTimer: ReturnType<typeof setTimeout> | null = null;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function stopActiveScroll(sectionId?: string) {
  if (activeRafId !== null) {
    cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }
  if (cleanupListeners) {
    cleanupListeners();
    cleanupListeners = null;
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(NAV_SCROLL_EVENT, {
        detail: { active: false, sectionId: sectionId ?? null },
      })
    );
  }
}

function triggerSectionArrival(el: HTMLElement) {
  if (arrivalTimer) {
    clearTimeout(arrivalTimer);
  }
  document
    .querySelectorAll<HTMLElement>("[data-nav-arrive]")
    .forEach((node) => node.removeAttribute("data-nav-arrive"));

  // Force reflow so re-clicking the same section replays cleanly
  void el.offsetWidth;
  el.setAttribute("data-nav-arrive", "true");

  arrivalTimer = setTimeout(() => {
    el.removeAttribute("data-nav-arrive");
    arrivalTimer = null;
  }, 750);
}

export function scrollToSection(
  sectionId: string,
  options?: { updateHash?: boolean }
) {
  if (typeof window === "undefined") return false;
  const target = document.getElementById(sectionId);
  if (!target) return false;

  const updateHash = options?.updateHash ?? true;
  if (updateHash && window.location.hash !== `#${sectionId}`) {
    window.history.pushState(null, "", `#${sectionId}`);
  }

  stopActiveScroll(sectionId);

  const header = document.querySelector("header");
  const measuredHeader = header ? Math.round(header.getBoundingClientRect().height) : 64;
  const headerOffset = Math.min(80, Math.max(52, measuredHeader));

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const startY = window.scrollY;
  const rawTargetY = target.getBoundingClientRect().top + startY - headerOffset;
  const targetY = Math.max(0, Math.min(maxScroll, rawTargetY));
  const delta = targetY - startY;

  const prefersReducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || Math.abs(delta) < 6) {
    window.scrollTo({ top: targetY, behavior: "instant" });
    if (!prefersReducedMotion) triggerSectionArrival(target);
    window.dispatchEvent(
      new CustomEvent(NAV_SCROLL_EVENT, {
        detail: { active: false, sectionId },
      })
    );
    return true;
  }

  window.dispatchEvent(
    new CustomEvent(NAV_SCROLL_EVENT, {
      detail: { active: true, sectionId },
    })
  );

  // Start the subtle arrival settle as the section comes into view
  let arrivalTriggered = false;
  const duration = Math.min(720, Math.max(460, Math.abs(delta) * 0.22));
  const startTime = performance.now();

  const onUserInterrupt = () => stopActiveScroll(sectionId);
  const onVisibilityChange = () => {
    if (document.hidden) stopActiveScroll(sectionId);
  };
  window.addEventListener("wheel", onUserInterrupt, { passive: true, once: true });
  window.addEventListener("touchmove", onUserInterrupt, { passive: true, once: true });
  document.addEventListener("visibilitychange", onVisibilityChange);
  cleanupListeners = () => {
    window.removeEventListener("wheel", onUserInterrupt);
    window.removeEventListener("touchmove", onUserInterrupt);
    document.removeEventListener("visibilitychange", onVisibilityChange);
  };

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(progress);

    window.scrollTo({
      top: startY + delta * eased,
      behavior: "instant",
    });

    if (!arrivalTriggered && progress >= 0.62) {
      arrivalTriggered = true;
      triggerSectionArrival(target);
    }

    if (progress < 1) {
      activeRafId = requestAnimationFrame(step);
    } else {
      stopActiveScroll(sectionId);
    }
  };

  activeRafId = requestAnimationFrame(step);
  return true;
}

export function scrollToTop() {
  if (typeof window === "undefined") return;
  if (window.location.hash) {
    window.history.pushState(null, "", window.location.pathname);
  }
  stopActiveScroll("");

  const startY = window.scrollY;
  const prefersReducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || startY < 6) {
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }

  window.dispatchEvent(
    new CustomEvent(NAV_SCROLL_EVENT, {
      detail: { active: true, sectionId: "" },
    })
  );

  const duration = Math.min(680, Math.max(420, startY * 0.22));
  const startTime = performance.now();

  const onUserInterrupt = () => stopActiveScroll("");
  const onVisibilityChange = () => {
    if (document.hidden) stopActiveScroll("");
  };
  window.addEventListener("wheel", onUserInterrupt, { passive: true, once: true });
  window.addEventListener("touchmove", onUserInterrupt, { passive: true, once: true });
  document.addEventListener("visibilitychange", onVisibilityChange);
  cleanupListeners = () => {
    window.removeEventListener("wheel", onUserInterrupt);
    window.removeEventListener("touchmove", onUserInterrupt);
    document.removeEventListener("visibilitychange", onVisibilityChange);
  };

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(progress);
    window.scrollTo({
      top: startY * (1 - eased),
      behavior: "instant",
    });
    if (progress < 1) {
      activeRafId = requestAnimationFrame(step);
    } else {
      stopActiveScroll("");
    }
  };

  activeRafId = requestAnimationFrame(step);
}
