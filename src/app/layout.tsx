import type { Metadata } from "next";
import Link from "next/link";
import { Instrument_Serif, Geist, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AnalyticsConsent } from "@/components/AnalyticsConsent";
import { Background } from "@/components/Background";
import HyperModeToggle from "@/components/HyperModeToggle";
import CommandPalette from "@/components/CommandPalette";
import RecruiterModal from "@/components/RecruiterModal";
import { profile } from "@/data/resume";
import { IconProvider } from "@/components/IconProvider";
import { RevealObserver } from "@/components/RevealObserver";
import { getSiteUrl } from "@/lib/site";
import { getPersonSchema, getWebsiteSchema } from "@/lib/seo";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover" as const,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBFBFA" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0E0D" },
  ],
};

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pragadeeswaran K — AI/ML Engineer | Human-Centered AI",
    template: "%s — Pragadeeswaran K",
  },
  description:
    "Pragadeeswaran K — AI/ML engineer building human-centered AI. Computer vision, deep learning and efficient ML systems. Portfolio of projects & research.",
  alternates: {
    canonical: "/",
    languages: { en: "/" },
    types: {
      "text/markdown": "/index.md",
    },
  },
  keywords: [
    "AI Engineer",
    "Machine Learning",
    "Computer Vision",
    "Deep Learning",
    "Reinforcement Learning",
    "PyTorch",
    "TensorFlow",
    "OpenCV",
    "RAPIDS",
    "Next.js",
    "Portfolio",
    "Pragadeeswaran",
    "AI Researcher",
    "ML Systems",
    "Data Science",
    "Neural Networks",
    "Image Processing",
  ],
  authors: [{ name: "Pragadeeswaran K", url: "https://github.com/Pragadees15" }],
  creator: "Pragadeeswaran K",
  publisher: "Pragadeeswaran K",
  applicationName: "Pragadeeswaran Portfolio",
  category: "Portfolio",
  classification: "Technology Portfolio",
  openGraph: {
    title: "Pragadeeswaran K — AI/ML Engineer | Human-Centered AI",
    description:
      "Pragadeeswaran K — AI/ML engineer building human-centered AI. Computer vision, deep learning and efficient ML systems (CGPA 9.39/10).",
    url: siteUrl,
    siteName: "Pragadeeswaran K Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Pragadeeswaran K — AI/ML Engineer Portfolio",
        type: "image/png",
      },
      {
        url: `${siteUrl}/avatar`,
        width: 400,
        height: 400,
        alt: "Pragadeeswaran K — Profile Picture",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pragadeeswaran K — AI/ML Engineer | Human-Centered AI",
    description:
      "Pragadeeswaran K — AI/ML engineer building human-centered AI. Computer vision, deep learning and efficient ML systems (CGPA 9.39/10).",
    images: [
      {
        url: `${siteUrl}/twitter-image`,
        width: 1200,
        height: 630,
        alt: "Pragadeeswaran K — AI/ML Engineer",
      },
      {
        url: `${siteUrl}/avatar`,
        width: 400,
        height: 400,
        alt: "Pragadeeswaran K — Profile Picture",
      },
    ],
    creator: "@pragadees15",
    site: "@pragadees15",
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
  // Search-engine ownership verification. These render only when the matching
  // env var is set (e.g. in Vercel project settings), so local/dev HTML stays
  // clean. Add the token from Google Search Console / Bing Webmaster / Yandex.
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.YANDEX_VERIFICATION
      ? { yandex: process.env.YANDEX_VERIFICATION }
      : {}),
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
  icons: {
    icon: [
      { url: "/icon?v=1", type: "image/png", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon", type: "image/png" },
    ],
    apple: [
      {
        url: "/apple-icon?v=1",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    shortcut: [
      {
        url: "/icon?v=1",
        type: "image/png",
      },
    ],
  },
  manifest: "/site.webmanifest",
  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
  },
  other: {
    "msapplication-TileColor": "#FBFBFA",
    "apple-mobile-web-app-capable": "yes",
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "article:author": "Pragadeeswaran K",
    "profile:first_name": "Pragadeeswaran",
    "profile:last_name": "K",
    "profile:username": "pragadees15",
    // Geo meta tags — help local SEO + region-targeted indexing.
    "geo.region": "IN-TN",
    "geo.placename": "Tiruvannamalai",
    "geo.position": "12.2253;79.0747",
    ICBM: "12.2253, 79.0747",
    // Dublin Core — older but still consumed by some scanners and academic
    // search engines, helps establish authorship + topic.
    "DC.title": "Pragadeeswaran K — AI/ML Engineer Portfolio",
    "DC.creator": "Pragadeeswaran K",
    "DC.subject":
      "Artificial Intelligence, Machine Learning, Computer Vision, Deep Learning, Reinforcement Learning",
    "DC.description":
      "Editorial portfolio of Pragadeeswaran K — AI/ML engineer building human-centered AI.",
    "DC.publisher": "Pragadeeswaran K",
    "DC.language": "en-US",
    "DC.type": "InteractiveResource",
    "DC.format": "text/html",
    "DC.identifier": siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/*
          Preconnect / dns-prefetch — open the TCP+TLS handshake to external
          CDNs early so logos, GitHub avatars and brand icons render without a
          visible delay. This also improves LCP on slow networks, which feeds
          back into Core Web Vitals and SEO ranking signals.
        */}
        <link rel="preconnect" href="https://avatars.githubusercontent.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://avatars.githubusercontent.com" />
        <link rel="dns-prefetch" href="https://opengraph.githubassets.com" />
        <link rel="dns-prefetch" href="https://logo.clearbit.com" />
        <link rel="dns-prefetch" href="https://blogger.googleusercontent.com" />
        <link rel="me" href={profile.github} />
        <link rel="me" href={profile.linkedin} />
        <link rel="author" href={`${siteUrl}/#person`} />
        <link rel="describedby" href={`${siteUrl}/llms.txt`} />
        <link rel="alternate" type="text/plain" title="LLM Context" href={`${siteUrl}/llms.txt`} />
        <link rel="alternate" type="text/plain" title="LLM Full Context" href={`${siteUrl}/llms-full.txt`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getPersonSchema(siteUrl, `${siteUrl}/avatar`)),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getWebsiteSchema(siteUrl)),
          }}
        />
      </head>
      <body
        className={`${instrumentSerif.variable} ${geist.variable} ${jetbrainsMono.variable} antialiased min-h-screen bg-background text-foreground`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-1/2 focus:-translate-x-1/2 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Skip to main content
        </a>
        <AnalyticsConsent gaId={gaMeasurementId} />
        <noscript>
          <div style={{ padding: "2rem", fontFamily: "system-ui, sans-serif", maxWidth: "640px", margin: "0 auto" }}>
            <p style={{ fontSize: "1.5rem", fontWeight: 600 }}>
              Pragadeeswaran K — AI/ML Engineer
            </p>
            <p>
              AI/ML engineer building human-centered AI. Focused on computer
              vision, deep learning, reinforcement learning and efficient ML
              systems (CGPA 9.39/10).
            </p>
            <p>
              This site requires JavaScript for the full interactive
              experience. Core content is still indexable without it.
            </p>
            <ul>
              <li><a href="https://github.com/Pragadees15">GitHub — Pragadeeswaran K</a></li>
              <li><a href="https://www.linkedin.com/in/pragadees15/">LinkedIn — Pragadeeswaran K</a></li>
              <li><Link href="/#contact">Contact form (requires JavaScript)</Link></li>
              <li><a href={`mailto:${profile.email}`}>Email {profile.email}</a></li>
            </ul>
          </div>
        </noscript>
        <ThemeProvider>
          <IconProvider>
            <HyperModeToggle />
            <CommandPalette />
            <RecruiterModal />
            <Background />
            <RevealObserver />
            {children}
          </IconProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
