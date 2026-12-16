"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/content/navigation";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { audienceForPath, whatsappHref } from "@/lib/whatsapp";

type Props = {
  items: NavItem[];
  cta: { label: string; href: string };
  phone: { display: string; tel: string };
  whatsapp: { number: string; messages: Record<"employer" | "jobSeeker" | "general", string> };
};

/**
 * Full-screen mobile menu using the native <dialog> element, which provides
 * focus containment, Escape to close and an inert background.
 */
export function MobileMenu({ items, cta, phone, whatsapp }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const wa = whatsappHref(whatsapp.number, whatsapp.messages[audienceForPath(pathname)]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex size-11 items-center justify-center rounded-xl text-fg hover:bg-surface-alt"
        aria-label="Open menu"
        aria-haspopup="dialog"
      >
        <Menu className="size-6" aria-hidden="true" />
      </button>

      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        aria-label="Site menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-fg backdrop:bg-black/40"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <span className="font-display text-lg font-bold">Menu</span>
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex size-11 items-center justify-center rounded-xl hover:bg-surface-alt"
                aria-label="Close menu"
                autoFocus
              >
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
            <ul className="space-y-1">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="flex min-h-14 items-center rounded-xl px-3 font-display text-xl font-semibold aria-[current=page]:text-primary"
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <ul className="ms-3 mb-2 border-s border-border ps-3">
                      {item.children
                        .filter((c) => c.href !== item.href)
                        .map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={() => setOpen(false)}
                              aria-current={pathname === child.href ? "page" : undefined}
                              className="flex min-h-12 items-center rounded-lg px-3 text-[1.0625rem] text-muted aria-[current=page]:font-semibold aria-[current=page]:text-primary"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-3 border-t border-border p-5">
            <Link
              href={cta.href}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-5 font-semibold text-on-primary"
            >
              {cta.label}
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${phone.tel}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border-strong/60 font-semibold"
              >
                <Phone className="size-5" aria-hidden="true" /> Call
              </a>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0e6b4d] font-semibold text-white dark:bg-[#25d366] dark:text-[#06261a]"
              >
                <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
