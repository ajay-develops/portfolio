import { CookieConsent } from "@/components/cookie-consent";
import Navbar from "@/components/navbar";
import { PageTransition } from "@/components/page-transition";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { ogDefaults } from "@/lib/og-metadata";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { Analytics } from "@vercel/analytics/next";

const siteTitle = DATA.seoTitle;
const currentJob = DATA.work[0];
// Only the live site reports to Google Analytics, not local or preview builds.
const isLiveSite = process.env.VERCEL_ENV === "production";

// Structured data so search engines understand who this is and what's offered.
const jsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${DATA.url}/#person`,
      name: DATA.name,
      alternateName: DATA.brand,
      jobTitle: DATA.role,
      worksFor: {
        "@type": "Organization",
        name: currentJob.company,
        url: currentJob.href,
      },
      alumniOf: DATA.education.map(({ school, href }) => ({
        "@type": "CollegeOrUniversity",
        name: school,
        url: href,
      })),
      knowsAbout: DATA.skills.map((skill) => skill.name),
      url: DATA.url,
      image: `${DATA.url}${DATA.avatarUrl}`,
      email: `mailto:${DATA.contact.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chandigarh",
        addressCountry: "IN",
      },
      sameAs: Object.values(DATA.contact.social)
        .map((social) => social.url)
        .filter((url) => url.startsWith("http")),
    },
    {
      "@type": "WebSite",
      "@id": `${DATA.url}/#website`,
      name: DATA.brand,
      alternateName: DATA.name,
      url: DATA.url,
      publisher: { "@id": `${DATA.url}/#person` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${DATA.url}/#service`,
      name: DATA.brand,
      url: DATA.url,
      image: `${DATA.url}/opengraph-image`,
      email: `mailto:${DATA.contact.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chandigarh",
        addressCountry: "IN",
      },
      founder: { "@id": `${DATA.url}/#person` },
      areaServed: "Worldwide",
      description: DATA.description,
      priceRange: `From $${DATA.pricing.hourlyRateUsd}/hour`,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: DATA.services.map(({ title, description }) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: title, description },
        })),
      },
    },
  ],
}).replace(/</g, "\\u003c");

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: siteTitle,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  openGraph: {
    ...ogDefaults,
    title: siteTitle,
    description: DATA.description,
    url: DATA.url,
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: siteTitle,
    description: DATA.description,
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative",
          geist.variable,
          geistMono.variable,
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <TooltipProvider delayDuration={0}>
            <div className="absolute inset-0 top-0 left-0 right-0 h-[100px] overflow-hidden z-0">
              <FlickeringGrid
                className="h-full w-full"
                squareSize={2}
                gridGap={2}
                style={{
                  maskImage: "linear-gradient(to bottom, black, transparent)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black, transparent)",
                }}
              />
            </div>
            <div className="relative z-10 max-w-2xl mx-auto py-12 pb-24 sm:py-24 px-6">
              {children}
              <footer className="mt-16 flex justify-center gap-4 text-xs text-muted-foreground">
                <Link
                  href="/privacy"
                  className="rounded-sm underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Privacy
                </Link>
                {isLiveSite && <CookieConsent />}
              </footer>
            </div>
            <PageTransition />
            <Navbar />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: jsonLd }}
            />
            <Analytics />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
