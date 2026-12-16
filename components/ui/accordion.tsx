import { Plus } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Accordion built on native <details>/<summary>: keyboard and screen reader
 * support with no client JavaScript.
 */
export function Accordion({ items }: { items: { id: string; title: ReactNode; content: ReactNode }[] }) {
  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-surface">
      {items.map((item) => (
        <details key={item.id} id={item.id} className="group px-5 md:px-7">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 text-start font-display text-[1.0625rem] font-semibold">
            <span>{item.title}</span>
            <span className="accordion-icon inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-transform duration-200">
              <Plus className="size-4" aria-hidden="true" />
            </span>
          </summary>
          <div className="pb-5 text-muted measure">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
