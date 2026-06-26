"use client";

import React, { useEffect } from "react";

interface AdSlotProps {
  position: "top-banner" | "sidebar" | "below-tool" | "footer";
}

export default function AdSlot({ position }: AdSlotProps) {
  useEffect(() => {
    // Only execute on client side when window.adsbygoogle is available
    try {
      const adsbygoogle = (window as any).adsbygoogle || [];
      adsbygoogle.push({});
    } catch (err) {
      console.warn("AdSense push warning:", err);
    }
  }, []);

  const sizeClasses = {
    "top-banner": "w-full max-w-[728px] min-h-[90px] mx-auto hidden md:flex",
    "sidebar": "w-[300px] min-h-[250px] hidden lg:flex",
    "below-tool": "w-full max-w-[336px] min-h-[280px] mx-auto flex md:max-w-[728px] md:min-h-[90px]",
    "footer": "w-full max-w-[728px] min-h-[90px] mx-auto flex min-h-[50px] md:min-h-[90px]"
  };

  // Maps position keys to fallback generic responsive formats
  return (
    <div className={`my-6 overflow-hidden flex justify-center items-center ${sizeClasses[position]}`} aria-label="Advertisement">
      <ins
        className="adsbygoogle"
        style={{ display: "block", width: "100%" }}
        data-ad-client="ca-pub-6632732217325793"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
