"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ClickTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const handleGlobalClick = async (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Traverse up to find the closest element with a data-track attribute
      const trackEl = target.closest("[data-track]");
      if (trackEl) {
        const buttonName = trackEl.getAttribute("data-track") || "unnamed-btn";
        try {
          await fetch("/api/analytics", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              pathname: pathname,
              buttonId: buttonName,
              text: trackEl.textContent?.trim() || ""
            })
          });
        } catch (err) {
          // Fail silently in production
        }
      }
    };

    document.addEventListener("click", handleGlobalClick);
    return () => {
      document.removeEventListener("click", handleGlobalClick);
    };
  }, [pathname]);

  return null;
}
