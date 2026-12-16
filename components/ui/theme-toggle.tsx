"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import { cx } from "@/lib/cx";

const KEY = "theme";

function apply(theme: "light" | "dark") {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

/**
 * Light/dark toggle. The initial theme is applied before paint by the inline
 * script in app/layout.tsx (system preference unless the visitor chose one).
 * Icons swap with CSS, so server and client markup always match.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  useEffect(() => {
    // Follow system changes until the visitor makes an explicit choice.
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem(KEY)) apply(e.matches ? "dark" : "light");
      } catch {
        apply(e.matches ? "dark" : "light");
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  function toggle() {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    apply(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage unavailable: theme still changes for this page view */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={cx(
        "inline-flex size-11 items-center justify-center rounded-xl text-fg transition-colors hover:bg-surface-alt hover:text-primary",
        className,
      )}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
    >
      <Moon className="size-5 dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-5 dark:block" aria-hidden="true" />
    </button>
  );
}

/** Inline script that runs before first paint. Kept tiny and dependency-free. */
export const themeInitScript = `(function(){try{var d=document.documentElement;var t=null;try{t=localStorage.getItem("${KEY}")}catch(e){}var dark=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(dark)d.classList.add("dark");d.style.colorScheme=dark?"dark":"light"}catch(e){}})()`;
