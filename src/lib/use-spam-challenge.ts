"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Invisible anti-spam hook:
 * - Immediately fetches a stateless HMAC-signed single-use formToken bound to User-Agent + server issuedAt.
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
      // Ignore abort/network errors; submit path will notify cleanly if empty.
    }
    return "";
  }, []);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
    interactionsRef.current = 0;
    void loadToken();
    return () => {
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
    if (!tokenRef.current) {
      await loadToken();
      return {
        ready: false as const,
        formToken: "",
        formStartedAt: formStartedAtRef.current,
        interactionCount: interactionsRef.current,
      };
    }
    return {
      ready: true as const,
      formToken: tokenRef.current,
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
