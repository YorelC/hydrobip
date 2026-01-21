import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";

import "./globals.css";

import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from './seo-config';

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap"
});

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: SITE_NAME,
  url: SITE_URL,
  applicationCategory: 'HealthApplication',
  description: SITE_DESCRIPTION,
  operatingSystem: 'Web',
  inLanguage: 'fr-FR',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'EUR'
  }
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - Rappels d'hydratation intelligents`,
    template: `%s | ${SITE_NAME}`
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "hydratation",
    "rappel",
    "timer",
    "productivité",
    "bien-être",
    "santé"
  ],
  authors: [{ name: "Hydrobip" }],
  creator: "Hydrobip",
  publisher: "Hydrobip",
  alternates: {
    canonical: SITE_URL
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} - Rappels d'hydratation intelligents`,
    description: SITE_DESCRIPTION,
    locale: "fr_FR",
    images: [
      {
        url: `${SITE_URL}/og-cover.png`,
        width: 1200,
        height: 630,
        alt: "Interface Hydrobip"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    site: "@hydrobip",
    creator: "@hydrobip",
    title: `${SITE_NAME} - Rappels d'hydratation intelligents`,
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}/og-cover.png`]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: "index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1"
  },
  manifest: "/site.webmanifest",
  category: "productivity",
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#22d3ee",
  colorScheme: "dark"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="bg-slate-950">
      <body className={`${spaceGrotesk.variable} min-h-screen antialiased text-slate-100`}>
        <div id="hydro-background" aria-hidden="true" />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
