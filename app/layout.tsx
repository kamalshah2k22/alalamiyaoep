import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ContactActions } from "@/components/layout/contact-actions";
import { RevealObserver } from "@/components/ui/reveal-observer";
import { themeInitScript } from "@/components/ui/theme-toggle";
import { JsonLd, organizationJsonLd } from "@/lib/seo";
import { getLicence, getSite } from "@/lib/data";
import { isLaunched, siteUrl } from "@/lib/env";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Al Alamiya Overseas Employment Promoters",
    template: "%s | Al Alamiya OEP",
  },
  description:
    "Licensed overseas employment promoter in Islamabad recruiting trade-tested Pakistani workers for employers in Saudi Arabia, the UAE, Qatar and Kuwait.",
  applicationName: "Al Alamiya OEP",
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    siteName: "Al Alamiya Overseas Employment Promoters",
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
  // Previews and review copies must not be indexed, whatever robots.txt says.
  ...(isLaunched ? {} : { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1211" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [site, licence] = await Promise.all([getSite(), getLicence()]);
  return (
    <html lang="en-GB" dir="ltr" className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only-focusable fixed start-3 top-3 z-50 rounded-lg bg-primary px-4 py-3 font-semibold text-on-primary"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <ContactActions
          phone={site.phones[0]}
          whatsapp={{ number: site.whatsapp.value, messages: site.whatsappMessages }}
        />
        <RevealObserver />
        <JsonLd data={organizationJsonLd(site, licence)} />
      </body>
    </html>
  );
}
