"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Header wrapper that becomes compact, with a border, once the page is scrolled. */
export function StickyHeader({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled ? "" : undefined}
      className="group/header sticky top-0 z-40 border-b border-transparent bg-bg/85 backdrop-blur-md transition-[border-color,background-color] duration-300 data-[scrolled]:border-border data-[scrolled]:bg-bg/95"
    >
      {children}
    </header>
  );
}
