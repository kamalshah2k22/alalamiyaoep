import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, revealDelay } from "@/components/ui/layout";
import { IconTile } from "@/components/ui/icon";

/** A grid of navigation cards; the whole card is the link target. */
export function LinkCards({
  cards,
  columns = 3,
}: {
  cards: readonly { href: string; title: string; text: string; icon: string }[];
  columns?: 2 | 3;
}) {
  return (
    <ul className={`grid gap-5 ${columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {cards.map((c, i) => (
        <li key={c.href} data-reveal suppressHydrationWarning style={revealDelay(i)} className="h-full">
          <Card interactive className="group flex h-full flex-col">
            <IconTile name={c.icon} />
            <h3 className="mt-5 text-h3">
              <Link href={c.href} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none">
                {c.title}
              </Link>
            </h3>
            <p className="mt-2 flex-1 text-muted">{c.text}</p>
            <span
              aria-hidden="true"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              Open
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
            </span>
          </Card>
        </li>
      ))}
    </ul>
  );
}
