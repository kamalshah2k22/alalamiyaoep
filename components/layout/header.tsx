import { getNavigation, getSite } from "@/lib/data";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { DesktopNav } from "./desktop-nav";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { StickyHeader } from "./sticky-header";

export async function Header() {
  const [nav, site] = await Promise.all([getNavigation(), getSite()]);
  return (
    <StickyHeader>
      <Container className="flex h-[72px] items-center justify-between gap-4 transition-[height] duration-300 group-data-[scrolled]/header:h-[60px]">
        <Logo name={site.name.value} />
        <DesktopNav items={nav.main} />
        <div className="flex items-center gap-1.5">
          <ThemeToggle className="hidden lg:inline-flex" />
          <ButtonLink href={nav.cta.href} className="hidden sm:inline-flex">
            {nav.cta.label}
          </ButtonLink>
          <MobileMenu
            items={nav.main}
            cta={nav.cta}
            phone={site.phones[0]}
            whatsapp={{ number: site.whatsapp.value, messages: site.whatsappMessages }}
          />
        </div>
      </Container>
    </StickyHeader>
  );
}
