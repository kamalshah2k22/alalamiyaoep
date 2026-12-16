"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A derived statistic with a short count-up when it scrolls into view.
 * Only pass values computed from content data (see getStats in lib/data).
 * The final value is rendered on the server, so it is correct without JavaScript.
 */
export function StatBlock({ value, label, accent = false }: { value: number; label: string; accent?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || value < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // already visible: keep final value
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 700;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          setShown(Math.max(1, Math.round(value * (1 - Math.pow(1 - p, 3)))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setShown(1);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <div>
      <span
        ref={ref}
        className={`block font-display text-[2.25rem] leading-none font-bold tabular-nums md:text-[2.75rem] ${accent ? "text-accent-text" : "text-primary"}`}
        aria-hidden="true"
      >
        {shown}
      </span>
      <span className="mt-2 block text-[0.9375rem] text-muted">
        <span className="sr-only">{value} </span>
        {label}
      </span>
    </div>
  );
}
