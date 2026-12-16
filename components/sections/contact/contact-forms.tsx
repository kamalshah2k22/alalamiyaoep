"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Briefcase, HardHat } from "lucide-react";
import { cx } from "@/lib/cx";
import { EmployerForm, SeekerForm } from "./forms";

export type FormOptions = {
  countries: string[];
  trades: string[];
  timelines: string[];
  experience: string[];
  privacyNote: string;
};

const TABS = [
  { id: "request-manpower", label: "Request manpower", Icon: Briefcase },
  { id: "register-interest", label: "Register interest", Icon: HardHat },
] as const;
type TabId = (typeof TABS)[number]["id"];

/**
 * Two forms in accessible tabs. The URL hash (#request-manpower or
 * #register-interest) selects a tab, so other pages can link straight to a form.
 */
export function ContactForms({
  labels,
  options,
}: {
  labels: { employer: string; seeker: string };
  options: FormOptions;
}) {
  const [active, setActive] = useState<TabId>("request-manpower");
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    "request-manpower": null,
    "register-interest": null,
  });
  const names: Record<TabId, string> = { "request-manpower": labels.employer, "register-interest": labels.seeker };

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1);
      if (h === "request-manpower" || h === "register-interest") {
        setActive(h);
        document.getElementById("contact-forms")?.scrollIntoView({ block: "start" });
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  function select(id: TabId, focus = false) {
    setActive(id);
    history.replaceState(null, "", `#${id}`);
    if (focus) tabRefs.current[id]?.focus();
  }

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const i = TABS.findIndex((t) => t.id === active);
    const rtl = document.documentElement.dir === "rtl";
    const next =
      e.key === (rtl ? "ArrowLeft" : "ArrowRight") ? 1 : e.key === (rtl ? "ArrowRight" : "ArrowLeft") ? -1 : 0;
    if (next) {
      e.preventDefault();
      select(TABS[(i + next + TABS.length) % TABS.length].id, true);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      select(TABS[e.key === "Home" ? 0 : TABS.length - 1].id, true);
    }
  }

  return (
    <div id="contact-forms" className="scroll-mt-24">
      {/* Anchor targets so /contact#request-manpower and #register-interest resolve. */}
      <span id="request-manpower" className="sr-only" />
      <span id="register-interest" className="sr-only" />
      <div
        role="tablist"
        aria-label="Choose a form"
        className="grid grid-cols-2 gap-1 rounded-2xl border border-border bg-surface-alt p-1"
        onKeyDown={onKey}
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[t.id] = el;
            }}
            id={`tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={active === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            onClick={() => select(t.id)}
            className={cx(
              "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 text-[0.9375rem] font-semibold transition-colors",
              active === t.id ? "bg-surface text-primary shadow-card" : "text-muted hover:text-fg",
            )}
          >
            <t.Icon className="size-5" aria-hidden="true" />
            {names[t.id]}
          </button>
        ))}
      </div>

      {TABS.map((t) => (
        <div
          key={t.id}
          id={`panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${t.id}`}
          hidden={active !== t.id}
          tabIndex={0}
          className="mt-6 focus-visible:outline-offset-4"
        >
          {t.id === "request-manpower" ? <EmployerForm options={options} /> : <SeekerForm options={options} />}
        </div>
      ))}
    </div>
  );
}
