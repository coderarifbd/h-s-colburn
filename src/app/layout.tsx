import type { Metadata } from "next";
import { Cormorant_Garamond, Libre_Baskerville, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { MotionProvider } from "@/components/MotionPrimitives";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-libre-baskerville",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.siteUrl),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  robots: siteConfig.isPubliclyPublished
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.brand.siteUrl,
    siteName: `${siteConfig.brand.name} — ${siteConfig.brand.subtitle}`,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [
      {
        url: "/brand/hsc-social-share.svg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.brand.name} — ${siteConfig.brand.subtitle}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: ["/brand/hsc-social-share.svg"],
  },
  icons: {
    icon: [
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const legalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: siteConfig.brand.legalEntity,
    alternateName: `${siteConfig.brand.name} — ${siteConfig.brand.subtitle}`,
    description: siteConfig.seo.description,
    url: siteConfig.brand.siteUrl,
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      postOfficeBoxNumber: siteConfig.contact.mailingAddress.line1,
      addressLocality: "Englewood",
      addressRegion: "FL",
      postalCode: "34295-1865",
      addressCountry: "US",
    },
    areaServed: {
      "@type": "State",
      name: "Florida",
    },
    founder: {
      "@type": "Person",
      name: siteConfig.attorney.fullName,
      jobTitle: siteConfig.attorney.title,
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: siteConfig.attorney.educationInstitution,
      },
      sameAs: [siteConfig.attorney.floridaBarProfileUrl],
    },
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${libreBaskerville.variable} ${manrope.variable}`}
    >
      <body className="antialiased bg-warm-ivory text-body-text">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-racing-green focus:text-warm-ivory focus:px-4 focus:py-2 focus:text-sm focus:border focus:border-antique-brass"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(legalServiceSchema) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
