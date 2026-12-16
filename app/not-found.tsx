import type { Metadata } from "next";
import { Container } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { LinkCards } from "@/components/sections/link-cards";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const cards = [
  {
    href: "/employers",
    title: "For employers",
    text: "Services, destinations and how to request manpower.",
    icon: "briefcase",
  },
  {
    href: "/job-seekers",
    title: "For job seekers",
    text: "The recruitment process, trades and how to stay safe.",
    icon: "hard-hat",
  },
  { href: "/contact", title: "Contact us", text: "Call, WhatsApp or send us a message.", icon: "phone" },
];

export default function NotFound() {
  return (
    <Container className="py-16 md:py-24">
      <p className="font-display text-sm font-semibold tracking-[0.08em] text-accent-text uppercase">Error 404</p>
      <h1 className="mt-3 text-h1">We could not find that page</h1>
      <p className="mt-4 text-lead text-muted measure">
        The page may have moved when we rebuilt our website. These links should help you find what you need.
      </p>
      <ButtonLink href="/" className="mt-8">
        Go to the home page
      </ButtonLink>
      <div className="mt-14">
        <LinkCards cards={cards} />
      </div>
    </Container>
  );
}
