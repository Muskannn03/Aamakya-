"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useSpamChallenge() {
  const [question, setQuestion] = useState("");
  const [token, setToken] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const formStartedAtRef = useRef<number>(0);
  const abortRef = useRef<AbortController | null>(null);

  const loadChallenge = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setAnswer("");
    setError("");
    try {
      const res = await fetch("/api/enquiry/challenge", {
        method: "GET",
        cache: "no-store",
        signal: controller.signal,
      });
      if (!res.ok) {
        setError("Unable to load verification check. Please refresh.");
        return;
      }
      const data = (await res.json()) as { question?: string; token?: string };
      if (data.question && data.token) {
        setQuestion(data.question);
        setToken(data.token);
      } else {
        setError("Unable to load verification check. Please refresh.");
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setError("Unable to load verification check. Please refresh.");
    } finally {
      if (abortRef.current === controller) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
    const timer = window.setTimeout(() => {
      void loadChallenge();
    }, 0);
    return () => {
      window.clearTimeout(timer);
      abortRef.current?.abort();
    };
  }, [loadChallenge]);

  const resetTimerAndChallenge = useCallback(() => {
    formStartedAtRef.current = Date.now();
    void loadChallenge();
  }, [loadChallenge]);

  return {
    question,
    token,
    answer,
    setAnswer,
    loading,
    error,
    setError,
    formStartedAtRef,
    loadChallenge,
    resetTimerAndChallenge,
  };
}
