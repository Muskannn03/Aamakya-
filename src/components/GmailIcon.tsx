import React from "react";

interface GmailIconProps {
  className?: string;
}

export default function GmailIcon({ className = "w-5 h-5" }: GmailIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M2 8.4v9.1A1.5 1.5 0 0 0 3.5 19H6v-7.6L2 8.4z"
      />
      <path
        fill="#34A853"
        d="M18 19h2.5a1.5 1.5 0 0 0 1.5-1.5V8.4l-4 3V19z"
      />
      <path
        fill="#FBBC04"
        d="M22 8.4V6.7c0-1.7-1.9-2.65-3.2-1.7L18 5.6v5.8l4-3z"
      />
      <path
        fill="#EA4335"
        d="M6 11.4V5.6l6 4.5 6-4.5v5.8l-6 4.5-6-4.5z"
      />
      <path
        fill="#C5221F"
        d="M2 8.4V6.7c0-1.7 1.9-2.65 3.2-1.7L6 5.6v5.8l-4-3z"
      />
    </svg>
  );
}
