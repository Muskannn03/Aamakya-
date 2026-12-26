"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Invisible anti-spam hook:
 * - Fetches a stateless HMAC-signed single-use formToken bound to User-Agent + issuedAt.
 * - Counts genuine user interactions (pointer/key events) inside the form.
 * - Zero visible friction or math puzzles for real visitors.
 */
export function useSpamShield() {
  const tokenRef = useRef<string>("");
  const formStartedAtRef = useRef<number>(0);
  const interactionsRef = useRef<number>(0);
  const abortRef = useRef<AbortController | null>(null);

  const loadToken = useCallback(async (): Promise<string> => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/enquiry/challenge", {
        method: "GET",
        cache: "no-store",
        signal: controller.signal,
      });
      if (!res.ok) return "";
      const data = (await res.json()) as { token?: string };
      if (data.token) {
        tokenRef.current = data.token;
        return data.token;
      }
    } catch {
      // Ignore abort/network errors; submit path will retry once if empty.
    }
    return "";
  }, []);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
    interactionsRef.current = 0;
    const timer = window.setTimeout(() => {
      void loadToken();
    }, 0);
    return () => {
      window.clearTimeout(timer);
      abortRef.current?.abort();
    };
  }, [loadToken]);

  const registerInteraction = useCallback(() => {
    interactionsRef.current = Math.min(100, interactionsRef.current + 1);
  }, []);

  const resetShield = useCallback(() => {
    formStartedAtRef.current = Date.now();
    interactionsRef.current = 0;
    tokenRef.current = "";
    void loadToken();
  }, [loadToken]);

  const getPayload = useCallback(async () => {
    let token = tokenRef.current;
    if (!token) {
      token = await loadToken();
    }
    return {
      formToken: token,
      formStartedAt: formStartedAtRef.current,
      interactionCount: interactionsRef.current,
    };
  }, [loadToken]);

  return {
    registerInteraction,
    resetShield,
    loadToken,
    getPayload,
  };
}
