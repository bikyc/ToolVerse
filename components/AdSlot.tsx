import React from "react";

interface AdSlotProps {
  position: "top-banner" | "sidebar" | "below-tool" | "footer";
}

export default function AdSlot({ position }: AdSlotProps) {
  const sizeClasses = {
    "top-banner": "w-full max-w-[728px] h-[90px] mx-auto hidden md:flex",
    "sidebar": "w-[300px] h-[250px] hidden lg:flex",
    "below-tool": "w-full max-w-[336px] h-[280px] mx-auto flex md:max-w-[728px] md:h-[90px]",
    "footer": "w-full max-w-[728px] h-[90px] mx-auto flex h-[50px] md:h-[90px]"
  };

  const textSizes = {
    "top-banner": "728 × 90 Responsive Ad",
    "sidebar": "300 × 250 Sidebar Ad",
    "below-tool": "336 × 280 / 728 × 90 Ad",
    "footer": "728 × 90 Footer Ad"
  };

  return (
    <div
      className={`my-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 flex flex-col items-center justify-center text-xs text-slate-400 dark:text-slate-600 transition-all duration-300 select-none shadow-sm ${sizeClasses[position]}`}
      aria-hidden="true"
    >
      <span className="font-semibold uppercase tracking-wider text-[10px] opacity-75 mb-1">
        Sponsored Advertisement
      </span>
      <span>{textSizes[position]}</span>
    </div>
  );
}
