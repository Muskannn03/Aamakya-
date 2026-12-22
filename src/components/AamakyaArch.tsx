import React from "react";

interface AamakyaArchProps {
  variant?: "dark" | "light";
  className?: string;
}

export default function AamakyaArch({
  variant = "dark",
  className = "",
}: AamakyaArchProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={`relative flex items-center justify-center shrink-0 select-none ${className}`}
      aria-hidden="true"
    >
      <div
        className={`absolute inset-0 rounded-t-full border-2 ${
          isDark ? "border-[#9BA889]/40" : "border-[#F3EBDD]/25"
        }`}
      />
      <div
        className={`absolute inset-3 rounded-t-full border ${
          isDark ? "border-[#536747]/25" : "border-[#F3EBDD]/15"
        }`}
      />
      <div
        className={`w-14 h-20 rounded-t-full relative flex items-center justify-center shadow-md ${
          isDark ? "bg-[#243D27]" : "bg-[#F3EBDD]"
        }`}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#D9AD45] translate-x-2" />
      </div>
    </div>
  );
}
