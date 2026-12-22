import React from "react";

interface MotifProps {
  className?: string;
}

export function LeafMotif({ className = "" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M22 102 C44 76, 68 48, 92 18"
        stroke="#536747"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M40 80 C28 66, 30 48, 38 40 C46 52, 46 68, 40 80 Z" fill="#536747" />
      <path d="M56 62 C68 58, 82 62, 88 68 C74 74, 62 72, 56 62 Z" fill="#536747" />
      <path d="M68 46 C58 34, 60 22, 66 16 C74 26, 74 36, 68 46 Z" fill="#536747" />
      <path d="M78 34 C90 30, 102 32, 108 38 C96 44, 86 42, 78 34 Z" fill="#536747" />
    </svg>
  );
}

export function QuarterArcMotif({ className = "" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 140 120"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M 18 110 A 100 100 0 0 1 118 10"
        stroke="#9BA889"
        strokeWidth="2"
      />
      <path
        d="M 32 110 A 86 86 0 0 1 118 24"
        stroke="#9BA889"
        strokeWidth="2"
      />
      <path d="M 48 110 A 70 70 0 0 1 118 40 L 118 110 Z" fill="#536747" />
    </svg>
  );
}

export function OrbitDotMotif({ className = "" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 160 120"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <circle cx="62" cy="72" r="36" fill="#9BA889" fillOpacity="0.45" />
      <path
        d="M 96 92 A 38 38 0 1 1 132 54"
        stroke="#243D27"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="110" cy="82" r="8" fill="#D9AD45" />
    </svg>
  );
}

export function DotGridMotif({ className = "" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {[18, 44, 70].map((cy, r) =>
        [18, 44, 70, 96].map((cx, c) => (
          <circle
            key={`${r}-${c}`}
            cx={cx}
            cy={cy}
            r="4.5"
            fill="#536747"
            fillOpacity={0.45 + c * 0.15}
          />
        ))
      )}
    </svg>
  );
}

export function GeoSquaresMotif({ className = "" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 150 130"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <rect
        x="58"
        y="40"
        width="68"
        height="68"
        rx="14"
        fill="#9BA889"
        fillOpacity="0.5"
      />
      <rect
        x="22"
        y="16"
        width="68"
        height="68"
        rx="14"
        stroke="#243D27"
        strokeWidth="2"
      />
      <rect x="44" y="72" width="26" height="26" rx="6" fill="#D9AD45" />
    </svg>
  );
}
