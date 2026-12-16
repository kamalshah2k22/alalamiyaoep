"use client";

import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { audienceForPath, whatsappHref } from "@/lib/whatsapp";

type Props = {
  phone: { display: string; tel: string };
  whatsapp: { number: string; messages: Record<"employer" | "jobSeeker" | "general", string> };
};

/**
 * Persistent contact actions.
 * - Mobile: a sticky bottom bar with Call and WhatsApp.
 * - Desktop: a floating WhatsApp button.
 * The prefilled WhatsApp message depends on the section being viewed.
 */
export function ContactActions({ phone, whatsapp }: Props) {
  const pathname = usePathname();
  const href = whatsappHref(whatsapp.number, whatsapp.messages[audienceForPath(pathname)]);

  return (
    <>
      <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-border bg-bg/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2">
          <a
            href={`tel:${phone.tel}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border-strong/60 bg-surface font-semibold text-fg"
          >
            <Phone className="size-5 text-primary" aria-hidden="true" />
            Call us
          </a>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0e6b4d] font-semibold text-white dark:bg-[#25d366] dark:text-[#06261a]"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="no-print fixed end-6 bottom-6 z-30 hidden min-h-12 items-center gap-2 rounded-full bg-[#0e6b4d] ps-4 pe-5 font-semibold text-white shadow-[0_10px_30px_-10px_rgb(0_0_0/0.45)] transition-transform hover:-translate-y-0.5 md:inline-flex dark:bg-[#25d366] dark:text-[#06261a]"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        WhatsApp us
        <span className="sr-only"> (opens WhatsApp)</span>
      </a>
    </>
  );
}
