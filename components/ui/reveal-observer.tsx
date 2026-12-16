"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One observer for the whole site. Elements opt in with `data-reveal` (fade and
 * 12px rise) or `data-reveal="line"` (timeline draw). Elements already in view
 * when the page first loads are shown immediately, so there is no flash and no
 * delay to the largest contentful paint. Reduced motion shows everything at once.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-revealed", ""));
      return;
    }

    if (!root.classList.contains("reveal-ready")) {
      const vh = window.innerHeight;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) el.setAttribute("data-revealed", "");
      }
      root.classList.add("reveal-ready");
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    els.forEach((el) => {
      if (!el.hasAttribute("data-revealed")) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
