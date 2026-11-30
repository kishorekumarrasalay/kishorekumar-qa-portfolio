"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Ensures page reloads and URL navigations without a hash always start at the
 * top of the page rather than restoring a mid-page scroll position, while
 * landing cleanly at the start of any `#section` hash target.
 */
export default function ScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }

    const id = hash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "instant", block: "start" });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
